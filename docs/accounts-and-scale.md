# Accounts, IDs, progress and scale: review and proposal

Status: proposal. Nothing here is applied to the database yet. The app keeps working on the current schema.

## 1. What exists today

| Area | Today | Problem for growth |
|---|---|---|
| Identity | `users(id, email UNIQUE, password, role, profile JSON)`. `id` is a random string. Guests are rows with `email = NULL`. | One flat user table. No concept of an organisation, campus or class year. Email is the only login handle, which young children do not have. |
| Roles | One global `role` column: student, parent, teacher, admin. | A person cannot be a teacher at one school and a parent at another. "Admin" means admin of everything. |
| Grade and level | Inside the `profile` JSON (grade, level) and, for school-created students, in `school_students`. | Cannot be queried or indexed. Moving a student to the next grade rewrites a blob. |
| Classes | `classrooms(teacher)` and `members(room, uid)`. | Fine for one school. No campuses, no academic year, no co-teachers. |
| Progress | `activity(uid, key, kind, target, xp, gems, at)` with `INSERT OR IGNORE` for once-per-day rewards, plus `mastery`, `study`, `lesson_viewing`. Course progress lives in the browser (`localStorage`). | Course and topic progress is lost when a learner changes device. Learner preferences (learning track, playful or focused style, avatar, badges) are also browser-only. |
| Guests | Cookie session; XP kept only in the browser. | A guest who later signs up loses everything. |
| Data protection | Passwords hashed; rate limits; audit log for admin actions. | No parental consent flow, no data export or deletion, no tenant isolation. |

## 2. Target model

Principles: a **person** is separate from the **place they learn**; **identity** is separate from **credentials**; **progress is an append-only event log** that everything else is computed from.

```
person            one row per human, stable UUID, never reused
  id uuid PK, display_name, birth_year (not full date), locale, created_at, status
credential        ways to sign in (a person can have several)
  id, person_id, kind (password | google | microsoft | school_sso | class_pin | magic_link),
  identifier (email, SSO subject, or username), secret_hash, verified_at, last_used_at
organisation      a school group, a language centre, or the built-in "personal" space
  id, name, kind (school_group | school | centre | personal), settings JSON (branding, features, locale)
campus            optional child of organisation
  id, org_id, name, country, timezone
membership        the ONLY place roles live
  id, person_id, org_id, campus_id NULL, role (learner | teacher | guardian | org_admin | campus_admin),
  status (active | invited | suspended), starts_on, ends_on
class             a group of learners taught together
  id, org_id, campus_id, name, grade_label, academic_year, join_code
class_member      (class_id, membership_id, role learner|teacher)
guardian_link     (guardian_membership_id, learner_person_id, consent_given_at, consent_scope)
learner_profile   one row per learner person
  person_id, track (school | standard), grade_band, age_band, style (auto | playful | focused),
  placement_level, placement_score, placement_at, avatar_id, daily_goal
learning_event    append-only, the single source of truth for progress
  id, person_id, org_id NULL, at, kind (topic_done | course_done | quiz | game | talk | placement | login),
  course_id, topic_index NULL, score NULL, xp, meta JSON, idempotency_key UNIQUE
```

Why this shape works:

- **Independent learners** are persons with a membership in the shared `personal` organisation. Nothing about the app assumes a school.
- **A school, a campus or a whole group** is an organisation with its own branding and settings. A new school is a row, not a code change.
- **Roles are scoped.** Someone can teach at campus A and be a guardian of a child at campus B.
- **Children without email** sign in with a class code plus a picture or PIN credential (`class_pin`). A guardian credential can later link to the same person.
- **Guests become real accounts.** A guest is a `person` with no credential. Signing up adds a credential to the same person, so progress carries over.
- **Progress follows the person**, not the device or the school. If a learner moves school, their history comes with them; the school only sees events tagged with its `org_id`.

## 3. IDs

- Use **UUIDv7** for `person.id` and event ids (time-ordered, index friendly, safe to expose).
- Never use email or a school student number as a primary key. Keep school numbers in `credential` or `membership` as `external_id` so they can change.
- Show learners a short, human **learner code** (for example `LUG-7K3Q-92`) for support and class joining. It is a separate unique column and is never used for authorisation.

## 4. Sign-in options, in order of rollout

1. Email + password (exists). Add email verification and magic link.
2. Class code + PIN for young learners (teacher creates and prints the codes).
3. Google and Microsoft sign-in for schools that use them.
4. School SSO and roster import (OneRoster CSV first, then API) so a school can provision a whole year group.
5. Guardian accounts with consent for under-13 learners (see section 7).

## 5. Progress tracking

- Write every meaningful action as one `learning_event` with an `idempotency_key` (for example `topic:g3-farm:2:2026-12-14`). Retries and double clicks cannot double-pay XP. This is what `/api/reward` and `/api/teaching/complete` already do with the `activity` key, so the migration is a rename plus a few columns.
- Compute XP, level, streak, badges and course progress from events. Keep a small `learner_stats` summary table updated by the same transaction for fast reads.
- Move today's browser-only data to the server: course progress, preferences, avatar, earned badges. Keep `localStorage` as a cache and as the store for guests, then upload it on sign-up.
- Teachers' dashboards read the same events filtered by `class_id`, so no separate reporting store is needed at first.

## 6. Migration plan from the current schema

1. Add the new tables next to the old ones. Do not change anything that the running app reads.
2. Backfill: one `person` per existing `users` row, one `credential` (email), one `membership` in a default organisation. Copy `profile.grade`/`level` into `learner_profile`; copy `classrooms` and `members` into `class` and `class_member`; copy `activity` into `learning_event`.
3. Switch reads to the new tables behind a feature flag, one endpoint at a time (login first, then state, then rewards).
4. Keep writing to both for one release, compare, then stop writing the old tables.
5. Remove the old role `CHECK` and the `profile` blob usage last.

Postgres (Supabase) is the target for production. SQLite stays for local development, so keep SQL portable: no vendor-specific types in application queries.

## 7. Privacy and safety

- Collect the minimum: display name, birth year, grade band. No photos, no precise location.
- Under-13 learners: a guardian approves the account before any free-text feature (Layla chat, conversation practice) is enabled. Store consent timestamp and scope.
- Self-service data export and deletion for every person; a deletion soft-deletes for 30 days then purges events.
- Row-level security on `org_id` so one school can never read another's data, even through a bug.
- Audit log for every admin and teacher action that reads or changes a learner.
- Keep AI chat content out of long-term storage unless a school turns it on; log only counts and safety flags.

## 8. Reducing the "only for school" feeling

- Organisation controls what a learner sees: logo, name, which track is offered (school curriculum, standard Arabic or both), whether gamification is enabled.
- The default for a new independent learner is the **Standard Arabic** track with the playful style chosen by age band.
- The school curriculum is a **content pack** attached to organisations. Another school or country can ship its own pack (grade, units, textbook) without touching the app.
- Wording in the app avoids "school" unless the learner is in a school organisation.

## 9. Retention levers already in the product, and next ones

Already built: daily goals, streaks, XP and levels, badges, avatars, a learning path with milestones, celebrations on level-up and completion, conversation practice, mini-games.

Next, in order of expected impact:
1. Server-side learner profile and progress (this document), so progress survives a new device.
2. Push or email reminders for streaks, opt-in, with a daily time chosen by the learner.
3. Spaced repetition: use `mastery` to schedule short review sessions of weak words.
4. Weekly goals and a recap ("you learned 24 words and chatted 3 times").
5. Class challenges and friend streaks.
6. Teacher-assigned paths that appear on the learner's roadmap.
7. Content pipeline: more Standard Arabic levels, dialect add-ons, and the teacher studio for community content.

## 10. Suggested order of work

1. Server-side `learner_profile` and course progress (small, high value, no auth change).
2. `person` / `credential` / `membership` tables with backfill; keep current login working.
3. Organisations and branding settings; hide school wording when the organisation is not a school.
4. Class codes and PIN sign-in; guardian consent.
5. Roster import and SSO.
