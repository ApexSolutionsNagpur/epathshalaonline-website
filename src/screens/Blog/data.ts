export interface ArticleSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  quote?: string;
}

export interface BlogArticle {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  date: string;
  isoDate: string;
  readTime: string;
  author: string;
  tags: string[];
  image: string;
  imageCaption?: string;
  excerpt: string;
  featured?: boolean;
  editorsPick?: boolean;
  published: boolean;
  content: string[];
  sections: ArticleSection[];
}

export const BLOG_CATEGORIES = [
  "All Articles",
  "School News",
  "Academics",
  "Events & Celebrations",
  "Student Achievements",
  "Sports & Fitness",
  "Arts & Culture",
  "Technology & Innovation",
  "Parenting & Education",
  "Teacher Insights",
] as const;

export const SAMPLE_ARTICLES: BlogArticle[] = [
  {
    slug: "building-conceptual-clarity-grades-1-to-10",
    title: "Building Conceptual Clarity from Grade 1 to Grade 10",
    subtitle: "Why understanding the 'why' behind every concept creates confident, independent learners.",
    category: "Academics",
    date: "March 15, 2026",
    isoDate: "2026-03-15",
    readTime: "4 min read",
    author: "ePathshala Academic Team",
    tags: ["Conceptual Learning", "Grades 1–10", "NEP 2020"],
    image: "/images/academics-hero-classroom.jpg",
    imageCaption: "Interactive online classroom session focused on conceptual clarity.",
    excerpt:
      "How structured live classes, interactive doubt resolution, and NEP 2020 principles help students master fundamentals without rote memorisation.",
    featured: true,
    editorsPick: true,
    published: true,
    content: [
      "True academic confidence comes from understanding why a concept works, not merely memorising steps for an exam.",
      "Across Grades 1 to 10, ePathshala structures every lesson around inquiry, guided examples, and real-world connections.",
    ],
    sections: [
      {
        id: "beyond-rote",
        heading: "Moving Beyond Rote Memorisation",
        paragraphs: [
          "True academic confidence comes from understanding why a concept works, not merely memorising steps for an exam. When students grasp foundational ideas early, advanced topics in middle and secondary school become natural extensions.",
        ],
        bullets: [
          "Interactive live classes with real-time teacher questioning",
          "Recorded revision sessions for self-paced reinforcement",
          "Regular formative quizzes to identify learning gaps early",
        ],
      },
      {
        id: "nep-alignment",
        heading: "Aligned with NEP 2020",
        paragraphs: [
          "Our curriculum progression from Foundational (Grades 1–2) through Secondary (Grades 9–10) emphasises multidisciplinary thinking, communication, and critical reasoning.",
        ],
        quote: "When curiosity leads the classroom, students don't just prepare for exams—they prepare for life.",
      },
    ],
  },
  {
    slug: "hands-on-stem-and-robotics-for-young-learners",
    title: "Hands-On STEM & Robotics for Young Learners",
    subtitle: "Turning screen time into creative problem-solving with AIRoboticsShala.",
    category: "Technology & Innovation",
    date: "March 10, 2026",
    isoDate: "2026-03-10",
    readTime: "5 min read",
    author: "ePathshala STEM Faculty",
    tags: ["Robotics", "AI", "STEM", "AIRoboticsShala"],
    image: "/images/ai_robotics.webp",
    imageCaption: "Students exploring robotics and coding concepts.",
    excerpt:
      "Discover how AIRoboticsShala introduces students to coding, logical thinking, and practical STEM projects.",
    featured: true,
    editorsPick: true,
    published: true,
    content: [
      "Technology is most empowering when students learn how to build with it rather than only consume it.",
    ],
    sections: [
      {
        id: "learning-by-building",
        heading: "Learning by Building",
        paragraphs: [
          "Through AIRoboticsShala, students explore coding logic, sensors, and age-appropriate AI concepts through guided hands-on projects.",
        ],
        bullets: [
          "Structured problem-solving exercises",
          "Logical thinking and algorithmic reasoning",
          "Project-based teamwork and presentation",
        ],
      },
    ],
  },
  {
    slug: "balancing-academics-with-arts-dance-and-sports",
    title: "Balancing Academics with Arts, Dance, and Sports",
    subtitle: "How holistic co-curricular programs nurture confidence, discipline, and creativity.",
    category: "Arts & Culture",
    date: "March 04, 2026",
    isoDate: "2026-03-04",
    readTime: "4 min read",
    author: "ePathshala Holistic Team",
    tags: ["ArtShala", "DanceShala", "SportsShala", "Holistic Growth"],
    image: "/images/art_shala.webp",
    imageCaption: "Creative expression through ArtShala.",
    excerpt:
      "Why creative expression and physical fitness are essential partners to strong academic performance.",
    featured: true,
    published: true,
    content: [
      "Education thrives when intellectual growth is paired with creative expression and physical vitality.",
    ],
    sections: [
      {
        id: "beyond-textbooks",
        heading: "Growth Beyond Textbooks",
        paragraphs: [
          "Programs like ArtShala, DanceShala, and SportsShala give students structured avenues to explore painting, classical and contemporary dance, and fitness alongside core academics.",
        ],
      },
    ],
  },
  {
    slug: "supporting-your-childs-daily-online-learning-routine",
    title: "Supporting Your Child's Daily Online Learning Routine",
    subtitle: "Practical tips for parents to create a focused, distraction-free study environment at home.",
    category: "Parenting & Education",
    date: "February 26, 2026",
    isoDate: "2026-02-26",
    readTime: "5 min read",
    author: "ePathshala Parent Support",
    tags: ["Parenting", "Study Routine", "Online School"],
    image: "/images/academic-preparatory-stage.jpg",
    imageCaption: "Focused daily study habits build long-term consistency.",
    excerpt:
      "Simple, sustainable habits that help students stay engaged, organised, and balanced during online school days.",
    editorsPick: true,
    published: true,
    content: [
      "A consistent daily routine helps children transition smoothly into learning mode each morning.",
    ],
    sections: [
      {
        id: "study-space",
        heading: "Designing a Dedicated Study Space",
        paragraphs: [
          "A quiet, well-lit corner with minimal distractions signals to the brain that it is time to focus. Keep notebooks and stationery within reach before class begins.",
        ],
        bullets: [
          "Maintain consistent sleep and wake-up schedules",
          "Encourage short screen breaks between sessions",
          "Review weekly progress updates together",
        ],
      },
    ],
  },
  {
    slug: "structured-fitness-and-sports-coaching-online",
    title: "Structured Fitness & Sports Coaching for Online Students",
    subtitle: "How SportsShala keeps students active, energetic, and team-oriented.",
    category: "Sports & Fitness",
    date: "February 18, 2026",
    isoDate: "2026-02-18",
    readTime: "3 min read",
    author: "ePathshala Wellness Team",
    tags: ["SportsShala", "Fitness", "Athletics"],
    image: "/images/sport_shala.webp",
    imageCaption: "Team spirit and fitness through SportsShala.",
    excerpt:
      "Regular guided physical activity improves concentration, posture, and overall student well-being.",
    published: true,
    content: [
      "Physical fitness is a cornerstone of healthy student development.",
    ],
    sections: [
      {
        id: "daily-movement",
        heading: "Making Movement Part of the Week",
        paragraphs: [
          "SportsShala integrates guided warm-ups, coordination drills, and fitness routines that students can practice safely from home.",
        ],
      },
    ],
  },
  {
    slug: "classical-and-contemporary-dance-in-school-life",
    title: "Classical & Contemporary Dance in School Life",
    subtitle: "Building rhythm, posture, and cultural appreciation through DanceShala.",
    category: "Events & Celebrations",
    date: "February 10, 2026",
    isoDate: "2026-02-10",
    readTime: "4 min read",
    author: "ePathshala Cultural Desk",
    tags: ["DanceShala", "Performing Arts", "Culture"],
    image: "/images/dance_shala.webp",
    imageCaption: "Expressive classical and contemporary movement.",
    excerpt:
      "Exploring how performing arts strengthen memory, poise, and stage confidence.",
    published: true,
    content: [
      "Dance connects rhythm, storytelling, and physical coordination in a joyful learning format.",
    ],
    sections: [
      {
        id: "confidence-on-stage",
        heading: "Confidence Through Expression",
        paragraphs: [
          "Students in DanceShala learn foundational mudras, rhythm patterns, and choreography that build poise and self-expression.",
        ],
      },
    ],
  },
  {
    slug: "experiential-science-learning-in-middle-school",
    title: "Experiential Science Learning in Middle School",
    subtitle: "Encouraging curiosity and scientific inquiry in Grades 6 to 8.",
    category: "Teacher Insights",
    date: "February 02, 2026",
    isoDate: "2026-02-02",
    readTime: "4 min read",
    author: "ePathshala Science Faculty",
    tags: ["Middle Stage", "Science", "Inquiry"],
    image: "/images/academic-middle-stage.jpg",
    imageCaption: "Middle-stage students engaging in scientific inquiry.",
    excerpt:
      "Why asking 'what happens if?' is the most powerful habit a middle-school learner can develop.",
    published: true,
    content: [
      "Middle school is the ideal stage to transition from observing phenomena to testing hypotheses.",
    ],
    sections: [
      {
        id: "inquiry-led",
        heading: "Inquiry-Led Classrooms",
        paragraphs: [
          "Teachers guide students to connect textbook principles with everyday observations, fostering analytical thinking.",
        ],
      },
    ],
  },
  {
    slug: "admissions-open-grades-1-to-10-overview",
    title: "Admissions Open for Grades 1 to 10: What Parents Should Know",
    subtitle: "A quick guide to our structured online CBSE learning ecosystem.",
    category: "School News",
    date: "January 24, 2026",
    isoDate: "2026-01-24",
    readTime: "3 min read",
    author: "ePathshala Admissions Desk",
    tags: ["Admissions", "Grades 1–10", "CBSE"],
    image: "/images/heroimages.webp",
    imageCaption: "ePathshala students celebrating together.",
    excerpt:
      "Learn about our admission steps, required documents, and how to connect with our admission team.",
    published: true,
    content: [
      "ePathshala welcomes applications for Grades 1 to 10 through our online admission process.",
    ],
    sections: [
      {
        id: "getting-started",
        heading: "How to Begin",
        paragraphs: [
          "Parents can explore our Admissions page to review the 7-step journey and submit an online application form.",
        ],
      },
    ],
  },
  {
    slug: "preparing-secondary-students-for-board-readiness",
    title: "Preparing Secondary Students for Board-Level Readiness",
    subtitle: "Focused mentoring, regular assessments, and personalised feedback in Grades 9 and 10.",
    category: "Student Achievements",
    date: "January 15, 2026",
    isoDate: "2026-01-15",
    readTime: "4 min read",
    author: "ePathshala Secondary Faculty",
    tags: ["Grades 9–10", "Board Readiness", "Assessments"],
    image: "/images/academic-secondary-stage.jpg",
    imageCaption: "Focused study and mentoring for Grades 9 and 10.",
    excerpt:
      "How consistent practice, structured revision, and mentor feedback help secondary students excel.",
    published: true,
    content: [
      "Grades 9 and 10 require clarity, disciplined practice, and timely feedback.",
    ],
    sections: [
      {
        id: "structured-prep",
        heading: "Consistent Progress Tracking",
        paragraphs: [
          "Regular quizzes, assignments, and personalised teacher feedback ensure students stay on track throughout the academic year.",
        ],
      },
    ],
  },
];

export const PUBLISHED_ARTICLES = SAMPLE_ARTICLES.filter((a) => a.published);
