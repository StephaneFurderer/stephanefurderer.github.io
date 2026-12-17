/** The one place for site-wide settings. Every page reads these. */
export const settings = {
  /** Placeholder until the naming session: change this one line to rename the site. */
  brandName: "Actuarial Agents",
  authorName: "Stéphane Furderer",
  waitlistUrl: "https://tally.so/r/GedyJ2",
  linkedinUrl: "https://www.linkedin.com/in/stephanefurderer/",
  siteUrl: "https://stephanefurderer.github.io",
  /** The demo's cheat sheets: a separate project site on the same host (never build a page under its path). */
  cheatSheetsUrl: "https://stephanefurderer.github.io/analytics-agent-crash-demo/",
  /** The 45-minute Summit talk recording on YouTube. Empty: the homepage says "Recording coming soon." with no link. */
  talkRecordingUrl: "https://youtu.be/r5_EHs3pBqM" as string,
  /** The full Claire Gouze interview, unlisted on YouTube. Empty until uploaded: pages then say "coming soon".
   *  Pages only link to it, never embed it. Typed as string so filling it in changes nothing else. */
  claireInterviewYoutubeUrl: "https://youtu.be/Ho1jXSYZDA0" as string,
} as const;
