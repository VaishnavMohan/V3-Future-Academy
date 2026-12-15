import { CMSData } from "./cms-types";

export const DEFAULT_CMS_DATA: CMSData = {
  siteSettings: {
    brandName: "V3 Future Academy",
    tagline: "Vision · Values · Victory",
    logoUrl: "/images/logo.png",
    utilityBannerText:
      "1-to-1 Online Tuition (KG–12th) · Free 30-Min 1-to-1 Demo Available",
    utilityCtaText: "Book 1-to-1 Free Demo →",
    headerCtaText: "Book 1-to-1 Demo",
    phone: "+965 6591 0346",
    secondaryPhone: "+91 95446 62254",
    whatsappNumber: "96565910346",
    whatsappGreetingText:
      "Hello V3 Future Academy! I would like to enquire about 1-to-1 Online Tuition / V3 Bloom KG / V3 Noor Quran Classes.",
    email: "v3futureacademy@gmail.com",
    operatingHours: "Sunday – Thursday: 9:00 AM – 9:00 PM",
    copyrightText: "© 2026 V3 Future Academy. All rights reserved.",
    socialLinks: {
      instagram:
        "https://www.instagram.com/v3_futureacademy?utm_source=qr&jplx=MWZjMHl3MGV4YjNjbw==",
      youtube: "https://youtube.com",
      linkedin: "https://linkedin.com",
    },
  },
  homePage: {
    hero: {
      badgeText: "VISION • VALUES • VICTORY",
      headlinePrefix: "Personalized Online Learning That Shapes",
      headlineHighlight: "Tomorrow’s Scholars",
      headlineSuffix: "",
      subheadline:
        "Guided exclusively by our dedicated team of **qualified mentors and online tutors**, we offer 1-to-1 live tuition from Kindergarten to Grade 12, joyful early childhood schooling with **V3 Bloom**, and structured Quran learning through **V3 Noor**.",
      primaryCtaText: "Book 1-to-1 Tuition Demo",
      secondaryCtaText: "Explore Programs",
      heroImageUrl: "/images/hero-tuition.jpg",
      heroImageAlt:
        "V3 Future Academy mentor guiding a student live 1-to-1 online",
      floatingCardTitle: "100% 1-on-1 Live Tuition",
      floatingCardSubtitle: "India, Kuwait, GCC & Worldwide",
      stats: [
        { value: "100% 1-on-1", label: "Undivided Mentor Attention" },
        { value: "KG – 12th", label: "All Major Global Syllabi" },
        { value: "Global", label: "India, GCC & Worldwide" },
      ],
    },
    liveClassroom: {
      eyebrow: "1-to-1 Online Tutoring Model",
      title: "How Your Free 30-Min Google Meet Demo Works",
      subtitle:
        "No apps to install. Join your dedicated mentor on Google Meet from any laptop or tablet.",
      badgeText: "Mentor + Student + Parent",
      agendaItems: [
        {
          time: "0–5 MIN",
          shortTitle: "Warm Intro",
          tag: "PART 01 · COMFORT & SYLLABUS CHECK",
          title: "Getting to Know Your Child's Learning Style",
          body: "The mentor greets your child on Google Meet, reviews their current school chapters and board syllabus, and builds an easy, pressure-free rapport.",
        },
        {
          time: "5–20 MIN",
          shortTitle: "1-to-1 Lesson",
          tag: "PART 02 · LIVE 1-TO-1 CONCEPT LESSON",
          title: "Experience Personalized Teaching First-Hand",
          body: "Using live Google Meet screen sharing, the tutor walks through a key topic at your child's pace, clearing doubts on the spot without any batch rush.",
        },
        {
          time: "20–30 MIN",
          shortTitle: "Study Plan",
          tag: "PART 03 · PARENT ROADMAP & SCHEDULE",
          title: "Custom Study Plan & Weekly Timings",
          body: "In the final 10 minutes, parents join to review strengths, syllabus gaps, and select convenient after-school or weekend Google Meet slots.",
        },
      ],
      compassEyebrow: "Parent Visibility",
      compassTitle: "V3 Victory Compass",
      masteryPercent: 92,
      masteryTitle: "Concept Mastery & Focus",
      masterySubtitle: "Tracked across every 1-to-1 class",
      postDemoTitle: "Post-Demo Parent Feedback",
      postDemoBody:
        "After your Google Meet trial, receive a clear summary of your child's strengths, syllabus gaps, and a recommended weekly plan.",
      ctaText: "Book a Free Live Demo",
    },
    difference: {
      eyebrow: "The V3 Future Academy Standard",
      title: "Why Discerning Parents Choose 1-to-1 Mentorship",
      subtitle:
        "Built on Vision, Values, and Victory—every lesson combines subject depth with calm, individual attention.",
      tallCardImageUrl: "/images/about-mentorship.jpg",
      tallCardImageAlt:
        "V3 Future Academy mentor guiding a student with personalized attention",
      tallCardBadge: "Vetted Educators",
      tallCardTitle: "Qualified Subject Mentors",
      tallCardBody:
        "Our tutors are selected for both academic mastery and patience. Students never feel rushed or hesitant to pause and ask foundational questions.",
      tallCardFooter: "CBSE · ICSE · IGCSE · State",
      tallCardLinkText: "Meet a tutor →",
      wideCardTag: "1-TO-1 LEARNING MODEL",
      wideCardTitle: "Personalized Attention, Zero Distractions",
      wideCardBody:
        "Unlike 30-student online batches where quiet learners fall behind, every minute of a V3 session is dedicated solely to your child's questions and pace.",
      wideCardFeatures: [
        { title: "Live Doubt Clearing", subtitle: "Instant step-by-step help" },
        { title: "Adaptive Pacing", subtitle: "Speed up or revise deeply" },
        { title: "School Sync", subtitle: "Aligned to weekly chapters" },
      ],
      timingCardTitle: "Flexible Timings",
      timingCardBody:
        "Schedule classes around school, sports, and family time—morning, evening, or weekends.",
      timingSlots: ["9 AM–12 PM", "4 PM–8:30 PM"],
      examCardTitle: "Exam-Focused Prep",
      examCardBody:
        "Past-paper drills, chapter tests, and clear parent progress reports.",
      examCardFooter: "Bi-weekly parent reviews",
    },
    howItWorks: {
      eyebrow: "Simple 4-Step Onboarding",
      title: "From First Enquiry to Steady Academic Progress",
      steps: [
        {
          num: "01",
          title: "Share Your Goals",
          body: "Submit your child's grade, board, and preferred time slot in under a minute.",
        },
        {
          num: "02",
          title: "30-Min Free Demo",
          body: "Your child meets a matched tutor live 1-to-1 to test comfort and teaching fit.",
        },
        {
          num: "03",
          title: "Custom Study Plan",
          body: "We map weekly sessions to upcoming school chapters and unit tests.",
        },
        {
          num: "04",
          title: "Parent Progress Sync",
          body: "Receive clear fortnightly updates on mastery, homework, and exam readiness.",
        },
      ],
    },
    storiesSection: {
      imageUrl: "/images/workshops-training.jpg",
      imageAlt:
        "V3 Future Academy interactive workshops and teacher training session",
    },
    carouselSection: {
      eyebrow: "Signature Academy Programs",
      title: "Tailored Tracks for Every Stage of Childhood",
      subtitle:
        "From joyful Online KG foundations to 1-to-1 Quran recitation and Grade 1–12 board mastery.",
      slides: [
        {
          id: "slide-bloom",
          badge: "V3 BLOOM · AGES 3.5–6",
          title: "Online KG School & Early Years Learning",
          subtitle: "Playful Foundations · Phonics · Early Numeracy",
          description:
            "Gentle, screen-safe 30-minute interactive sessions designed around songs, storytelling, phonics blocks, and hands-on parent-guided activities.",
          highlights: [
            "Jolly Phonics & Early Reading",
            "Number Sense & Pattern Play",
            "Show-and-Tell Confidence",
          ],
          imageUrl: "/images/v3-bloom.jpg",
          imageAlt: "V3 Bloom Online KG School — Early Years Learning",
          ctaText: "V3 Bloom Admissions",
          prefillProgram: "",
          prefillSubject: "V3 Bloom — Online KG School Enquiry",
        },
        {
          id: "slide-noor",
          badge: "V3 NOOR · ALL AGES",
          title: "1-to-1 Live Quran & Tajweed Classes",
          subtitle: "Tajweed & Recitation · Memorisation · Dedicated Tutors",
          description:
            "Patient, certified Quran mentors guiding students step-by-step through Noorani Qaida, accurate Makharij, Tajweed rules, and Hifz revision.",
          highlights: [
            "1-to-1 Male & Female Tutors",
            "Tajweed & Makharij Mastery",
            "Flexible Gulf & India Timings",
          ],
          imageUrl: "/images/v3-noor.jpg",
          imageAlt: "V3 Noor — Explore 1-to-1 Quran Classes",
          ctaText: "V3 Noor Admissions",
          prefillProgram: "",
          prefillSubject: "V3 Noor — Quran Classes Enquiry",
        },
        {
          id: "slide-school",
          badge: "V3 ACADEMIC · GRADES 1–12",
          title: "1-to-1 School & Board Exam Mentoring",
          subtitle: "CBSE · ICSE · IGCSE · State Boards",
          description:
            "Dedicated subject specialists who adapt every lesson to your child's school chapters, pace, and upcoming board exams.",
          highlights: [
            "Live Google Meet 1-to-1",
            "Weekly Parent Progress Sync",
            "Past-Paper & Mock Drills",
          ],
          imageUrl: "/images/hero-tuition.jpg",
          imageAlt: "V3 Future Academy 1-to-1 School Mentoring",
          ctaText: "Book School Demo",
          prefillProgram: "Grade 8",
          prefillSubject: "Mathematics",
        },
        {
          id: "slide-workshops",
          badge: "TEACHER EXCELLENCE",
          title: "Interactive Workshops & Mentor Training",
          subtitle: "Continuous Upskilling · Engaging Pedagogy",
          description:
            "Our educators undergo regular interactive learning workshops so every online session stays engaging, structured, and student-friendly.",
          highlights: [
            "Interactive Learning Methods",
            "Vetted Subject Specialists",
            "Consistent Quality Reviews",
          ],
          imageUrl: "/images/workshops-training.jpg",
          imageAlt: "V3 Future Academy Workshops & Teacher Training",
          ctaText: "Meet Our Mentors",
          prefillProgram: "Grade 10",
          prefillSubject: "Science",
        },
      ],
    },
    earlyYearsSection: {
      eyebrow: "Specialized Academy Wings",
      title: "Dedicated Tracks for Early Years & Quran Learning",
      subtitle:
        "Beyond Grades 1–12 academics, V3 Future Academy offers two thoughtfully crafted wings built for young learners and spiritual growth.",
      kgCard: {
        badge: "ONLINE KG SCHOOL · V3 BLOOM",
        title: "Playful, Screen-Safe Kindergarten at Home",
        subtitle: "Nursery · LKG · UKG (Ages 3.5 – 6 Years)",
        description:
          "Young children thrive on warmth, rhythm, and curiosity—not long lectures. V3 Bloom runs short, joyful 30–35 minute sessions with tactile home kits and gentle 1-to-1 or micro-pod mentorship.",
        imageUrl: "/images/v3-bloom-live.jpg",
        imageAlt: "V3 Bloom Online KG School live session",
        sessionFormat: "30–35 Min Joyful Sessions · Parent-Friendly Schedule",
        pillars: [
          {
            title: "Phonics & Story Circle",
            detail: "Letter sounds, picture books, and expressive speaking.",
          },
          {
            title: "Hands-On Numeracy",
            detail: "Counting blocks, shapes, sorting, and pattern games.",
          },
          {
            title: "Fine-Motor & Creative Play",
            detail: "Guided drawing, craft prompts, and rhythm activities.",
          },
          {
            title: "Monthly Milestone Notes",
            detail: "Warm feedback for parents on social & learning readiness.",
          },
        ],
        ctaText: "Enquire for V3 Bloom",
      },
      noorCard: {
        badge: "QURAN ACADEMY · V3 NOOR",
        title: "Heart-Centered 1-to-1 Quran Classes",
        subtitle: "Noorani Qaida · Tajweed · Memorisation",
        description:
          "Structured, respectful 1-to-1 online Quran instruction with certified tutors who nurture both accurate recitation and love for learning.",
        imageUrl: "/images/v3-noor-live.jpg",
        imageAlt: "V3 Noor 1-to-1 Quran Classes live session",
        sessionFormat: "1-to-1 Live Sessions · Flexible Gulf & IST Slots",
        pillars: [
          {
            title: "Noorani Qaida Foundations",
            detail: "Step-by-step Arabic alphabet & joining fluency.",
          },
          {
            title: "Tajweed & Makharij",
            detail: "Clear pronunciation and rhythmic recitation rules.",
          },
          {
            title: "Guided Memorisation (Hifz)",
            detail: "Short Surahs & daily revision schedules at child's pace.",
          },
          {
            title: "Dedicated 1-to-1 Tutors",
            detail: "Patient male & female mentors with parent updates.",
          },
        ],
        ctaText: "Enquire for V3 Noor",
      },
    },
    demoSection: {
      eyebrow: "Free 1-to-1 Tuition Demo Only",
      title: "Book Your Free 1-to-1 Demo Class",
      subtitle:
        "Complimentary 30-minute demo classes are available exclusively for 1-to-1 Online Tuition (KG–12th). Experience our teaching before you enrol!",
      bullets: [
        "Experienced Teachers & 1-to-1 Mentors",
        "Live Online Classes on Google Meet",
        "Multiple Curricula (CBSE, ICSE, IGCSE, State, KG & Quran)",
      ],
    },
  },
  aboutPage: {
    eyebrow: "Who We Are & What We Stand For",
    headlinePrefix: "About",
    headlineHighlight: "V3 Future Academy",
    subtitle:
      "V3 Future Academy is a student-centered online learning institution founded on the motto VISION, VALUES, VICTORY. Led exclusively by caring qualified mentors and online tutors, we combine individualized 1-on-1 mentorship with structured curriculum design across India, Kuwait, the GCC, and global time zones.",
    pillarsEyebrow: "Our Vision & Guiding Principles",
    pillarsTitle: "Our Vision: Vision, Values, Victory",
    imageUrl: "/images/about-mentorship.jpg",
    imageAlt: "V3 Future Academy mentor guiding a student",
    pillars: [
      {
        key: "vision",
        label: "Principle I · Vision",
        tag: "PRINCIPLE I · VISION",
        title: "Accessible, Personalized Online Education",
        body: "Empowering learners with accessible, personalized online education that sparks independent thinking, conceptual clarity, and readiness for a rapidly evolving world.",
      },
      {
        key: "values",
        label: "Principle II · Values",
        tag: "PRINCIPLE II · VALUES",
        title: "Honesty, Empathy, Patience & Discipline",
        body: "Cultivating honesty, empathy, patience, respect, and disciplined study habits—ensuring academic growth goes hand in hand with noble character.",
      },
      {
        key: "victory",
        label: "Principle III · Victory",
        tag: "PRINCIPLE III · VICTORY",
        title: "Academic Triumph & Holistic Progress",
        body: "Celebrating academic triumph, self-confidence, and holistic progress—helping every student overcome learning hurdles and reach their highest scholastic milestones.",
      },
    ],
    methodologyEyebrow: "The V3 Standard",
    methodologyTitle: "Why Families Choose V3 Future Academy",
    stages: [
      {
        stage: "01 · MAPPING",
        title: "Diagnostic Skill Mapping",
        body: "Initial assessment identifies conceptual gaps to build a customized study roadmap.",
      },
      {
        stage: "02 · MENTORS",
        title: "Dedicated Qualified Mentors",
        body: "Carefully selected qualified educators trained in child psychology and interactive digital tools.",
      },
      {
        stage: "03 · FEEDBACK",
        title: "Regular Parent Feedback",
        body: "Structured progress updates and periodic assessments keep parents informed.",
      },
      {
        stage: "04 · SCHEDULING",
        title: "Flexible Global Scheduling",
        body: "Convenient morning, after-school, and weekend slots tailored to your family's time zone.",
      },
    ],
    ctaTitle: "Schedule a Complimentary 1-to-1 Tuition Demo",
    ctaSubtitle:
      "Experience our personalized one-on-one subject tutoring firsthand and receive a tailored academic roadmap.",
    ctaButtonText: "Book 1-to-1 Tuition Demo",
  },
  coursesPage: {
    eyebrow: "Courses & Academic Levels",
    headlinePrefix: "Structured 1-to-1 Curricula from",
    headlineHighlight: "Grade 1 to Grade 12",
    subtitle:
      "Every course is tailored to your school's exact syllabus across CBSE, ICSE, IGCSE, and State Boards.",
    levels: [
      {
        id: "primary",
        filterKey: "primary",
        gradeRange: "GRADES 1–5",
        shortSubtitle: "Grades 1–5 · Core Numeracy & Literacy",
        icon: "menu_book",
        title: "Primary Foundation",
        description:
          "Warm, interactive mentorship building early numeracy, reading fluency, and homework discipline.",
        subjects: [
          {
            title: "Mathematics & Mental Math",
            detail: "Number sense, fractions, geometry basics, and logical puzzles.",
          },
          {
            title: "English Reading & Grammar",
            detail:
              "Phonics, vocabulary building, comprehension, and creative writing.",
          },
          {
            title: "Environmental Science",
            detail: "Visual experiments, nature studies, and observation skills.",
          },
          {
            title: "Guided Homework & Study Habits",
            detail:
              "Daily school assignment support and structured revision routines.",
          },
        ],
        ctaText: "Book Primary Demo",
      },
      {
        id: "highschool",
        filterKey: "highschool",
        gradeRange: "GRADES 6–10",
        shortSubtitle: "Grades 6–10 · Concept Mastery & Boards",
        icon: "functions",
        title: "High School",
        description:
          "Structured concept clarity, NCERT/ICSE problem drills, and Grade 10 board exam preparation.",
        subjects: [
          {
            title: "Mathematics",
            detail:
              "Algebra, coordinate geometry, trigonometry, and board-level problem sets.",
          },
          {
            title: "Physics, Chemistry & Biology",
            detail:
              "Clear conceptual derivations, numericals, and NCERT / ICSE diagram drills.",
          },
          {
            title: "English & Social Studies",
            detail:
              "Structured long-answer writing, literature, history, and civics.",
          },
          {
            title: "Computer Applications",
            detail:
              "Java, Python fundamentals, logic flow, and school practicals.",
          },
        ],
        ctaText: "Book High School Demo",
      },
      {
        id: "highersecondary",
        filterKey: "highersecondary",
        gradeRange: "GRADES 11–12",
        shortSubtitle: "Grades 11–12 · Science & Commerce Streams",
        icon: "experiment",
        title: "Higher Secondary",
        description:
          "Specialized 1-to-1 subject coaching for Science and Commerce streams with timed mock papers.",
        subjects: [
          {
            title: "Physics & Chemistry",
            detail:
              "Mechanics, electromagnetism, organic mechanisms, and timed mock papers.",
          },
          {
            title: "Core & Applied Mathematics",
            detail:
              "Calculus, vectors, linear algebra, and probability mastery.",
          },
          {
            title: "Accountancy & Economics",
            detail:
              "Balance sheets, macroeconomics, and commerce case-study analysis.",
          },
          {
            title: "Biology & Computer Science",
            detail:
              "NCERT line-by-line mastery, Python, SQL, and practical viva prep.",
          },
        ],
        ctaText: "Book Grade 11–12 Demo",
      },
    ],
    onboardingEyebrow: "How It Works",
    onboardingTitle: "Step-by-Step Student Onboarding Flow",
    onboardingSteps: [
      {
        step: "STEP 01",
        title: "Submit Demo Enquiry",
        body: "Share student grade, syllabus, subject focus, and preferred time slot.",
      },
      {
        step: "STEP 02",
        title: "Free 1-to-1 Trial",
        body: "Attend a 30-minute live diagnostic lesson with a matched subject mentor.",
      },
      {
        step: "STEP 03",
        title: "Custom Study Plan",
        body: "Finalize weekly timings and a chapter-by-chapter roadmap aligned to school.",
      },
      {
        step: "STEP 04",
        title: "Track & Excel",
        body: "Regular assessments and parent progress check-ins keep momentum high.",
      },
    ],
  },
  whyChooseUsPage: {
    eyebrow: "Why Choose V3 Future Academy",
    headlinePrefix: "Exam-Focused Prep, Progress Tracking &",
    headlineHighlight: "Individual Attention",
    subtitle:
      "See how dedicated 1-to-1 mentoring transforms daily study habits, exam readiness, and parent peace of mind.",
    pillars: [
      {
        icon: "target",
        title: "Exam-Focused Preparation",
        body: "Chapter-wise past-paper practice, timed mock tests, and board marking-scheme strategies.",
      },
      {
        icon: "monitoring",
        title: "Transparent Progress Tracking",
        body: "Fortnightly parent reports covering syllabus completion, test scores, and focus areas.",
      },
      {
        icon: "person_check",
        title: "100% Individual Attention",
        body: "Every lesson adapts in real time—slowing down for tricky concepts or accelerating ahead.",
      },
    ],
    reportCard: {
      tag: "SAMPLE PARENT REPORT",
      title: "Bi-Weekly Academic Summary",
      gradeBadge: "Grade 10 CBSE",
      metrics: [
        { label: "Trigonometry & Identities", score: 94 },
        { label: "Quadratic Equations", score: 89 },
      ],
      mentorSummary:
        "Mentor Summary: “Consistent accuracy on proof-based questions. Next week we begin timed 80-mark sample paper practice.”",
    },
    comparisonTitle: "1-to-1 Mentoring vs. Crowded Group Tuition",
    comparisonRows: [
      {
        factor: "Class Size",
        v3Value: "1 Student · 1 Dedicated Mentor",
        batchValue: "20–40 Students per batch",
      },
      {
        factor: "Learning Pace",
        v3Value: "Adapted to your child's rhythm",
        batchValue: "Fixed group speed",
      },
      {
        factor: "Doubt Clearing",
        v3Value: "Instant, hesitation-free questions",
        batchValue: "Limited time after class",
      },
      {
        factor: "Parent Updates",
        v3Value: "Fortnightly progress reports",
        batchValue: "Only during term-end PTMs",
      },
    ],
  },
  contactPage: {
    eyebrow: "Free Demo exclusively for 1-to-1 Online Tuition (KG–12th)",
    title: "Book Your Free 1-to-1 Demo Class",
    subtitle:
      "Complimentary 30-minute demo classes are available for 1-to-1 Online Tuition (KG–12th). For V3 Bloom or V3 Noor admissions, message us directly on WhatsApp.",
    detailsTitle: "Official Contact Details",
    detailsSubtitle: "Direct admissions & support for all programs.",
    formSubmitText: "Submit 1-to-1 Demo Request",
    formSuccessText:
      "Thank you for choosing V3 Future Academy. Our team will contact you shortly to confirm your 1-to-1 demo class.",
    formNoteText:
      "Complimentary 30-min demo is exclusively for 1-to-1 Online Tuition (KG–12th).",
    gradeOptions: [
      "Kindergarten (KG)",
      "Grade 1",
      "Grade 2",
      "Grade 3",
      "Grade 4",
      "Grade 5",
      "Grade 6",
      "Grade 7",
      "Grade 8",
      "Grade 9",
      "Grade 10",
      "Grade 11",
      "Grade 12",
    ],
    curriculumOptions: [
      "CBSE",
      "ICSE",
      "IGCSE / Cambridge",
      "State Board",
      "IB",
      "Other",
    ],
    subjectOptions: [
      "Mathematics",
      "Science",
      "Physics & Chemistry",
      "English",
      "Social Science",
      "Computer Science",
      "Accountancy & Economics",
      "All Subjects",
      "Other",
    ],
    trustBadges: [
      { icon: "school", label: "Experienced Teachers" },
      { icon: "live_tv", label: "Live Online Classes" },
      { icon: "menu_book", label: "Multiple Curricula" },
      { icon: "volunteer_activism", label: "Personal Attention" },
    ],
  },
  tutorPage: {
    eyebrow: "Educator Empowerment & Careers · Join Our Faculty",
    headlinePrefix: "Workshops & Teaching Careers at",
    headlineHighlight: "V3 Future Academy",
    subtitle:
      "Career-readiness workshops open to everyone who wishes to participate, alongside rewarding work-from-home 1-to-1 teaching opportunities for qualified tutors.",
    workshopsEyebrow: "Open Educator Training",
    workshopsTitle: "Workshops for Online Tutors",
    workshopsSubtitle:
      "Open-to-all practical training workshops for aspiring and practicing educators—covering interactive digital tools, AI productivity, ATS-friendly educator CVs, and high-converting demo classes.",
    workshopsImageUrl: "/images/workshops-training.jpg",
    workshopsImageAlt: "V3 Future Academy Workshops & Teacher Training",
    workshopsCards: [
      {
        title: "Interactive Online Teaching Tools",
        body: "Hands-on training in digital whiteboards, screen annotation, visual lesson slides, and interactive quiz platforms.",
      },
      {
        title: "AI Productivity & Demo Mastery",
        body: "Using AI tools responsibly to prepare custom worksheets, structure demo classes, and craft ATS-friendly educator CVs.",
      },
      {
        title: "Digital Classroom Engagement",
        body: "Student-centered communication strategies, pacing techniques for 1-to-1 sessions, and effective parent progress reporting.",
      },
    ],
    communityEyebrow: "Educator Network & Updates",
    communityTitle: "V3 Tutor Connect",
    communityBody:
      "Our dedicated WhatsApp educator community sharing upcoming workshop schedules, online teaching tips, and academic announcements for tutors.",
    communityCtaText: "Join Workshop Updates",
    sidebarTitle: "Why Tutors Love Mentoring Here",
    sidebarBody:
      "Focus on what you do best—teaching—while our academic coordinators handle student matching, scheduling, and parent communication.",
    perks: [
      {
        icon: "video_call",
        title: "Pure 1-to-1 Mentoring",
        detail: "No chaotic 40-student batches—build real academic impact.",
      },
      {
        icon: "schedule",
        title: "Flexible Remote Hours",
        detail: "Teach from home across morning, evening, or weekend slots.",
      },
      {
        icon: "payments",
        title: "Transparent Hourly Pay",
        detail: "Competitive per-hour compensation aligned to your expertise.",
      },
      {
        icon: "public",
        title: "Global Student Base",
        detail: "Mentor motivated learners across India, Kuwait, and the Gulf.",
      },
    ],
    subjectsList: [
      "English",
      "Mathematics",
      "Science",
      "Social Science",
      "Computer Science",
      "Quran / Tajweed",
      "All Subjects",
    ],
    gradeLevelsList: [
      "KG",
      "Grades 1 - 5",
      "Grades 6 - 8",
      "Grades 9 - 10",
      "Grades 11 - 12",
    ],
    formSubmitText: "Submit Tutor Application",
    formSuccessText:
      "Thank you for applying to V3 Future Academy! Our academic team will review your CV and contact shortlisted candidates for a demo class.",
  },
  testimonials: [
    {
      id: "story-1",
      quote:
        "“The 1-to-1 Mathematics and Science sessions transformed my son's confidence in Grade 9. His tutor adapts every lesson to his pace and shares clear monthly progress updates.”",
      author: "Fathima Asharaf",
      role: "Parent of Grade 9 Student • Kuwait",
      pillLabel: "Fathima · Grade 9",
    },
    {
      id: "story-2",
      quote:
        "“V3 Bloom made my 4-year-old daughter fall in love with phonics and numbers! Her teacher is so warm, energetic, and creative—every class feels like joyful discovery.”",
      author: "Reshma Nair",
      role: "Parent of V3 Bloom Learner • India",
      pillLabel: "Reshma · V3 Bloom",
    },
    {
      id: "story-3",
      quote:
        "“Through V3 Noor, both of my children have improved their Tajweed pronunciation tremendously. Having patient, dedicated qualified mentors at flexible evening timings is wonderful.”",
      author: "Mariyam Kareem",
      role: "Parent of V3 Noor Learners • UAE",
      pillLabel: "Mariyam · V3 Noor",
    },
  ],
  updatedAt: new Date().toISOString(),
};
