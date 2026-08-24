/**
 * The 10 Leadership Questions — page content.
 *
 * SOURCE: KYNDER Website Design Brief, Part 4.
 * The brief states: "Please use this text exactly — do not paraphrase or shorten it."
 *
 * Punctuation is character-for-character as authored: straight apostrophes (U+0027),
 * straight double quotes (U+0022), em dashes (U+2014). Do not let an editor or
 * formatter "smarten" these into curly quotes — the snapshot test compares exactly.
 *
 * ARABIC (A3): `questionAr`/`stepsAr` are transcreations, DRAFT and awaiting owner
 * approval (see docs/PENDING.md). Q01/Q04/Q09 are the owner-reviewed A1 sample,
 * lifted verbatim; the rest follow the same voice — contemporary MSA, warm/plain/
 * confident, masculine-generic imperative address (the neutral default the A1
 * sample established), per docs/GLOSSARY-AR.md. The English above every Arabic
 * line is verbatim and unchanged.
 */

import type { Locale } from "@/i18n/config";

export type Pillar =
  | "COURAGE"
  | "COMMUNICATION"
  | "EMPATHY"
  | "SELF-AWARENESS"
  | "CONSISTENCY"
  | "GROWTH MINDSET";

export type Question = {
  /** Display number, "01"-"10". Also the deep-link anchor: /questions#q-01 */
  no: string;
  question: string;
  pillar: Pillar;
  steps: [string, string, string, string, string];
  /**
   * A2 Slice 6 — parallel Arabic content. Authored in A3 (DRAFT, awaiting owner
   * approval). When present, the resolver prefers it under the `ar` locale and
   * falls back to the English `question`/`steps` otherwise — never a blank render.
   */
  questionAr?: string;
  stepsAr?: [string, string, string, string, string];
};

/** Brief Part 4 page name — the /questions page h1. Verbatim; matches home.ts. */
export const heading = "The 10 Leadership Questions";

export const questions: Question[] = [
  {
    no: "01",
    question:
      "What conversation have I been avoiding — and what am I afraid will happen if I have it?",
    pillar: "COURAGE",
    steps: [
      "Name the conversation out loud, or write it down — vague avoidance thrives on staying unnamed.",
      "Write down exactly what you're afraid will happen if you have it.",
      "Ask yourself what happens if you avoid it for another month.",
      "Choose one sentence you could open with — nothing else, just the opener.",
      "Put a date on your calendar this week to have it.",
    ],
    // Arabic (A3) — DRAFT awaiting owner approval. See docs/PENDING.md.
    questionAr:
      "ما الحديث الذي ظللتُ أتجنّبه — وما الذي أخشى أن يحدث إن أجريتُه؟",
    stepsAr: [
      "سمِّ هذا الحديث بصوتٍ مسموع، أو اكتُبه — فالتجنّب المبهم يزدهر ما دام بلا اسم.",
      "اكتُب بالتحديد ما الذي تخشى حدوثه إن أجريتَه.",
      "اسأل نفسك: ماذا يحدث إن تجنّبتَه شهرًا آخر؟",
      "اختَر جملةً واحدة تفتتح بها الحديث — لا أكثر، مجرّد بداية.",
      "حدِّد له موعدًا في جدولك هذا الأسبوع.",
    ],
  },
  {
    no: "02",
    question:
      "When someone pushes back on me, do I actually listen — or am I just waiting to respond?",
    pillar: "COMMUNICATION",
    steps: [
      "Next time someone disagrees, count to three before replying.",
      "Repeat back what they said, in your own words, before you respond.",
      "Ask one genuine follow-up question instead of defending your position.",
      "Notice if your body tenses when challenged — that's often the tell.",
      "Afterwards, ask yourself honestly: did I actually change my mind about anything?",
    ],
    questionAr:
      "حين يعترض عليّ أحدهم، هل أُنصت فعلًا — أم أنّني أنتظر دوري في الردّ فحسب؟",
    stepsAr: [
      "في المرّة القادمة التي يخالفك فيها أحد، عُدَّ إلى ثلاثة قبل أن تردّ.",
      "أعِد ما قاله بكلماتك أنت قبل أن تجيب.",
      "اطرح سؤال متابعةٍ واحدًا صادقًا، بدل أن تدافع عن موقفك.",
      "انتبه إن كان جسدك يتوتّر حين تُواجَه بالاعتراض — فذلك غالبًا هو العلامة.",
      "بعدها، اسأل نفسك بصدق: هل غيّرتُ رأيي فعلًا في أيّ شيء؟",
    ],
  },
  {
    no: "03",
    question: "Whose voice on my team do I hear the least, and why?",
    pillar: "EMPATHY",
    steps: [
      "List your team and mark who actually spoke in your last three meetings.",
      "Book a 1-on-1 with the quietest person this week.",
      "Ask them directly: \"What haven't you told me that I should know?\"",
      "In your next meeting, ask a direct question to someone who usually stays quiet.",
      "Notice if the same people dominate every conversation — and interrupt the pattern.",
    ],
    questionAr: "مَن في فريقي أقلُّ مَن أسمع صوته، ولماذا؟",
    stepsAr: [
      "اكتُب أسماء فريقك، وأشِّر إلى مَن تكلّم فعلًا في اجتماعاتك الثلاثة الأخيرة.",
      "رتِّب لقاءً فرديًّا مع أكثرهم صمتًا هذا الأسبوع.",
      "اسأله مباشرةً: «ما الذي لم تُخبرني به وكان ينبغي أن أعرفه؟»",
      "في اجتماعك القادم، وجِّه سؤالًا صريحًا إلى شخصٍ اعتاد أن يلزم الصمت.",
      "انتبه إن كان الأشخاص أنفسهم يهيمنون على كل نقاش — واكسِر هذا النمط.",
    ],
  },
  {
    no: "04",
    question:
      "What feedback have I received more than once that I still haven't acted on?",
    pillar: "SELF-AWARENESS",
    steps: [
      "Write down every piece of repeated feedback you can remember.",
      "Pick the one that stings the most — that's usually the truest.",
      "Ask one trusted colleague if they'd say the same thing.",
      "Choose one small, specific behaviour to change this month.",
      "Tell someone what you're working on, so they can hold you to it.",
    ],
    questionAr:
      "ما الملاحظة التي تلقّيتُها أكثر من مرّة ولم أتصرّف بشأنها بعد؟",
    stepsAr: [
      "اكتُب كل ملاحظةٍ متكرّرة تستطيع تذكّرها.",
      "اختَر أشدَّها إيلامًا — فهي غالبًا أصدقها.",
      "اسأل زميلًا واحدًا تثق به: هل كان ليقول الشيء نفسه؟",
      "اختَر سلوكًا واحدًا صغيرًا ومحدّدًا لتغيّره هذا الشهر.",
      "أخبِر أحدًا بما تعمل عليه، كي يُذكّرك به ويُحاسبك عليه.",
    ],
  },
  {
    no: "05",
    question:
      "If my team described how I show up under pressure, would I recognise myself?",
    pillar: "SELF-AWARENESS",
    steps: [
      "Think back to your last stressful week — what did you actually do?",
      "Ask one direct report, honestly, how you seem under pressure.",
      "Notice your own warning signs — short replies, cancelled 1-on-1s, a sharper tone.",
      "Pick one thing you'll do differently next time pressure hits.",
      "Tell your team what you're working on — it invites honesty, not perfection.",
    ],
    questionAr:
      "لو وصف فريقي كيف أكون تحت الضغط، هل سأعرف نفسي في وصفهم؟",
    stepsAr: [
      "استرجِع آخر أسبوعٍ مرهقٍ مررتَ به — ماذا فعلتَ فيه فعلًا؟",
      "اسأل أحد مرؤوسيك المباشرين بصراحة: كيف أبدو تحت الضغط؟",
      "تنبّه إلى علاماتك التحذيريّة — ردودٌ مقتضبة، لقاءاتٌ فرديّة مُلغاة، نبرةٌ أحدّ.",
      "اختَر أمرًا واحدًا ستفعله على نحوٍ مختلف حين يشتدّ الضغط في المرّة القادمة.",
      "أخبِر فريقك بما تعمل عليه — فذلك يدعو إلى الصدق، لا إلى الكمال.",
    ],
  },
  {
    no: "06",
    question:
      "What's one hard truth I need to tell someone this week — and how can I say it with respect?",
    pillar: "COURAGE",
    steps: [
      "Write the truth down in one plain sentence, with no cushioning.",
      "Separate the behaviour from the person in how you phrase it.",
      "Choose a private setting, not a group one.",
      "Plan to say it early in the conversation, not buried at the end.",
      "Book the conversation before the week is out.",
    ],
    questionAr:
      "ما الحقيقة الصعبة الواحدة التي عليّ أن أقولها لأحدهم هذا الأسبوع — وكيف أقولها باحترام؟",
    stepsAr: [
      "اكتُب الحقيقة في جملةٍ واحدة واضحة، دون تلطيف.",
      "افصِل السلوك عن الشخص في صياغتك.",
      "اختَر مكانًا خاصًّا، لا أمام مجموعة.",
      "خطِّط لقولها في بداية الحديث، لا أن تدفنها في نهايته.",
      "حدِّد موعد الحديث قبل انقضاء الأسبوع.",
    ],
  },
  {
    no: "07",
    question:
      "Am I consistent, or do people have to guess which version of me they'll get today?",
    pillar: "CONSISTENCY",
    steps: [
      "Ask yourself what mood you walked in with today — and whether it showed.",
      "Notice if your standards shift depending on how busy you are.",
      "Pick one behaviour — tone, responsiveness, follow-through — to keep steady this week.",
      "Ask a colleague, honestly, if they'd call you predictable in a good way.",
      "Build one small routine that stays the same no matter what kind of day it is.",
    ],
    questionAr:
      "هل أنا ثابتٌ على حال، أم يضطرّ الناس إلى تخمين أيّ نسخةٍ منّي سيجدون اليوم؟",
    stepsAr: [
      "اسأل نفسك بأيّ مزاجٍ دخلتَ اليوم — وهل بدا ذلك للآخرين؟",
      "انتبه إن كانت معاييرك تتبدّل تبعًا لمدى انشغالك.",
      "اختَر سلوكًا واحدًا — النبرة، سرعة الاستجابة، إتمام ما تبدأه — لتُبقيه ثابتًا هذا الأسبوع.",
      "اسأل زميلًا بصراحة: هل يراك ثابتًا يمكن الاعتماد عليه — بالمعنى الحسَن؟",
      "ابْنِ عادةً صغيرة واحدة تبقى كما هي مهما كان نوع يومك.",
    ],
  },
  {
    no: "08",
    question:
      "What did I get wrong recently — did I treat it as failure, or as information?",
    pillar: "GROWTH MINDSET",
    steps: [
      "Write down what actually happened, without the self-judgment attached.",
      "Ask what the mistake taught you that success wouldn't have.",
      "Say it out loud to someone else — naming it out loud reduces its weight.",
      "Decide one thing you'll do differently because of it.",
      "Notice how you talk about your own mistakes in front of your team.",
    ],
    questionAr:
      "ما الذي أخطأتُ فيه مؤخّرًا — وهل عاملتُه بوصفه فشلًا، أم بوصفه معلومة؟",
    stepsAr: [
      "اكتُب ما حدث فعلًا، دون أن تُصدر حكمًا على نفسك.",
      "اسأل نفسك ما الذي علّمك إيّاه الخطأ ممّا لم يكن النجاح ليعلّمه.",
      "قُلْه بصوتٍ مسموع لشخصٍ آخر — فتسميته بصوتٍ عالٍ تُخفّف من ثِقله.",
      "قرِّر أمرًا واحدًا ستفعله على نحوٍ مختلف بسببه.",
      "انتبه إلى الطريقة التي تتحدّث بها عن أخطائك أمام فريقك.",
    ],
  },
  {
    no: "09",
    question:
      "Before I react to bad news, do I pause long enough to actually understand it first?",
    pillar: "COMMUNICATION",
    steps: [
      "Practice one full breath before you respond to bad news, every time.",
      "Ask a clarifying question before offering an opinion.",
      "Delay your first reaction email or message by ten minutes.",
      "Ask \"what don't I know yet?\" before deciding what it means.",
      "Notice if your first instinct is usually blame — and catch it.",
    ],
    questionAr:
      "قبل أن أنفعل بالأخبار السيّئة، هل أتوقّف مدّةً كافية لأفهمها أولًا حقًّا؟",
    stepsAr: [
      "تدرَّب على أخذ نفَسٍ كاملٍ واحد قبل أن تردّ على أيّ خبرٍ سيّئ، في كل مرّة.",
      "اطرح سؤالًا يستوضح الأمر قبل أن تُبدي رأيًا.",
      "أخِّر أوّل رسالةٍ تردّ بها — بريدًا أو رسالةً نصّية — عشر دقائق.",
      "اسأل: «ما الذي لا أعرفه بعد؟» قبل أن تقرّر ما معناه.",
      "انتبه إن كان أوّل ما يتبادر إليك عادةً هو اللوم — وأمسِك بنفسك قبل أن تنساق إليه.",
    ],
  },
  {
    no: "10",
    question:
      "Who on my team needs to hear that I see their effort, not just their output?",
    pillar: "EMPATHY",
    steps: [
      "Think of one person whose effort has gone unspoken lately.",
      "Be specific — name exactly what you saw them do, not just \"good job.\"",
      "Say it in person or by name, not folded into a group message.",
      "Do it this week, while it's still relevant.",
      "Make it a habit, not a one-off.",
    ],
    questionAr:
      "مَن في فريقي يحتاج أن يسمع أنّني أرى جهده، لا نتائجه فحسب؟",
    stepsAr: [
      "فكِّر في شخصٍ واحد ظلّ جهده دون ذكرٍ في الآونة الأخيرة.",
      "كن محدَّدًا — سمِّ بالضبط ما رأيته يفعله، لا مجرّد «عملٌ جيّد».",
      "قُلْه له شخصيًّا أو باسمه، لا مطويًّا داخل رسالةٍ جماعيّة.",
      "افعل ذلك هذا الأسبوع، ما دام الأمر ما يزال ذا صلة.",
      "اجعله عادةً، لا حدثًا عابرًا.",
    ],
  },
];

/** Rendered under the last question, above the CTA button. */
export const closingLine =
  "Sit with one a week. If a question opens up more than you expected, that's usually the one worth bringing to a session.";

/** Label of the CTA button that follows the closing line. */
export const closingCta = "Book a Session to Talk It Through";

/** Label above the 5 steps in the open state of a question. */
export const stepsLabel = "5 steps you can take now";

/**
 * Arabic for the /questions page chrome (A3 DRAFT — awaiting owner approval).
 * The heading matches the home preview heading for consistency. `countOther` is
 * used as `${n} ${countOther}` in the screen-reader result count.
 */
export const questionsPageAr = {
  heading: "أسئلة القيادة العشرة",
  closingLine:
    "اجلس مع سؤالٍ واحد كل أسبوع. وإن فتح لك سؤالٌ أكثر ممّا توقّعت، فهو غالبًا السؤال الجدير بأن تحمله إلى جلسة.",
  closingCta: "احجز جلسة لنتحدّث في الأمر",
  stepsLabel: "خمس خطوات يمكنك اتّخاذها الآن",
  filterAll: "الكل",
  filterAria: "تصفية الأسئلة حسب الركيزة",
  noMatch: "لا توجد أسئلة تطابق هذه التصفية.",
  countOne: "سؤال واحد معروض",
  countOther: "أسئلة معروضة",
} as const;

/** Filter row order, if the pillar filter is built. "All" is prepended in the UI. */
export const pillars: Pillar[] = [
  "COURAGE",
  "COMMUNICATION",
  "EMPATHY",
  "SELF-AWARENESS",
  "CONSISTENCY",
  "GROWTH MINDSET",
];

/**
 * Arabic pillar labels (A3 DRAFT) — the six pillars per docs/GLOSSARY-AR.md.
 * The pillar KEYS stay the English enum (they are data identifiers, not copy);
 * only the displayed label is localized. Used by the pillar badges and filter.
 */
export const pillarLabelsAr: Record<Pillar, string> = {
  COURAGE: "الشجاعة",
  COMMUNICATION: "التواصل",
  EMPATHY: "التعاطف",
  "SELF-AWARENESS": "الوعي بالذات",
  CONSISTENCY: "الثبات",
  "GROWTH MINDSET": "عقلية النمو",
};

/** Localized pillar label: Arabic under `ar`, the English enum otherwise. */
export function pillarLabel(locale: Locale, pillar: Pillar): string {
  return locale === "ar" ? pillarLabelsAr[pillar] : pillar;
}
