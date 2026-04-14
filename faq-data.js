const faqData = [
  {
    category: "membership",
    question: "What makes this gym different from a regular commercial gym?",
    answer: "We focus on privacy and training quality. We limit how many members train at the same time so you can work out more comfortably without long waits or an overcrowded atmosphere.",
    keywords: ["different", "commercial gym", "privacy", "training quality", "not crowded", "comfortable"]
  },
  {
    category: "membership",
  question: "Are there any hidden registration fees?",
  answer: "No. All costs are explained clearly from the beginning. The price you pay already covers the facilities and access included in your selected package.",
  keywords: [
    "hidden fees",
    "registration fee",
    "admin fee",
    "transparent pricing",
    "extra fee",
    "extra cost",
    "additional fee",
    "sign up fee"
  ]
  },
  {
    category: "membership",
    question: "Can I try the gym before signing up?",
    answer: "Yes. We offer a First Visit trial session so you can experience the atmosphere, try the equipment, and see our cleanliness standards before committing.",
    keywords: [
    "trial",
    "trial session",
    "trial day",
    "first visit",
    "try gym",
    "try the gym",
    "before signing up",
    "before joining",
    "before membership",
    "visit first",
    "test gym",
    "free trial"
  ]
  },
  {
    category: "membership",
    question: "What if I need to move away or leave town for a while?",
    answer: "We provide a membership freeze option. You can temporarily pause your membership without losing the remaining active period.",
    keywords: ["freeze", "pause membership", "leave town", "temporary stop", "membership pause"]
  },
  {
    category: "membership",
    question: "Does membership include access to all studio classes?",
    answer: "Our all-access package includes both the gym area and all studio classes without additional fees.",
    keywords: ["membership", "studio class", "all access", "class included", "package"]
  },
  {
    category: "membership",
    question: "What is the minimum age to become a member?",
    answer: "The minimum age is 16 years old with parental consent, to help ensure safety and readiness when using weights.",
    keywords: ["minimum age", "age requirement", "16 years old", "parental consent", "member age"]
  },
  {
    category: "membership",
    question: "Is there a long-term contract?",
    answer: "We offer several package options, from monthly to yearly. You are free to choose what fits your lifestyle without being forced into a long-term commitment if you do not want one.",
    keywords: ["contract", "long term", "monthly", "yearly", "package options"]
  },

  {
    category: "facilities",
    question: "Is the gym usually crowded?",
    answer: "We use a capacity management system to keep the training area from becoming too full, so members can enjoy a more comfortable and exclusive workout experience.",
    keywords: ["crowded", "busy", "capacity", "comfortable", "exclusive"]
  },
  {
    category: "facilities",
    question: "How clean are the equipment and the facility?",
    answer: "Cleanliness is one of our priorities. Equipment is sanitized regularly every day, and hand sanitizer plus disinfectant wipes are available in different areas of the gym.",
    keywords: [
    "clean",
    "cleanliness",
    "how clean",
    "sanitized",
    "sanitised",
    "hygiene",
    "equipment clean",
    "facility clean",
    "wipes",
    "hand sanitizer",
    "dirty gym"
  ]
  },
  {
    category: "facilities",
    question: "Are there lockers and private changing rooms?",
    answer: "Yes. We provide changing rooms and showers designed to feel clean, comfortable, and private for every member.",
    keywords: ["lockers", "changing room", "shower", "private", "facility"]
  },
  {
    category: "facilities",
    question: "Is parking available and secure?",
    answer: "Yes. We provide a spacious parking area with security so you can train with more peace of mind.",
    keywords: ["parking", "secure parking", "spacious", "vehicle", "safe"]
  },
  {
    category: "facilities",
    question: "Will beginners feel judged or intimidated here?",
    answer: "Yes. Our atmosphere is designed to be respectful and beginner-friendly. We want members to focus on their own progress, not on showing off.",
    keywords: [
    "beginner",
    "beginner friendly",
    "new to gym",
    "first time gym",
    "intimidated",
    "judged",
    "comfortable",
    "respectful",
    "new member",
    "starter",
    "gym anxiety"
  ]
  },
  {
    category: "facilities",
    question: "Is the equipment complete enough for experienced lifters or bodybuilders?",
    answer: "Yes. We use complete, high-standard equipment selected to support effective training for different goals while still being approachable for beginners.",
    keywords: ["equipment", "complete", "bodybuilder", "experienced", "beginner friendly", "training"]
  },

  {
    category: "personal_training",
    question: "Why should I take personal training?",
    answer: "Personal training helps make every minute of your workout more effective and safer. Your trainer guides your technique, reduces injury risk, and creates a program tailored to your goals.",
    keywords: ["why PT", "personal training", "effective", "safe", "injury", "tailored program"]
  },
  {
    category: "personal_training",
    question: "Will trainers pressure me to buy supplements?",
    answer: "No. Our trainers focus on natural eating habits and proper training technique. Supplement advice is only discussed when needed or when you ask for it.",
    keywords: ["supplements", "pressure", "trainer", "natural eating", "nutrition"]
  },
  {
    category: "personal_training",
    question: "Can I choose a male or female trainer?",
    answer: "Yes. You can choose the trainer you feel most comfortable communicating with.",
    keywords: [
    "male trainer",
    "female trainer",
    "choose trainer",
    "trainer preference",
    "pick trainer",
    "select trainer",
    "woman trainer",
    "man trainer",
    "trainer gender",
    "choose male trainer",
    "choose female trainer"
  ]
  },
  {
    category: "personal_training",
    question: "What if I do not feel comfortable with my assigned trainer?",
    answer: "Your comfort comes first. You can request to change trainers at any time without needing to feel awkward about it.",
    keywords: ["change trainer", "not comfortable", "trainer fit", "request", "comfort"]
  },
  {
    category: "personal_training",
    question: "Will my trainer also monitor my nutrition outside the gym?",
    answer: "Yes. Our PT program includes nutrition consultation to help make sure your lifestyle outside the gym supports your physical transformation.",
    keywords: ["nutrition", "outside gym", "monitor", "PT program", "consultation"]
  },
  {
    category: "personal_training",
    question: "How soon can I see results with personal training?",
    answer: "That depends on your discipline and goals, but many members start noticing better energy and strength within the first 2 to 4 weeks.",
    keywords: ["results", "how soon", "2 to 4 weeks", "energy", "strength", "progress"]
  },
  {
    category: "personal_training",
    question: "If I am already experienced, do I still need a trainer?",
    answer: "Even experienced lifters can benefit from a trainer. A coach can help improve technique, spot small form issues, and provide extra motivation so progress does not stall.",
    keywords: ["experienced", "still need trainer", "form", "technique", "motivation", "progress"]
  },

  {
    category: "studio_class",
    question: "Are studio classes suitable for someone who has never joined one before?",
    answer: "Yes. Our classes include different levels, and instructors can provide easier movement options for beginners during each session.",
    keywords: ["studio class", "beginner", "never joined", "levels", "movement options"]
  },
  {
    category: "studio_class",
    question: "What happens if I arrive late to class?",
    answer: "For safety and to avoid disturbing others, we recommend arriving 10 minutes early. The maximum late tolerance is 5 minutes.",
    keywords: ["late", "class", "arrive late", "10 minutes early", "tolerance"]
  },
  {
    category: "studio_class",
    question: "How many people are usually in one class?",
    answer: "Class capacity is limited so the instructor can monitor each participant’s movement more closely and maintain a high-touch experience.",
    keywords: ["class capacity", "how many people", "limited", "instructor", "high touch"]
  },
  {
    category: "studio_class",
    question: "Do I need to bring my own equipment for classes, such as a mat?",
    answer: "We provide standard premium class equipment that is cleaned regularly. You are still welcome to bring your own personal equipment if you prefer.",
    keywords: ["bring equipment", "mat", "class equipment", "premium", "cleaned"]
  },
  {
    category: "studio_class",
    question: "What types of classes are available?",
    answer: "We offer classes ranging from higher-intensity options such as cardio and HIIT to calmer sessions focused on flexibility and balance such as yoga or pilates.",
    keywords:[
    "types of classes",
    "classes",
    "class options",
    "studio class",
    "studio classes",
    "group class",
    "group classes",
    "HIIT",
    "cardio",
    "yoga",
    "pilates"
  ]
  },

  {
    category: "policy",
    question: "What should I bring on my first visit?",
    answer: "Please bring comfortable workout clothes, clean indoor shoes, a small towel, and your motivation to start.",
    keywords: [
    "first visit",
    "what to bring",
    "bring",
    "first time",
    "first day",
    "gym clothes",
    "workout clothes",
    "shoes",
    "indoor shoes",
    "towel"
  ]
  },
  {
    category: "policy",
    question: "What is your refund policy?",
    answer: "We have a clear refund policy in the registration form for certain medical emergency situations with supporting documents such as a doctor’s note.",
    keywords: ["refund", "refund policy", "medical emergency", "doctor note", "registration"]
  },
  {
    category: "policy",
    question: "Can I take photos or videos inside the gym?",
    answer: "Yes, as long as it does not disturb other members or capture them without permission. We care strongly about everyone’s comfort and privacy.",
    keywords: ["photos", "videos", "privacy", "permission", "gym rules"]
  },
  {
    category: "policy",
    question: "What happens if I accidentally damage equipment?",
    answer: "We understand that accidents can happen. As long as you use the equipment properly and follow instructions, there is no need to panic. We also perform routine maintenance.",
    keywords: ["damage equipment", "accident", "maintenance", "instructions", "rules"]
  },
  {
    category: "policy",
    question: "How can I send feedback or complaints?",
    answer: "You can share suggestions or complaints through our digital feedback channel or directly with our staff. We handle feedback professionally and aim to respond within 24 hours.",
    keywords: ["feedback", "complaint", "suggestion", "staff", "respond"]
  }
];

window.faqData = faqData;