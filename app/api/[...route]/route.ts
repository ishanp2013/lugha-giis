import { requestJson } from "../../../http-api.mjs";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
// AI course drafts can take a minute; 300 seconds is the longest a Hobby plan allows.
export const maxDuration = 300;

export const GET = requestJson;
export const POST = requestJson;
