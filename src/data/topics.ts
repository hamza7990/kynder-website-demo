/**
 * Coaching Topics — page content.
 *
 * SOURCE: KYNDER Website Design Brief, Part 5 ("The topic list (15 to start, not limited to)").
 *
 * The brief lists each topic as a single line: "<title> — <blurb>".
 * `title` and `blurb` below are that line split on the em dash; concatenating them
 * as `${title} — ${blurb}` reproduces the brief's line character-for-character.
 *
 * `cluster` is a presentation-only grouping. It adds no copy and changes no text —
 * it exists so the page reads as four grouped sets rather than a flat wall of 15
 * identical cards. The brief does not name these groups; they are not shown as
 * client copy without approval.
 *
 * `slug` is derived kebab-case from the title. The brief specifies no slugs.
 *
 * ARABIC (A3): `titleAr`/`blurbAr` are transcreations, DRAFT and awaiting owner
 * approval (see docs/PENDING.md and docs/AR-REVIEW-TOPICS.md). Voice and terms per
 * docs/GLOSSARY-AR.md; masculine-generic imperative address. English is verbatim.
 */

export type Cluster = "conversations" | "team-trust" | "self" | "growth";

export type Topic = {
  slug: string;
  title: string;
  blurb: string;
  cluster: Cluster;
  /**
   * A2 Slice 6 — parallel Arabic content. Authored in A3 (DRAFT, awaiting owner
   * approval). The resolver prefers it under the `ar` locale and falls back to the
   * English `title`/`blurb` otherwise — never a blank render.
   */
  titleAr?: string;
  blurbAr?: string;
};

export const topics: Topic[] = [
  {
    slug: "having-hard-conversations",
    title: "Having hard conversations",
    blurb: "say what needs saying, without losing the relationship",
    cluster: "conversations",
    titleAr: "خوض المحادثات الصعبة",
    blurbAr: "قُلْ ما يجب أن يُقال، دون أن تخسر العلاقة",
  },
  {
    slug: "listening-better",
    title: "Listening better",
    blurb: "move from waiting to reply, to actually hearing people",
    cluster: "conversations",
    titleAr: "الإنصات على نحوٍ أفضل",
    blurbAr: "انتقِل من انتظار دورك في الردّ إلى أن تسمع الناس فعلًا",
  },
  {
    slug: "giving-and-receiving-feedback",
    title: "Giving and receiving feedback",
    blurb: "feedback that lands, and feedback you can actually use",
    cluster: "conversations",
    titleAr: "تقديم الملاحظات وتلقّيها",
    blurbAr: "ملاحظاتٌ تصل، وملاحظاتٌ يمكنك الاستفادة منها فعلًا",
  },
  {
    slug: "managing-conflict-on-your-team",
    title: "Managing conflict on your team",
    blurb: "address tension before it becomes dysfunction",
    cluster: "conversations",
    titleAr: "إدارة الخلاف داخل فريقك",
    blurbAr: "عالِج التوتّر قبل أن يتحوّل إلى خللٍ في العمل",
  },
  {
    slug: "leading-through-change",
    title: "Leading through change",
    blurb: "keep your team steady when the ground is shifting",
    cluster: "team-trust",
    titleAr: "القيادة عبر التغيير",
    blurbAr: "أبقِ فريقك ثابتًا حين تتزعزع الأرض من تحت الأقدام",
  },
  {
    slug: "delegation-and-letting-go",
    title: "Delegation and letting go",
    blurb: "hand off real ownership, not just tasks",
    cluster: "team-trust",
    titleAr: "التفويض والتخلّي عن التحكّم",
    blurbAr: "فوِّض مسؤوليّةً حقيقيّة، لا مجرّد مهامّ",
  },
  {
    slug: "building-trust-as-a-new-manager",
    title: "Building trust as a new manager",
    blurb: "earn credibility in the first 90 days",
    cluster: "team-trust",
    titleAr: "بناء الثقة كمديرٍ جديد",
    blurbAr: "اكسِب المصداقيّة في أوّل تسعين يومًا",
  },
  {
    slug: "building-psychological-safety",
    title: "Building psychological safety",
    blurb: "make it safe for your team to speak up and fail forward",
    cluster: "team-trust",
    titleAr: "بناء الأمان النفسي",
    blurbAr: "اجعل من الآمن لفريقك أن يجهر برأيه وأن يُخطئ ليتعلّم",
  },
  {
    slug: "imposter-syndrome",
    title: "Imposter syndrome",
    blurb: "lead confidently even when you feel unsure",
    cluster: "self",
    titleAr: "متلازمة المحتال",
    blurbAr: "قُدْ بثقةٍ حتى حين لا تشعر باليقين",
  },
  {
    slug: "burnout-and-sustainable-leadership",
    title: "Burnout and sustainable leadership",
    blurb: "lead well without running yourself into the ground",
    cluster: "self",
    titleAr: "الاحتراق الوظيفي والقيادة المستدامة",
    blurbAr: "قُدْ بإتقان دون أن تُنهك نفسك حتى الانهيار",
  },
  {
    slug: "work-life-boundaries",
    title: "Work-life boundaries",
    blurb: "lead fully without disappearing from your own life",
    cluster: "self",
    titleAr: "الحدود بين العمل والحياة",
    blurbAr: "قُدْ بحضورٍ كامل دون أن تختفي من حياتك أنت",
  },
  {
    slug: "navigating-up",
    title: "Navigating up",
    blurb: "manage expectations with your own manager or board",
    cluster: "growth",
    titleAr: "إدارة العلاقة مع مَن هم أعلى منك",
    blurbAr: "أدِرْ التوقّعات مع مديرك أو مجلس إدارتك",
  },
  {
    slug: "executive-presence",
    title: "Executive presence",
    blurb: "show up with authority in the room that matters",
    cluster: "growth",
    titleAr: "الحضور القيادي",
    blurbAr: "احضُر بمهابةٍ وثقلٍ في الغرفة التي تهمّ",
  },
  {
    slug: "career-transitions",
    title: "Career transitions",
    blurb: "step into a bigger role, or a different one entirely",
    cluster: "growth",
    titleAr: "التحوّلات المهنيّة",
    blurbAr: "انتقِل إلى دورٍ أكبر، أو إلى دورٍ مختلفٍ تمامًا",
  },
  {
    slug: "cross-cultural-leadership",
    title: "Cross-cultural leadership",
    blurb: "lead well across different markets and teams",
    cluster: "growth",
    titleAr: "القيادة عبر الثقافات",
    blurbAr: "قُدْ باقتدارٍ عبر أسواقٍ وفرقٍ مختلفة",
  },
];

/** Brief Part 5 page name — the /topics h1. Verbatim; matches home.ts. */
export const heading = "Coaching Topics";

/** Brief Part 5 opening line, in the client's words. Verbatim; matches home.ts. */
export const intro = "Visitors choose a topic, not a face — we match them to the right coach.";

/**
 * Presentation-only cluster order + labels shown above each group. Labels
 * describe what each group covers in the client's brand voice.
 */
export const clusters: { id: Cluster; label: string }[] = [
  { id: "conversations", label: "Conversations & Communication" },
  { id: "team-trust", label: "Team, Trust & Change" },
  { id: "self", label: "Self, Confidence & Boundaries" },
  { id: "growth", label: "Career Growth & Presence" },
];

/** Intro line for the page — visitors bring a topic, we match them to the right coach. */
export const poolLine = "a growing pool of accredited coaches";

/** Closing line under the topic grid. Note the leading ellipsis character (U+2026). */
export const moreLine =
  "…and more. If your topic isn't listed, tell us — we'll match you regardless.";

/** Three short trust markers shown below the grid. */
export const trustMarkers = [
  "Accredited coaches",
  "Confidential, always",
  "Matched to your topic and level",
] as const;

/**
 * Arabic for the /topics page chrome (A3 DRAFT — awaiting owner approval).
 * The heading + intro match the home topics preview for consistency. Cluster
 * labels are owner-pending copy (see docs/PENDING.md §4) — translated, still draft.
 * Terminology per docs/GLOSSARY-AR.md (accredited = معتمَد, confidential = سرّية).
 */
export const topicsPageAr = {
  heading: "موضوعات التدريب",
  intro: "يختار الزوّار موضوعًا، لا وجهًا — ونحن نطابقهم مع المدرِّب المناسب.",
  poolLine: "مجموعة متنامية من المدرِّبين المعتمَدين",
  moreLine: "…وغير ذلك. إن لم يكن موضوعك مدرجًا، فأخبِرنا — وسنطابقك على أيّ حال.",
  clusterLabels: {
    conversations: "المحادثات والتواصل",
    "team-trust": "الفريق والثقة والتغيير",
    self: "الذات والثقة والحدود",
    growth: "النموّ المهنيّ والحضور",
  } as Record<Cluster, string>,
  trustMarkers: [
    "مدرِّبون معتمَدون",
    "سرّية تامّة، دائمًا",
    "مطابَقة حسب موضوعك ومستواك",
  ] as const,
};

/** Reconstructs the brief's original single-line form, for the verbatim snapshot test. */
export const topicLine = (t: Topic): string => `${t.title} — ${t.blurb}`;
