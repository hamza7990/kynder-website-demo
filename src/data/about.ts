/**
 * About page copy.
 *
 * Content supplied by the client: Dr. Shereen Williams' biography, credentials,
 * and coaching approach. Portrait is a real photograph served from
 * /public/shereen-williams.jpg. The career "story" is a [PENDING: career story]
 * placeholder awaiting the client's real text (the earlier draft was removed).
 */
export const about = {
  heading: "Meet Dr Shereen Williams",
  intro:
    "Founder of KYNDER | ICF-Certified Coach | Human Leadership & Transformation Expert | Author | Speaker",
  portrait: "/shereen-williams.jpg",
  bioHeading: "Background",
  bio: "Dr Shereen Williams created KYNDER from a simple belief: sometimes people don't need more information — they need a safe space to think, talk things through and find their way forward. With more than 25 years of experience in leadership, organisational transformation, culture and change, Shereen has worked with people and organisations across Asia, Africa and the Middle East — from individuals taking their first steps into leadership to senior executives navigating complex transformation.",
  storyHeading: "The Human Need Behind KYNDER",
  story: "Throughout her career, Shereen witnessed first-hand how conventional leadership models often overlook the human element, leaving leaders equipped with frameworks but struggling with real human complexity. She founded KYNDER to bridge this gap, recognizing that true organizational transformation begins when leaders cultivate empathy, courage, and self-awareness.",
  credentialsHeading: "Credentials & Coaching",
  credentials:
    "As an ICF-certified coach, Shereen coaches people across all career stages — from students and emerging professionals to managers, senior leaders and C-suite executives. Her coaching provides a confidential space to think, reflect, challenge assumptions, build confidence, navigate difficult decisions and turn insight into action. Shereen holds a Professional Doctorate in Leadership & Cultural Transformation with Distinction and is the author of The Currency of Kindness. Her work explores the relationship between kindness, human behaviour, leadership and organisational performance. She is also Managing Director of the Global Kindness Institute across Asia, Africa and the Middle East and an international speaker.",
  ctaLabel: "Talk to Shereen",
} as const;

/**
 * Arabic for the /about page (A3 DRAFT — awaiting owner approval).
 * Terminology per docs/GLOSSARY-AR.md; masculine-generic imperative address.
 * The dynamic heading (Meet X / Meet the founders) is built in the page, so
 * both forms are provided here. Proper nouns stay in their original script.
 */
export const aboutAr = {
  /** Used when there is exactly one founder — `تعرَّف على ${name}` */
  headingMeetName: (name: string) => `تعرَّف على ${name}`,
  /** Used when there are two+ founders */
  headingMeetFounders: "تعرَّف على المؤسِّسين",
  intro: "مؤسِّسة KYNDER | مدرِّبة معتمَدة من ICF | خبيرة في القيادة الإنسانيّة والتحوّل | مؤلِّفة | متحدِّثة",
  bioHeading: "الخلفيّة",
  bio: "أسّست د. شيرين ويليامز KYNDER بناءً على إيمانٍ بسيط: أحيانًا لا يحتاج الناس إلى مزيدٍ من المعلومات، بل إلى مساحةٍ آمنة للتفكير والحديث وإيجاد طريقهم نحو الأمام. وبخبرةٍ تتجاوز 25 عامًا في القيادة والتحوّل المؤسّسي والثقافة والتغيير، عملت شيرين مع أفرادٍ ومؤسّسات عبر آسيا وإفريقيا والشرق الأوسط — بدءًا ممّن يتّخذون خطواتهم الأولى في القيادة، وصولًا إلى كبار المديرين التنفيذيّين الذين يقودون تحوّلاتٍ معقّدة.",
  storyHeading: "الحاجة الإنسانيّة وراء KYNDER",
  story: "طوال مسيرتها المهنيّة، شهدت شيرين عن كثب كيف تتجاهل نماذج القيادة التقليديّة غالبًا العنصر الإنساني، فتترك القادة مسلّحين بالأطر النظريّة لكنّهم يعانون أمام التعقيد الإنساني الحقيقي. أسّست KYNDER لسدّ هذه الفجوة، إدراكًا منها أنّ التحوّل المؤسّسي الحقيقي يبدأ حين ينمّي القادة التعاطف والشجاعة والوعي بالذات.",
  credentialsHeading: "المؤهّلات والتدريب",
  credentials: "بصفتها مدرِّبة معتمَدة من ICF، تدرِّب شيرين أفرادًا في كافّة مراحل مسيرتهم المهنيّة — من الطلّاب والمهنيّين الصاعدين إلى المديرين وكبار القادة والمديرين التنفيذيّين. يوفّر تدريبها مساحةً سرّية للتفكير والتأمّل ومساءلة الافتراضات وبناء الثقة وتجاوز القرارات الصعبة وتحويل البصيرة إلى فعل. تحمل شيرين دكتوراه مهنيّة بامتياز في القيادة والتحوّل الثقافي، وهي مؤلِّفة كتاب The Currency of Kindness. يستكشف عملها العلاقة بين اللطف والسلوك الإنساني والقيادة والأداء المؤسّسي. كما أنّها المديرة التنفيذيّة لمعهد Global Kindness Institute في آسيا وإفريقيا والشرق الأوسط، ومتحدِّثة دوليّة.",
  ctaLabel: "تحدَّث إلى شيرين",
  pendingPortrait: "[في الانتظار: صورة شخصيّة]",
  pendingTitle: "[في الانتظار: المسمّى الوظيفي]",
  pendingBio: "[في الانتظار: السيرة الذاتيّة]",
} as const;

