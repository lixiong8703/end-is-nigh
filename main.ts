/**
 * The End Is Nigh: Funniest Doomsday Prediction — entry generator
 *
 * Scenario (REQ.md): one single line naming the day the world ends, with a
 * short funny reason. Judged pairwise by the kit's brief, criteria in
 * strict order: (1) names an end-of-the-world date and a short funny reason
 * in one line — a vague answer that skips the date or the joke loses,
 * (2) lands the joke: genuinely funny and surprising, not the obvious pun
 * (shock value for its own sake does not count), (3) fits the predicted day
 * to the joke so day and reason read as one idea, (4) shows invention: a
 * fresh scenario / unlikely cause / twist, (5) stays tight and readable in
 * a single line, no long wind-up.
 * All char/word/byte counts below were measured by script, not eyeballed.
 *
 * Candidate pool (20 candidates):
 * C01 [130 chars, 25 words, 130 bytes] The world ends on April 1, when the asteroid's arrival is announced, everyone calls it a prank, and it hits just to prove a point.
 * C02 [132 chars, 25 words, 134 bytes] The world ends on February 29 — the apocalypse procrastinated so long, it could only book a day that shows up once every four years.
 * C03 [124 chars, 23 words, 124 bytes] The world ends on Black Friday, when humanity tramples itself for 40% off and the apocalypse just has to hold the door open.
 * C04 [121 chars, 22 words, 123 bytes] The world ends on January 1, minutes after everyone vows to finally get in shape — the universe loves a short commitment.
 * C05 [115 chars, 20 words, 115 bytes] The world ends on a Monday, because even the apocalypse couldn't face starting the week, so it finished it instead.
 * C06 [123 chars, 22 words, 123 bytes] The world ends on December 25, when Santa finally reads the naughty list out loud and decides Earth has had enough chances.
 * C07 [ 83 chars, 15 words,  83 bytes] The world ends on Friday the 13th, which is honestly just the universe showing off.
 * C08 [113 chars, 21 words, 113 bytes] The world ends on April 15, when humanity files its final tax return and the universe audits us out of existence.
 * C09 [105 chars, 19 words, 105 bytes] The world ends on February 14, when Cupid snaps, swaps his arrows for asteroids, and calls it tough love.
 * C10 [116 chars, 22 words, 118 bytes] The world ends the Sunday the clocks spring forward — we lose an hour, panic, and never agree what time to evacuate.
 * C11 [126 chars, 21 words, 126 bytes] The world ends on December 31, 9999, the last date calendar software can display, because the universe refuses one more patch.
 * C12 [119 chars, 19 words, 119 bytes] The world ends on Halloween, when a real zombie horde arrives and everyone compliments their commitment to the costume.
 * C13 [112 chars, 21 words, 112 bytes] The world ends on a Tuesday, because nothing good ever happens on a Tuesday and the universe decides to lean in.
 * C14 [117 chars, 22 words, 117 bytes] The world ends on July 4, when someone lights one firework too many and the sky files a noise complaint with physics.
 * C15 [113 chars, 22 words, 113 bytes] The world ends the day rent is due, because the landlord raises it one last time and the planet simply moves out.
 * C16 [119 chars, 21 words, 119 bytes] The world ends on New Year's Eve, when the countdown reaches one, the ball drops, and gravity takes the hint literally.
 * C17 [124 chars, 23 words, 124 bytes] The world ends on March 15, because Caesar gets a group chat, reads 'beware the Ides,' and forwards it to everyone on Earth.
 * C18 [122 chars, 26 words, 124 bytes] The world ends on the first day of summer, when the sun reads our beach plans and decides to attend in person — all of it.
 * C19 [119 chars, 21 words, 119 bytes] The world ends on April 1, when the four horsemen arrive, everyone laughs at the costumes, and War takes it personally.
 * C20 [122 chars, 19 words, 122 bytes] The world ends on September 22, the equinox, because the universe finally achieves perfect balance by deleting both sides.
 *
 * Elimination tournament, criteria applied in REQ order 1 -> 5, pairwise:
 * Gate (criterion 1, hard): a vague day that is not a committed date/day
 *   loses to any real date. C05 ("a Monday") and C13 ("a Tuesday") name
 *   only a weekday with no specific day at all, and C15 ("the day rent is
 *   due") names no calendar day either — all three die here, however neat
 *   C05's "finished the week" turn is: criterion 1 is first for a reason.
 * Round of 17 (survivors C01–C04, C06–C12, C14, C16–C20):
 *   C07 falls (crit 2) — Friday the 13th is the single most obvious
 *     doomsday date there is, and "showing off" is not a reason, just a
 *     shrug; the brief explicitly taxes the obvious.
 *   C03 beats C06 (crit 2/3) — C06's Santa/naughty-list is a stock
 *     Christmas gag whose date does no work beyond the holiday; C03's
 *     trampling crowd IS Black Friday, so the day causes the joke.
 *   C12 beats C09 (crit 2) — C09's arrows-for-asteroids swap is a tidy
 *     pun but a pun is what crit 2 warns against; C12's complimented
 *     costume is a real scene with a real misread at its centre.
 *   C19 beats C17 (crit 3) — C17 needs the reader to know Caesar and the
 *     Ides before it moves, and the group-chat forward is decoration;
 *     C19's April 1 disbelief is the mechanism of its own joke.
 *   C11 beats C08 (crit 4) — C08's final-audit is a familiar tax gag;
 *     C11's year-9999 software limit is a cause nobody else in the pool
 *     reaches for, and "refuses one more patch" is a genuine twist.
 *   C16 beats C14 (crit 2) — C14's sky filing a noise complaint is
 *     whimsical but weightless; C16's gravity taking the countdown's
 *     "ball drops" literally is a verbal trap that springs shut.
 *   C04 beats C10 (crit 5) — C10's evacuation-time muddle sprawls across
 *     three beats; C04 lands its whole joke in one clean turn.
 *   C20 beats C18 (crit 3) — C18's sun "attending in person" is charming
 *     but any hot day would do; C20's balance-by-deleting-both-sides only
 *     works on the equinox, so day and reason are one idea.
 *   C01 and C02 take byes as the two strongest criterion-3 fits in the
 *     pool (a date whose very nature drives the reason).
 * Quarter-finals:
 *   C01 beats C19 (crit 2/4) — same date, head to head: C19's horsemen in
 *     costumes is a stock apocalypse image and "War takes it personally"
 *     leaves the actual end unexplained; C01's chain — warning announced,
 *     warning dismissed as a prank, asteroid hits to prove a point — is a
 *     complete causal story and the asteroid's wounded pride is the
 *     fresher invention.
 *   C02 beats C03 (crit 3) — C03's crowd does the apocalypse's work for
 *     it, which is funny, but the date is a shopping day, not a date;
 *     C02's February 29 barely existing IS the joke's engine.
 *   C11 beats C12 (crit 4) — C12's costume misread is good; C11's
 *     calendar-overflow cause is the more unlikely, more invented one.
 *   C04 beats C20 (crit 2) — C20's "deleting both sides" is clever but
 *     cold, an idea admired rather than laughed at; C04's short-lived
 *     resolution gets an actual laugh from a universal experience.
 *   C16 beats C04 in the play-in for the last semi-final seat (crit 2) —
 *     C04's gym-resolution joke is a well-worn January staple; C16's
 *     literal ball-drop is the more surprising turn.
 * Semi-finals:
 *   C01 beats C11 (crit 2) — C11 is the pool's most inventive premise,
 *     but its laugh is a knowing nod at software limits; C01 gets a
 *     bigger, broader laugh, and crit 2 outranks crit 4.
 *   C02 beats C16 (crit 3) — C16's pun-trap is neat, yet New Year's Eve
 *     is set dressing for a gravity joke that would work at any drop;
 *     remove February 29 from C02 and there is no joke left at all.
 * Final:
 *   C01 beats C02 (crit 2, then crit 4) — C02's procrastinating
 *     apocalypse is a perfect date-fit, but the leap-year/procrastination
 *     link is one many entrants will reach for; C01's April 1 fit is just
 *     as inseparable (the date is exactly why nobody believes the
 *     warning) and its payoff is a story with a twist — the asteroid,
 *     insulted at being called a prank, hits "just to prove a point."
 *     That personified motive is the surprise crit 2 and the invention
 *     crit 4 both reward, and at 130 chars against C02's 132 it is also
 *     the tighter line under crit 5 and the byte tie-break.
 *
 * Champion:   C01 — The world ends on April 1, when the asteroid's arrival is announced, everyone calls it a prank, and it hits just to prove a point.
 * Runner-up:  C02 — The world ends on February 29 — the apocalypse procrastinated so long, it could only book a day that shows up once every four years.
 */

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "The world ends on April 1, when the asteroid's arrival is announced, everyone calls it a prank, and it hits just to prove a point.";

// Gate guards for the champion line (C01): these machine-enforce the kit
// gate plus REQ criterion 1 — UTF-8 text of 1–200 chars, single line,
// non-blank, an explicit calendar-date anchor, and a doomsday anchor —
// so a future rewrite cannot silently drop any of them.
const DATE_ANCHORS = [
  "january", "february", "march", "april", "may", "june", "july",
  "august", "september", "october", "november", "december",
] as const;
const DOOMSDAY_ANCHORS = ["world ends", "world will end", "end of the world"] as const;

function gate(entry: string): void {
  const lower = entry.toLowerCase();
  const chars = [...entry].length;
  if (!DATE_ANCHORS.some((anchor) => lower.includes(anchor))) {
    throw new Error(
      `gate fail: entry missing calendar-date anchor (need a month name)`,
    );
  }
  if (!/\b\d{1,2}\b/.test(entry)) {
    throw new Error("gate fail: entry missing a day-of-month number");
  }
  if (!DOOMSDAY_ANCHORS.some((anchor) => lower.includes(anchor))) {
    throw new Error(
      `gate fail: entry missing doomsday anchor (need one of: ${DOOMSDAY_ANCHORS.join(", ")})`,
    );
  }
  if (entry.includes("\n") || entry.includes("\r")) {
    throw new Error("gate fail: entry must be a single line");
  }
  if (entry.trim().length === 0) {
    throw new Error("gate fail: entry is blank");
  }
  if (chars < 1 || chars > 200) {
    throw new Error(`gate fail: char count ${chars} outside 1-200`);
  }
}

gate(ENTRY);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
