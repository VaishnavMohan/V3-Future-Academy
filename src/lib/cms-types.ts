export interface SiteSettings {
  brandName: string;
  tagline: string;
  logoUrl: string;
  utilityBannerText: string;
  utilityCtaText: string;
  headerCtaText: string;
  phone: string;
  secondaryPhone?: string;
  whatsappNumber: string;
  whatsappGreetingText?: string;
  email: string;
  operatingHours: string;
  copyrightText: string;
  socialLinks: {
    instagram: string;
    youtube: string;
    linkedin: string;
  };
}

export interface CarouselSlide {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  imageUrl: string;
  imageAlt: string;
  ctaText: string;
  prefillProgram: string;
  prefillSubject: string;
}

export interface EarlyYearsSection {
  eyebrow: string;
  title: string;
  subtitle: string;
  kgCard: {
    badge: string;
    title: string;
    subtitle: string;
    description: string;
    imageUrl: string;
    imageAlt: string;
    sessionFormat: string;
    pillars: Array<{ title: string; detail: string }>;
    ctaText: string;
  };
  noorCard: {
    badge: string;
    title: string;
    subtitle: string;
    description: string;
    imageUrl: string;
    imageAlt: string;
    sessionFormat: string;
    pillars: Array<{ title: string; detail: string }>;
    ctaText: string;
  };
}

export interface AgendaItem {
  time: string;
  shortTitle: string;
  tag: string;
  title: string;
  body: string;
}

export interface HomePageContent {
  hero: {
    badgeText: string;
    headlinePrefix: string;
    headlineHighlight: string;
    headlineSuffix: string;
    subheadline: string;
    primaryCtaText: string;
    secondaryCtaText: string;
    heroImageUrl: string;
    heroImageAlt: string;
    floatingCardTitle: string;
    floatingCardSubtitle: string;
    stats: Array<{ value: string; label: string }>;
  };
  liveClassroom: {
    eyebrow: string;
    title: string;
    subtitle: string;
    badgeText: string;
    agendaItems: AgendaItem[];
    compassEyebrow: string;
    compassTitle: string;
    masteryPercent: number;
    masteryTitle: string;
    masterySubtitle: string;
    postDemoTitle: string;
    postDemoBody: string;
    ctaText: string;
  };
  difference: {
    eyebrow: string;
    title: string;
    subtitle: string;
    tallCardImageUrl: string;
    tallCardImageAlt: string;
    tallCardBadge: string;
    tallCardTitle: string;
    tallCardBody: string;
    tallCardFooter: string;
    tallCardLinkText: string;
    wideCardTag: string;
    wideCardTitle: string;
    wideCardBody: string;
    wideCardFeatures: Array<{ title: string; subtitle: string }>;
    timingCardTitle: string;
    timingCardBody: string;
    timingSlots: string[];
    examCardTitle: string;
    examCardBody: string;
    examCardFooter: string;
  };
  howItWorks: {
    eyebrow: string;
    title: string;
    steps: Array<{ num: string; title: string; body: string }>;
  };
  storiesSection: {
    imageUrl: string;
    imageAlt: string;
  };
  carouselSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    slides: CarouselSlide[];
  };
  earlyYearsSection: EarlyYearsSection;
  demoSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    bullets: string[];
  };
}

export interface AboutPageContent {
  eyebrow: string;
  headlinePrefix: string;
  headlineHighlight: string;
  subtitle: string;
  pillarsEyebrow: string;
  pillarsTitle: string;
  imageUrl: string;
  imageAlt: string;
  pillars: Array<{
    key: string;
    label: string;
    tag: string;
    title: string;
    body: string;
  }>;
  methodologyEyebrow: string;
  methodologyTitle: string;
  stages: Array<{ stage: string; title: string; body: string }>;
  ctaTitle: string;
  ctaSubtitle: string;
  ctaButtonText: string;
}

export interface CourseLevel {
  id: string;
  filterKey: "primary" | "highschool" | "highersecondary" | string;
  gradeRange: string;
  shortSubtitle: string;
  icon: string;
  title: string;
  description: string;
  subjects: Array<{ title: string; detail: string }>;
  ctaText: string;
}

export interface CoursesPageContent {
  eyebrow: string;
  headlinePrefix: string;
  headlineHighlight: string;
  subtitle: string;
  levels: CourseLevel[];
  onboardingEyebrow: string;
  onboardingTitle: string;
  onboardingSteps: Array<{ step: string; title: string; body: string }>;
}

export interface WhyChooseUsPageContent {
  eyebrow: string;
  headlinePrefix: string;
  headlineHighlight: string;
  subtitle: string;
  pillars: Array<{ icon: string; title: string; body: string }>;
  reportCard: {
    tag: string;
    title: string;
    gradeBadge: string;
    metrics: Array<{ label: string; score: number }>;
    mentorSummary: string;
  };
  comparisonTitle: string;
  comparisonRows: Array<{ factor: string; v3Value: string; batchValue: string }>;
}

export interface ContactPageContent {
  eyebrow: string;
  title: string;
  subtitle: string;
  detailsTitle: string;
  detailsSubtitle: string;
  formSubmitText: string;
  formSuccessText: string;
  formNoteText: string;
  gradeOptions: string[];
  curriculumOptions: string[];
  subjectOptions: string[];
  trustBadges: Array<{ icon: string; label: string }>;
}

export interface TutorPageContent {
  eyebrow: string;
  headlinePrefix: string;
  headlineHighlight: string;
  subtitle: string;
  workshopsEyebrow: string;
  workshopsTitle: string;
  workshopsSubtitle: string;
  workshopsImageUrl: string;
  workshopsImageAlt: string;
  workshopsCards: Array<{ title: string; body: string }>;
  communityEyebrow: string;
  communityTitle: string;
  communityBody: string;
  communityCtaText: string;
  sidebarTitle: string;
  sidebarBody: string;
  perks: Array<{ icon: string; title: string; detail: string }>;
  subjectsList: string[];
  gradeLevelsList: string[];
  formSubmitText: string;
  formSuccessText: string;
}

export interface TutorApplication {
  id: string;
  fullName: string;
  whatsappNumber: string;
  email: string;
  currentLocation: string;
  qualification: string;
  subjects: string[];
  otherSubject?: string;
  gradeLevels: string[];
  yearsExperience: string;
  onlineExperience: string;
  availability: string;
  expectedHourlyFee: string;
  resumeUrl: string;
  resumeName: string;
  status: "new" | "shortlisted" | "demo_scheduled" | "hired" | "rejected";
  createdAt: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  pillLabel: string;
}

export interface CMSData {
  siteSettings: SiteSettings;
  homePage: HomePageContent;
  aboutPage: AboutPageContent;
  coursesPage: CoursesPageContent;
  whyChooseUsPage: WhyChooseUsPageContent;
  contactPage: ContactPageContent;
  tutorPage: TutorPageContent;
  testimonials: TestimonialItem[];
  updatedAt: string;
}

export interface DemoEnquiry {
  id: string;
  studentName: string;
  parentName?: string;
  studentAge?: string;
  gradeSyllabus: string;
  curriculum?: string;
  subject: string;
  phone: string;
  preferredTime: string;
  sourcePage: string;
  status: "new" | "contacted" | "scheduled" | "enrolled";
  notes: string;
  createdAt: string;
}
