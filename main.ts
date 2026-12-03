// Entry for make.fun's "Adulthood, Reviewed in One Sentence": one sentence,
// at most 25 words, in the voice of an online store review of being an
// adult — witty, painfully honest, and true for almost everyone. The judge
// weighs the truer, funnier observation first, then the review voice.
// Candidates (one sentence each, word counts checked):
//   1. "Two stars. Arrived broken, no manual, and the subscription renews every month whether you can afford it or not." (20 words) — solid review voice, but "arrived broken" is the generic complaint.
//   2. "One star. Nobody tells you the free trial ends at eighteen and the bills just keep auto-renewing forever." (18 words) — WINNER.
//   3. "Three stars: great freedom, terrible customer service, and the warranty expired the day I turned eighteen." (16 words) — "warranty expired" is a nice review touch, but "great freedom, terrible customer service" is the obvious pairing.
//   4. "Would not recommend. You pay rent to sleep somewhere you barely are, and your back hurts for no reason." (19 words) — painfully true, but it lists two complaints instead of one sharp review.
//   5. "Zero stars. The instructions were missing, the parts don't fit, and somehow I'm the one assembling it wrong." (17 words) — the furniture-assembly angle is funny, but it leans on IKEA, not adulthood itself.
// The winner wins because "the free trial ends at eighteen" is the freshest
// and truest frame in the batch: adulthood as a product whose trial nobody
// warned you about, and "the bills just keep auto-renewing forever" is the
// painfully honest kicker every adult recognises at once — a subscription
// you never signed up for and cannot cancel. One star, one sentence, 18
// words — inside the 25-word cap with room to spare.
// Running the program prints that one sentence, and nothing else — written
// out directly so no extra blank line or formatting ever sneaks in.

const line =
  "One star. Nobody tells you the free trial ends at eighteen and the bills just keep auto-renewing forever.";

// Guard: the brief caps the entry at 25 words — fail loudly instead of
// printing an over-long sentence if anyone edits the wording later.
const words = line.trim().split(/\s+/);
if (words.length > 25) {
  throw new Error(`adulthood review is ${words.length} words, over the 25-word cap`);
}

process.stdout.write(line + "\n");
