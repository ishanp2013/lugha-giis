/* The LUGHA cast (besides Noor the fox and Layla the owl, which live in lesson-player.mjs):
   Jamal the camel, Saqr the falcon and Hudhud the hoopoe. Same moods (idle/happy/sad) and talking animation as the others. */

const eyesNormal = (lx, rx, y, rx0 = 5, ry0 = 6.4) => `<g class="eyes eyes-normal"><ellipse cx="${lx}" cy="${y}" rx="${rx0}" ry="${ry0}" fill="#2b2140"/><ellipse cx="${rx}" cy="${y}" rx="${rx0}" ry="${ry0}" fill="#2b2140"/><circle cx="${lx + 1.8}" cy="${y - 2.4}" r="1.8" fill="#fff"/><circle cx="${rx + 1.8}" cy="${y - 2.4}" r="1.8" fill="#fff"/></g>`;
const eyesHappy = (lx, rx, y) => `<g class="eyes eyes-happy"><path d="M${lx - 6} ${y + 3}q6-10 12 0M${rx - 6} ${y + 3}q6-10 12 0" fill="none" stroke="#2b2140" stroke-width="3.4" stroke-linecap="round"/></g>`;
const eyesSad = (lx, rx, y) => `<g class="eyes eyes-sad"><ellipse cx="${lx}" cy="${y + 2}" rx="5" ry="6" fill="#2b2140"/><ellipse cx="${rx}" cy="${y + 2}" rx="5" ry="6" fill="#2b2140"/><circle cx="${lx + 1.6}" cy="${y - .4}" r="1.7" fill="#fff"/><circle cx="${rx + 1.6}" cy="${y - .4}" r="1.7" fill="#fff"/><path d="M${lx - 8} ${y - 6}l13-5M${rx + 8} ${y - 6}l-13-5" stroke="#2b2140" stroke-width="2.6" stroke-linecap="round"/></g>`;

/** Jamal the camel: laid-back, funny, loves a long nap and a good listen. */
export function jamal(mood = 'idle', size = 120) {
 return `<svg class="char camel" data-mood="${mood}" width="${size}" height="${size}" viewBox="0 0 120 120" role="img" aria-label="Jamal the camel">
  <path d="M42 122c0-26-6-38 2-56h32c8 18 2 30 2 56z" fill="#d79a5b"/>
  <path d="M38 96c14 9 30 9 44 0l5 12c-17 12-37 12-54 0z" fill="#e63b8a"/><path d="M50 101l3 9M62 103l3 9M74 100l2 8" stroke="#fdb913" stroke-width="3" stroke-linecap="round"/>
  <g class="ear"><ellipse cx="33" cy="33" rx="9" ry="15" transform="rotate(-24 33 33)" fill="#d79a5b"/><ellipse cx="33" cy="34" rx="4.4" ry="9" transform="rotate(-24 33 34)" fill="#f4b6b6"/><ellipse cx="87" cy="33" rx="9" ry="15" transform="rotate(24 87 33)" fill="#d79a5b"/><ellipse cx="87" cy="34" rx="4.4" ry="9" transform="rotate(24 87 34)" fill="#f4b6b6"/></g>
  <ellipse cx="60" cy="52" rx="30" ry="26" fill="#e3b176"/>
  <path d="M54 27q3-9 7-2q3-8 7 1q-3 3-14 1z" fill="#9a6a3a"/>
  <ellipse cx="60" cy="67" rx="19" ry="14" fill="#f6dcb4"/>
  <ellipse cx="53" cy="63" rx="2.6" ry="3.4" fill="#9a6a3a"/><ellipse cx="67" cy="63" rx="2.6" ry="3.4" fill="#9a6a3a"/>
  <g class="eyes eyes-normal"><ellipse cx="46" cy="46" rx="7.5" ry="8.5" fill="#fff"/><ellipse cx="74" cy="46" rx="7.5" ry="8.5" fill="#fff"/><circle cx="47.5" cy="47.5" r="4.6" fill="#2b2140"/><circle cx="72.5" cy="47.5" r="4.6" fill="#2b2140"/><circle cx="49" cy="45.6" r="1.6" fill="#fff"/><circle cx="74" cy="45.6" r="1.6" fill="#fff"/><path d="M38 40l-4-3M41 37l-2-4M82 40l4-3M79 37l2-4" stroke="#2b2140" stroke-width="2" stroke-linecap="round"/></g>
  ${eyesHappy(46, 74, 47)}${eyesSad(46, 74, 47)}
  <path class="mouth mouth-smile" d="M51 75q9 8 18 0" fill="none" stroke="#7a4a22" stroke-width="2.8" stroke-linecap="round"/>
  <path class="mouth mouth-frown" d="M52 79q8-6 16 0" fill="none" stroke="#7a4a22" stroke-width="2.8" stroke-linecap="round"/>
  <g class="mouth mouth-open"><ellipse cx="60" cy="77" rx="7" ry="5.4" fill="#7b2d2d"/><ellipse cx="60" cy="79.5" rx="4" ry="2.2" fill="#f27b7b"/></g>
  <circle cx="38" cy="62" r="4.6" fill="#ff9d9d" opacity=".4"/><circle cx="82" cy="62" r="4.6" fill="#ff9d9d" opacity=".4"/>
 </svg>`;
}

/** Saqr the falcon: fast, sharp-eyed and competitive. The falcon is the national bird of the UAE. */
export function saqr(mood = 'idle', size = 120) {
 const spots = [[48, 108], [60, 112], [72, 108], [54, 118], [66, 118]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.2" fill="#8a6446"/>`).join('');
 return `<svg class="char falcon" data-mood="${mood}" width="${size}" height="${size}" viewBox="0 0 120 120" role="img" aria-label="Saqr the falcon">
  <path d="M14 122c0-20 18-32 46-32s46 12 46 32z" fill="#6b4a36"/>
  <path d="M36 122c2-16 11-24 24-24s22 8 24 24z" fill="#f3e3cf"/>${spots}
  <path d="M42 34l4-14 7 12 7-16 7 16 7-12 4 14z" fill="#4a3224"/>
  <circle cx="60" cy="56" r="31" fill="#6b4a36"/>
  <ellipse cx="60" cy="66" rx="21" ry="16" fill="#f3e3cf"/>
  <path d="M40 54l-3 15M80 54l3 15" stroke="#3b2a1e" stroke-width="3.4" stroke-linecap="round"/>
  <g class="eyes eyes-normal"><circle cx="45" cy="50" r="10" fill="#fde047"/><circle cx="75" cy="50" r="10" fill="#fde047"/><circle cx="46" cy="51" r="5.4" fill="#1f1b2e"/><circle cx="74" cy="51" r="5.4" fill="#1f1b2e"/><circle cx="48" cy="48.6" r="1.8" fill="#fff"/><circle cx="76" cy="48.6" r="1.8" fill="#fff"/><path d="M34 41l20 4M86 41l-20 4" stroke="#3b2a1e" stroke-width="3" stroke-linecap="round"/></g>
  ${eyesHappy(45, 75, 51)}${eyesSad(45, 75, 51)}
  <path d="M51 63q9-7 18 0q0 12-9 19q-9-7-9-19z" fill="#f4b942"/><path d="M60 64q5 2 6 8" stroke="#c98a1c" stroke-width="2" fill="none" stroke-linecap="round"/>
  <path class="mouth mouth-smile" d="M54 75q6 4 12 0" fill="none" stroke="#7a5214" stroke-width="2.4" stroke-linecap="round"/>
  <path class="mouth mouth-frown" d="M54 79q6-4 12 0" fill="none" stroke="#7a5214" stroke-width="2.4" stroke-linecap="round"/>
  <g class="mouth mouth-open"><path d="M53 73q7 9 14 0q-7 4-14 0z" fill="#7b2d2d"/><path d="M54 77q6 9 12 0z" fill="#f4b942"/></g>
 </svg>`;
}

/** Hudhud the hoopoe: chatty and cheerful, always tweeting a fun fact. */
export function hudhud(mood = 'idle', size = 120) {
 const crest = [-52, -26, 0, 26, 52].map(a => `<g transform="rotate(${a} 60 42)"><path d="M60 44 L56 12 L64 12z" fill="#f08a3c"/><path d="M56 12 L60 2 L64 12z" fill="#1c1917"/><path d="M57.6 17h4.8l.6-5h-6z" fill="#fff"/></g>`).join('');
 return `<svg class="char hoopoe" data-mood="${mood}" width="${size}" height="${size}" viewBox="0 0 120 120" role="img" aria-label="Hudhud the hoopoe">
  <path d="M14 122l22-30 10 30z" fill="#1c1917"/><path d="M22 122l16-22 4 22z" fill="#fff" opacity=".9"/>
  <path d="M106 122L84 92 74 122z" fill="#1c1917"/><path d="M98 122L82 100l-4 22z" fill="#fff" opacity=".9"/>
  <path d="M34 122c0-22 12-32 26-32s26 10 26 32z" fill="#f4a259"/><path d="M44 122c0-14 7-20 16-20s16 6 16 20z" fill="#fde7c8"/>
  <g class="crest-feathers">${crest}</g>
  <circle cx="60" cy="58" r="27" fill="#f4a259"/><ellipse cx="60" cy="68" rx="17" ry="12" fill="#fde7c8"/>
  <g class="eyes eyes-normal"><circle cx="47" cy="54" r="5.4" fill="#1f1b2e"/><circle cx="73" cy="54" r="5.4" fill="#1f1b2e"/><circle cx="48.8" cy="52" r="1.8" fill="#fff"/><circle cx="74.8" cy="52" r="1.8" fill="#fff"/></g>
  ${eyesHappy(47, 73, 54)}${eyesSad(47, 73, 54)}
  <path d="M55 64Q58 96 66 104Q67 84 65 64z" fill="#3a2a22"/>
  <path class="mouth mouth-smile" d="M44 70q-3 5 0 8M76 70q3 5 0 8" fill="none" stroke="#c2703a" stroke-width="2.4" stroke-linecap="round"/>
  <path class="mouth mouth-frown" d="M42 76q-2-4 0-7M78 76q2-4 0-7" fill="none" stroke="#c2703a" stroke-width="2.4" stroke-linecap="round"/>
  <g class="mouth mouth-open"><path d="M58 72Q62 92 70 98Q69 84 66 72z" fill="#7b2d2d"/><path d="M60 84Q64 94 70 100" stroke="#fff" stroke-width="1.4" fill="none" opacity=".6"/></g>
  <circle cx="36" cy="66" r="4.4" fill="#ff9d9d" opacity=".45"/><circle cx="84" cy="66" r="4.4" fill="#ff9d9d" opacity=".45"/>
 </svg>`;
}

/** Personality: how each character talks. `pitch` makes each voice sound different. */
export const PERSONA = {
 noor: { name: 'Noor', voice: { gender: 'f', slot: 0 }, pitch: 1.1, praise: ['Great job!', 'Yes! You got it!', 'Perfect!', 'Nice one!', 'Brilliant!', 'You’re on fire!', 'Well done!'], giggle: ['Hehe, that tickles!', 'Squeak! Hello!', 'Ready for more?'] },
 owl: { name: 'Layla', voice: { gender: 'f', slot: 1 }, pitch: 0.95, praise: ['Excellent thinking!', 'Exactly right!'], giggle: ['Hoo! Eyes on the lesson!', 'Hoot hoot, keep going!'] },
 camel: { name: 'Jamal', voice: { gender: 'm', slot: 0 }, pitch: 0.82, praise: ['Smooth as the dunes!', 'Humpty-hooray!', 'You’re a star!', 'That was camel-tastic!'], giggle: ['Hehe, hump day!', 'Careful, I’m ticklish!', 'Mmm, nap time? Just kidding!'] },
 falcon: { name: 'Saqr', voice: { gender: 'm', slot: 1 }, pitch: 1.12, praise: ['Fast and fierce!', 'Sharp eyes!', 'Soaring high!', 'Right on target!'], giggle: ['Hey, watch the feathers!', 'Ha! You’re quick!', 'Let’s race!'] },
 hoopoe: { name: 'Hudhud', voice: { gender: 'f', slot: 2 }, pitch: 1.3, praise: ['Tweet-tastic!', 'Chirp chirp, correct!', 'What a clever one!', 'Sing it out!'], giggle: ['Tweet! Tickles!', 'Hee hee, chirp!', 'Fun fact: I love fun facts!'] }
};

/** True and kid-friendly fun facts about Arabic and the UAE, shown between words. */
export const FACTS = [
 'Arabic is read from right to left, but numbers still go from left to right!',
 'The Arabic alphabet has 28 letters, and most change shape depending on where they sit in a word.',
 'More than 400 million people speak Arabic around the world.',
 'English borrowed Arabic words like “sugar”, “coffee” and “algebra”.',
 'The word “giraffe” comes from the Arabic word zarāfa.',
 'Many Arabic words grow from a three-letter root. K-T-B gives kitāb (book), kātib (writer) and maktab (office)!',
 'Tiny marks above and below letters, called harakat, show the short vowels.',
 'The word “zero” comes from Arabic: ṣifr!',
 'The falcon, saqr in Arabic, is the national bird of the UAE.',
 'The Arabic word for camel is jamal. Jamal the camel says hi!',
 'Dots matter! ب has one dot below, ت has two above and ث has three above.',
 'The numbers we use today came to Europe through Arabic-speaking mathematicians.',
 'Arabic calligraphy is a beautiful art form, and you can see it on buildings across Abu Dhabi.',
 'Arabic has different words for “you” depending on who you are talking to.',
 'The hoopoe, hudhud in Arabic, is a real bird with a crown of feathers. That’s me!',
 'Marḥaba means hello, and shukran means thank you. You already know two great words!'
];
