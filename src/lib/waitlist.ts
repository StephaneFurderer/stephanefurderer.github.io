import { settings } from "./settings";

/** Where a Waitlist link is placed. Links on the site itself use "site". */
export type WaitlistSource = "site" | "linkedin" | "cheatsheet";

/** The Waitlist (Tally) URL tagged with its source, so signups can be counted by channel. */
export function waitlistUrl(source: WaitlistSource): string {
  const url = new URL(settings.waitlistUrl);
  url.searchParams.set("ref", source);
  return url.toString();
}
