import { config } from "dotenv";
import { createClient } from "next-sanity";

config({ path: ".env" });
config({ path: ".env.local", override: true });

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2024-12-01";
const token = process.env.SANITY_API_READ_TOKEN;

if (!projectId) {
  console.error("Missing NEXT_PUBLIC_SANITY_PROJECT_ID in .env");
  process.exit(1);
}
if (!token) {
  console.error("Missing SANITY_API_READ_TOKEN in .env (needs editor scope)");
  process.exit(1);
}

const client = createClient({
  projectId,
  dataset,
  apiVersion,
  token,
  useCdn: false,
});

type Span = { _key: string; _type: "span"; marks: string[]; text: string };
type Block = {
  _key: string;
  _type: "block";
  style: "normal" | "h2" | "h3" | "blockquote";
  markDefs: never[];
  children: Span[];
};

function mk(i: number, style: Block["style"], text: string): Block {
  return {
    _key: `b${i}`,
    _type: "block",
    style,
    markDefs: [],
    children: [{ _key: `s${i}`, _type: "span", marks: [], text }],
  };
}

function blocks(text: string): Block[] {
  return text
    .trim()
    .split(/\n\s*\n/)
    .map((para, i): Block => {
      const t = para.trim();
      if (t.startsWith("## ")) return mk(i, "h2", t.slice(3));
      if (t.startsWith("### ")) return mk(i, "h3", t.slice(4));
      if (t.startsWith("> ")) return mk(i, "blockquote", t.slice(2));
      return mk(i, "normal", t);
    });
}

const AUTHOR = {
  _id: "author-editorial",
  _type: "author" as const,
  name: "The Editors",
  initials: "ED",
  bio: "The MatchGenes editorial desk. Byte-sized nuggets on the biology behind your everyday wellness.",
};

const NUGGETS = [
  {
    _id: "nugget-lactose-south-asia",
    title: "Lactose, decoded",
    slug: "lactose-decoded",
    excerpt:
      "0% of South Asians carry the lactase-persistence variant in most regions. The default on this subcontinent is not tolerating milk past childhood. Fermented dairy first. Milk last.",
    category: "Nutrition",
    readTime: 3,
    variant: 1,
    daysAgo: 1,
    body: `Walk through any Indian kitchen and milk shows up everywhere - in chai, in curd, in paneer, in the morning glass forced on a reluctant child. The biology is quieter on the subject.

## The default is not what you were taught

Lactase persistence - the ability to keep producing the lactase enzyme into adulthood - is a relatively recent mutation, common in Northern European populations. Across most of South Asia, the persistence allele is close to absent. The default state on this subcontinent is to stop making the enzyme entirely after weaning.

## What this looks like

Bloating after a glass of milk. A heavy feeling after kheer. Skin that flares after dairy-rich meals. The symptoms are often mild enough to dismiss for years.

## The South Asian workaround was always there

Curd, chaas, lassi, kefir. Fermentation breaks down most of the lactose before it reaches you. The traditional plate already knew. Reorder by tolerance, not by habit - fermented dairy first, fresh milk last.`,
  },
  {
    _id: "nugget-sleep-paradox",
    title: "The Sleep Paradox",
    slug: "the-sleep-paradox",
    excerpt:
      "1 in 3 adults get less than six hours of sleep. PER3 and CRY1 have already decided whether that's enough - and most of us never check. Find your chronotype before you fix your schedule.",
    category: "Sleep",
    readTime: 3,
    variant: 2,
    daysAgo: 3,
    body: `Adult sleep need follows a normal distribution centred around seven and a half hours. Genuine short sleepers - the DEC2 mutation crowd - are about one to three percent of the population. The rest of us are simply exhausted.

## Two genes set the schedule

PER3 codes for one of the core circadian clock proteins. CRY1 variants shift when your body wants to start and stop. Together, they explain a large share of why some people are productive at 6am and others are wide awake at midnight.

## What to do before you blame discipline

Same wake time, six days a week. Caffeine before noon. Screens off thirty minutes before bed. The room a few degrees cooler. These work for almost everyone and they cost nothing.

## When to test

If you have done the basics for a month and still feel mistimed against your own day, a wellness DNA panel can tell you which chronotype your genes prefer - and stop you from fighting yourself.`,
  },
  {
    _id: "nugget-supplement-waste-line",
    title: "The supplement waste line",
    slug: "the-supplement-waste-line",
    excerpt:
      "₹1,00,000 a year is what an urban Indian spends on supplements they may not absorb. B12, D3, omega-3 - half of it rides on genes you have not read. Stop guessing. Test what you absorb.",
    category: "Nutrition",
    readTime: 4,
    variant: 3,
    daysAgo: 6,
    body: `The supplement aisle has scaled faster than the science underneath it. Multivitamins, B-complexes, D3, omega-3, magnesium - most urban Indians take at least one, many take four or five, and almost none of them know if their body absorbs any.

## Where the money leaks

Variants in VDR change how you convert and use vitamin D. FUT2 and MTRR change how you handle B12. FADS1 changes how efficiently you turn plant omega-3 into the long-chain form your brain actually uses. The same dose can move blood levels in one person and barely register in another.

## Test before you stack

Two cheap blood panels - vitamin D, B12, ferritin, homocysteine - give you the actual deficit before you start spending. A wellness DNA panel then tells you whether you need the standard dose, a higher one, or a different form.

## The default to walk away from

A daily pill that no one prescribed and no one measured. Replace it with two months of food-first eating and a single targeted blood test. The decisions get cheaper from there.`,
  },
  {
    _id: "nugget-workout-response",
    title: "Workouts don't read the same to everyone",
    slug: "workouts-dont-read-the-same",
    excerpt:
      "~50% of your workout response is genetic - strength gain, recovery, endurance. ACTN3 alone decides sprinter or stayer. Train smarter, not just harder.",
    category: "Fitness",
    readTime: 4,
    variant: 4,
    daysAgo: 9,
    body: `Two friends start the same beginner programme on the same week. Six weeks in, one has added three kilos of lean mass and thirty kilos to their squat. The other is stuck and demoralised. Genetics covers about half of that gap.

## The three names worth knowing

ACTN3 codes for a protein in fast-twitch fibre. ACE tilts the body toward endurance or power. PPARGC1A controls how readily your cells build mitochondria. None of them is destiny; each one tilts a probability.

## Read your first month as data

If strength climbs faster than size, lean into progressive overload. If size climbs faster, volume is your friend. If neither moves, change frequency first, then volume, then load.

## What the genes do not cover

Sleep, protein, and consistency are roughly the other half. Train the body you have, not the one in the textbook.`,
  },
  {
    _id: "nugget-microbiome-mismatch",
    title: "The Microbiome Mismatch",
    slug: "the-microbiome-mismatch",
    excerpt:
      "70% of your immune system lives in your gut. No two microbiomes are alike. The probiotic that fixed your friend may do nothing for you. Your gut is a fingerprint - treat it like one.",
    category: "Microbiome",
    readTime: 3,
    variant: 5,
    daysAgo: 12,
    body: `The gut microbiome is the most personal part of your physiology. About seventy percent of your immune system lives in it. So do the bugs that ferment your fibre, produce short-chain fatty acids, and decide how some medications metabolise.

## Why generic probiotics underperform

The strain that fixed your colleague's bloating may not even take up residence in your gut. Microbiomes are shaped by birth route, antibiotics history, diet, and geography - and they resist colonisation. A one-size pill is the wrong unit of personalisation.

## Feed the bugs you already have

Diversity beats dose. Eat thirty different plants a week. Dals, vegetables, fruits, whole grains, seeds, nuts. The variety is the input the bacteria respond to.

## A South Asian advantage

Curd, chaas, achaar, idli batter, dosa batter, dhokla, kanji. The traditional plate is a fermentation manifesto. Lean on what is already in the kitchen before reaching for the supplement aisle.`,
  },
  {
    _id: "nugget-stress-not-equal",
    title: "Stress isn't equal",
    slug: "stress-isnt-equal",
    excerpt:
      "COMT and FKBP5 decide how fast your nervous system clears stress. Some bodies clear it in hours. Others take days. If recovery takes you longer, it's chemistry - not weakness.",
    category: "Stress",
    readTime: 3,
    variant: 6,
    daysAgo: 15,
    body: `The same hard week energises one person and flattens another. Most of the gap is not willpower. It is how quickly the nervous system clears the chemistry of stress.

## Two genes, two speeds

COMT (Val158Met) controls how quickly catecholamines - adrenaline, noradrenaline, dopamine - are broken down. FKBP5 controls how sensitive your cells stay to cortisol after a stressor. Slow versions of either mean the stress signal lingers.

## What the slow-recovery body needs

Aggressively protected sleep. Caffeine pulled to mornings only. Deload weeks scheduled, not optional. A wind-down ritual that is non-negotiable, however small.

## The single most useful intervention

Steady, regular sleep. Across the literature, it outperforms every supplement marketed for stress. Genetics sets the speed; sleep restores the runway.`,
  },
  {
    _id: "nugget-heart-decade-earlier",
    title: "Ten years earlier",
    slug: "ten-years-earlier",
    excerpt:
      "South Asians develop cardiovascular disease ten years earlier than Caucasians. The standard risk calculator was built on a 1948 Massachusetts cohort. Ask for ApoB. Ask for Lp(a). Ask early.",
    category: "Heart",
    readTime: 5,
    variant: 7,
    daysAgo: 18,
    body: `The Framingham risk calculator was built on a Massachusetts cohort starting in 1948. It systematically underestimates risk for South Asians, who develop cardiovascular disease about a decade earlier and often at lower body weights.

## Ask for ApoB

A standard lipid panel reports LDL cholesterol - a useful but blunt number. ApoB counts every atherogenic particle, including the small dense LDL that South Asian dyslipidaemia favours. It is a better single predictor of risk.

## Ask for Lp(a)

Lp(a) is mostly genetic. Diet and exercise barely move it. Most adults never get it measured even once - and a high Lp(a) adds independent cardiovascular risk on top of LDL.

## The dyslipidaemia dialect

Lower HDL. Higher triglycerides. More abdominal fat at lower body weights. Knowing the pattern is half the playbook. The other half is starting in your thirties, not your fifties.`,
  },
  {
    _id: "nugget-caffeine-code",
    title: "The Caffeine Code",
    slug: "the-caffeine-code",
    excerpt:
      "~50% of adults are slow caffeine metabolisers. One cup lingers for ten hours instead of four. The gene is CYP1A2. It's not the coffee - it's the clearance.",
    category: "Nutrition",
    readTime: 9,
    variant: 8,
    featured: true,
    daysAgo: 0,
    body: `Some of us drink three cups a day and sleep fine. Some of us drink one and lie awake at 1am. The reason is a single gene. Here are nine things it does.

## The half-life is genetic

In a fast metaboliser, half the caffeine in your bloodstream is gone in about four hours. In a slow metaboliser, it can take ten. The gene calling the shots is CYP1A2, and roughly half the global population carries at least one copy of the slow variant.

If 4pm coffee wrecks your sleep, this is the reason. Not the dose. The clearance.

## Slow metabolisers and heart attacks

A landmark study published in JAMA (Cornelis et al., 2006) looked at coffee consumption and non-fatal heart attacks. In slow metabolisers who drank four or more cups a day, heart attack risk rose by 64%. In fast metabolisers, the same coffee intake either had no effect or was mildly protective.

Same drink. Same dose. Opposite outcome. The gene decides.

## It is not just the heart

A 2023 study in JAMA Network Open found that heavy coffee intake was linked to kidney dysfunction - albuminuria, hyperfiltration, hypertension - in slow CYP1A2 metabolisers, but not in fast ones. Half the people drinking the same coffee are running an unseen risk.

If your kidneys, your sleep, and your blood pressure all started going sideways in your thirties, ask whether your coffee and your gene are mismatched.

## Pregnancy slows everyone down - slow metabolisers most

Caffeine half-life can stretch to fifteen hours by the third trimester as CYP1A2 activity drops. For women who are already slow metabolisers, the effective caffeine load on the fetus is much higher than the cup count suggests. Guidelines cap intake at 200mg/day for a reason - and for slow metabolisers, even that may be aggressive.

If pregnancy is on the horizon, this is a worth-knowing-now gene.

## CYP1A2 is not the only player

Even if you clear caffeine fast, you may still feel jittery, anxious, or wide-eyed at small doses. That is ADORA2A, a different gene that controls how sensitive your adenosine receptors are to caffeine's blocking effect. Two people with the same metabolism speed can have completely different felt experiences of the same espresso.

Speed of clearance and intensity of effect are not the same thing.

## Caffeine releases stress hormones - some of us clear those slowly too

COMT, the gene that clears the cortisol and adrenaline that caffeine triggers, comes in fast and slow versions of its own. If you are a slow CYP1A2 metaboliser with a slow COMT variant, you are essentially carrying caffeine in two ways at once - the molecule itself, and the stress hormones it released - for far longer than a fast/fast person.

The compounding is why one cup hits some people like three.

## Three friends, one coffee shop

Friend A drinks three cortados, finishes work at 8pm, sleeps at 11pm, wakes refreshed. Fast CYP1A2, fast COMT, low ADORA2A sensitivity. Friend B drinks one americano at noon, gets a headache by 5pm, sleeps at 1am. Slow CYP1A2. Friend C drinks one piccolo, feels their heart rate climb, leaves before finishing it. Sensitive ADORA2A.

None of them is wrong about coffee. They are just three different bodies reading the same drink.

## Two free experiments

One: cut all caffeine after 12pm for two weeks. Note your sleep latency - how many minutes it takes you to fall asleep. If it drops by more than ten minutes, you are probably slow. Two: drink a strong coffee on a low-stress morning and a strong coffee in a high-stress evening. Note how long the jitters last. If the evening jitter outlasts the morning one by hours, your clearance is the variable, not the dose.

Self-experiments are useful. They are also slow, and they don't tell you why.

## One sample, lifetime answer

A wellness DNA panel sequences CYP1A2, ADORA2A, COMT, and the rest of the relevant set from a single saliva sample. The report tells you, in plain language, which metaboliser type you are, how to time your caffeine, and what other lifestyle decisions ride on the same genes. The result does not change. You read it once, you adjust forever.

Coffee is the smallest example. Once you know the genes, you know more than the coffee.`,
  },
  {
    _id: "nugget-two-ages",
    title: "Two ages",
    slug: "two-ages",
    excerpt:
      "Up to 12 years can sit between your calendar age and your biological age. Your DNA methylation clock keeps the real time. Find the gap. Then close it.",
    category: "Aging",
    readTime: 4,
    variant: 9,
    daysAgo: 22,
    body: `Your calendar age is a fixed number. Your biological age - the age your tissues and cells are actually behaving - can be quite different. Up to twelve years apart, in either direction.

## How the gap is measured

DNA methylation clocks - Horvath, Hannum, GrimAge, PhenoAge - read patterns of methyl tags across the genome and estimate biological age. They are not perfect, but they correlate strongly with mortality risk and disease incidence in large cohorts.

## What closes the gap

The interventions are familiar and unglamorous. Sleep that is regular. Protein at every meal. Resistance training twice a week. Cardiovascular exercise to taste. Vegetables, fibre, fermented food. Stress that gets metabolised, not stored.

## What does not close it

Most of the longevity supplement market. The signal is small to absent in clean randomised trials. Spend the supplement budget on better sleep, better food, and a few targeted blood tests instead.`,
  },
  {
    _id: "nugget-sunlight-paradox",
    title: "The Sunlight Paradox",
    slug: "the-sunlight-paradox",
    excerpt:
      "90% of urban Indians test deficient in vitamin D, in one of the sunniest countries on Earth. A quiet part of the reason is a single gene called VDR, the vitamin D receptor. Test what you absorb, not what you assume.",
    category: "Nutrition",
    readTime: 5,
    variant: 2,
    daysAgo: 0,
    body: `90%. That is roughly how many urban Indians in some cohorts test deficient in vitamin D. In one of the sunniest countries on Earth. Read that again, slowly.

We have the sunlight in abundance. We are not absorbing the benefit. And a quiet piece of the reason is written in a single gene called VDR, the vitamin D receptor.

## The setup

Sunlight on skin makes vitamin D. India has more sun than it knows what to do with. So by the simple version of the story, deficiency should not exist here at all. Yet it does, almost everywhere you look. Across cities. Across income brackets. Across age groups. Office workers and outdoor workers. Young and old. The numbers refuse to match the stereotype, and that gap is the whole story.

## The catch

Three things quietly broke the simple equation.

We moved indoors. Office, car, metro, screen, repeat. The sun is outside. We, increasingly, are not. The modern Indian workday is largely a sealed, air-conditioned box.

We cover up. Clothing, shade, and a long-standing cultural preference for staying out of harsh midday sun all cut the actual skin exposure that matters. Sunlight through a window does not count, because glass blocks the wavelength that makes vitamin D.

And melanin, the pigment that gives Indian skin its richness and its natural sun protection, also slows vitamin D production. More melanin means more sun is needed to make the same amount. That is not a flaw in the design. It is skin tuned for a level of outdoor exposure that modern life simply does not deliver any more.

## The gene nobody mentions

Now add VDR to the picture. This gene builds the receptor that vitamin D has to physically dock onto to do its job inside your cells. Variants in VDR change how efficiently your body uses the vitamin D it actually has. Picture two people with the exact same level on a blood test. One person's receptor reads the signal cleanly and gets full value. The other's reads it less efficiently and gets less real-world effect from the same number. Same fuel in the tank, different mileage.

So the deficiency is not one problem. It is two stacked on top of each other. How much vitamin D you make, set by skin, sun, and lifestyle. And how well you use what you make, set partly by your genes. A blood number alone does not capture the second half.

## Why it matters more here

Vitamin D is tied to bone strength, immune function, muscle function, and mood. A deficiency this widespread is not a footnote in a textbook. It is a population-level gap hiding in plain sight behind a sunny national stereotype. It shows up as aches blamed on age, fatigue blamed on work, and bone problems that arrive earlier than they should. The cost is real, and most of it is invisible until something breaks.

## What to do about it

Do not guess. Test. A single blood test tells you your actual level, and that one number is worth more than any amount of assuming. Casual midday sun exposure helps, but for many Indians, given skin pigment and indoor lifestyles, it is not enough on its own, which is exactly why supervised supplementation has become so common here. And if you do supplement, retest afterward, because the correct dose is the one that actually moves your number into range, not a generic figure copied from a pamphlet or a friend.

One more thing worth saying plainly: more is not better. Vitamin D is fat-soluble, which means it builds up, and very high unsupervised doses can cause harm. The goal is the right level, confirmed by a test, not the highest level you can chase.

Sunlight is not the whole story. Your skin and your VDR gene wrote the rest of it. Test what you absorb. Not what you assume.

## Fast FAQ

### Can I fix low vitamin D with sun alone?

For many Indians, often not, because skin pigment and indoor lifestyles limit production. Test first, then decide with a doctor.

### Does the VDR gene mean supplements won't work?

No. It influences how efficiently you use vitamin D, not whether you can. The fix is testing your level and adjusting the dose to your body.

### How often should I retest?

After starting supplementation, retest to confirm your level actually moved into range. Your numbers, not a generic target, should decide the dose.

### Can I take too much vitamin D?

Yes. It builds up in the body, so very high unsupervised doses can be harmful. Aim for the right level under guidance, not the highest possible.`,
  },
];

async function deleteExistingPostsAndAuthors() {
  const postIds = await client.fetch<string[]>(
    `*[_type == "post" && !(_id in path("drafts.**"))]._id`,
  );
  for (const id of postIds) await client.delete(id);
  if (postIds.length) console.log(`✓ deleted ${postIds.length} posts`);

  const authorIds = await client.fetch<string[]>(
    `*[_type == "author" && !(_id in path("drafts.**"))]._id`,
  );
  for (const id of authorIds) await client.delete(id);
  if (authorIds.length) console.log(`✓ deleted ${authorIds.length} authors`);
}

// ---------------------------------------------------------------------------
// SAFETY GUARD
// This script DELETES every existing content document before recreating it
// from the seed data. Without these checks a single `pnpm seed` pointed at a
// live dataset destroys all editorial work, with no undo.
//   --dry-run            show the target and exit without writing anything
//   --force-production   required to run against the "production" dataset
// ---------------------------------------------------------------------------
const seedArgv = process.argv.slice(2);
const DRY_RUN = seedArgv.includes("--dry-run");
const FORCE_PRODUCTION = seedArgv.includes("--force-production");

async function confirmDestructive(): Promise<void> {
  const ds = String(dataset);
  console.log("");
  console.log("  ***  DESTRUCTIVE OPERATION  ***");
  console.log("  project : " + String(projectId));
  console.log("  dataset : " + ds);
  console.log("  This deletes ALL existing content documents in that dataset,");
  console.log("  then recreates them from seed-data. Editorial changes are lost.");
  console.log("");

  if (DRY_RUN) {
    console.log("  --dry-run given: nothing will be written. Exiting.");
    process.exit(0);
  }

  if (ds === "production" && !FORCE_PRODUCTION) {
    console.error("  REFUSING to run against the \"production\" dataset.");
    console.error("  Back up first:  npx sanity dataset export " + ds + " backup.tar.gz");
    console.error("  Then re-run with --force-production if you really mean it.");
    process.exit(1);
  }

  if (!process.stdin.isTTY) {
    console.error("  No interactive terminal, so no confirmation is possible.");
    console.error("  Re-run from a terminal, or use --dry-run to preview.");
    process.exit(1);
  }

  const readline = await import("node:readline/promises");
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  const answer = await rl.question('  Type the dataset name ("' + ds + '") to continue: ');
  rl.close();
  if (answer.trim() !== ds) {
    console.error("  Confirmation did not match. Aborted.");
    process.exit(1);
  }
}

async function seed() {
  await confirmDestructive();

  console.log(`Seeding MatchGenes Sanity project ${projectId}/${dataset}...\n`);
  await deleteExistingPostsAndAuthors();

  await client.createOrReplace(AUTHOR);
  console.log("✓ Author 'The Editors' upserted");

  for (const n of NUGGETS) {
    const publishedAt = new Date(Date.now() - n.daysAgo * 86_400_000).toISOString();
    await client.createOrReplace({
      _id: n._id,
      _type: "post",
      title: n.title,
      slug: { _type: "slug", current: n.slug },
      excerpt: n.excerpt,
      category: n.category,
      author: { _type: "reference", _ref: AUTHOR._id },
      publishedAt,
      readTime: n.readTime,
      variant: n.variant,
      featured: n.featured ?? false,
      body: blocks(n.body),
    });
  }
  console.log(`✓ ${NUGGETS.length} nuggets upserted`);
  console.log("\nDone. Refresh http://localhost:5002 to see them.");
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
