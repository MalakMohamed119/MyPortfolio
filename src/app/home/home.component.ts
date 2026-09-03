import { Component, AfterViewInit, HostListener, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PROJECTS_BY_LANGUAGE } from '../data/projects.data';
import { LanguageService } from '../language.service';
import type { ProjectCategory, Project } from '../models/project.model';
import { AosService } from '../services/aos.service';

interface SkillGroup {
  title: string;
  description: string;
  skills: string[];
}

export interface WorkExperience {
  role: string;
  company: string;
  type: string;
  date: string;
  place: string;
  description: string;
  focus: string[];
  websiteUrl?: string;
  linkedinUrl?: string;
  instagramUrl?: string;
  hasLinkedinPlaceholder?: boolean;
}

export interface CourseItem {
  title: string;
  issuer: string;
  date: string;
  description: string;
  badge: string;
  skills: string[];
}

type Certificate = {
  title: string;
  imageSrc: string;
  issuer: string;
  year: string;
  description?: string;
  skills?: string[];
};

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class HomeComponent implements AfterViewInit {
  private readonly languageService = inject(LanguageService);
  private readonly aos = inject(AosService);

  readonly filters: Array<ProjectCategory | 'All'> = ['All', 'Angular', 'JavaScript', 'UI'];

  readonly selectedCertificate = signal<Certificate | null>(null);

  readonly activeFilter = signal<ProjectCategory | 'All'>('All');
  readonly language = this.languageService.language;

  readonly contact = {
    name: 'Malak Mohamed Mostafa',
    role: 'Software Engineer & Front-End Developer',
    location: '15 May City, Helwan, Cairo',
    email: 'malk.mohmed211@gmail.com',
    phone: '01148403342 / 01126746232',
    linkedin: 'https://www.linkedin.com/in/malak-mohamed-mostafa-762996275/',
    github: 'https://github.com/MalakMohamed119',
    avatar: 'malak-profile.jpg',
  };

  readonly gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    this.contact.email,
  )}`;

  readonly copy = {
    en: {
      name: 'Malak Mohamed Mostafa',
      heroAvailable: 'Available for Software Engineering & Web Development roles',
      heroEyebrow: 'Software Engineer & CEO at MMM Software Solutions',
      heroTitle: 'I build software systems & web applications that feel fast, sharp, and trusted.',
      heroIntro: 'I am Malak Mohamed Mostafa, Software Engineer at Infinity Tecs Solution and CEO of MMM Software Solutions. I engineer scalable web applications, high-performance software systems, and custom digital products.',
      viewWork: 'Projects',
      downloadCv: 'Download CV',
      socials: 'Social profiles',
      summary: 'Professional summary',
      githubProfile: 'GitHub profile',
      linkedinProfile: 'LinkedIn profile',
      core: 'Core',
      coreValue: 'Software Engineering, TypeScript, Web Systems',
      focus: 'Focus',
      focusValue: 'Scalable Systems & Responsive Web Apps',
      strength: 'Strength',
      strengthValue: 'Software Architecture & API Integration',
      profile: 'Profile summary',
      badgeRole: 'Software Engineer',
      contactRole: 'Software Engineer & CEO at MMM Software Solutions',
      completedProjects: 'completed projects',
      proofCertificates: 'certificates',
      proofGraduate: 'graduated software engineer',
      proofLocation: 'Cairo',
      proofCairo: 'open to software engineering work',
      aboutEyebrow: 'About',
      aboutTitle: 'Software Engineer focused on scalable web systems & modern architecture.',
      aboutP1: 'I care about full-stack product architecture: clean data flows behind the scenes, high-performance APIs, accessibility, responsive behavior under pressure, and micro-interactions.',
      aboutP2: 'My work combines software engineering principles, TypeScript, JavaScript, API integration, and practical design judgment to deliver clean, maintainable, and production-ready systems.',
      strengthsAria: 'Professional strengths',
      productInstinct: 'Product Instinct',
      productInstinctText: 'I shape interfaces around clarity, hierarchy, and useful user flow.',
      frontendSystems: 'Frontend Systems',
      frontendSystemsText: 'I build with reusable components, clean styles, and maintainable structure.',
      visualPolish: 'Visual Polish',
      visualPolishText: 'I refine spacing, motion, responsive states, and the feel of interaction.',
      educationEyebrow: 'Education',
      educationTitle: "Graduated with a Bachelor's degree in Software Engineering.",
      graduatedShort: 'Graduated in June 2026',
      degree: 'Bachelor of Software Engineering',
      faculty: 'Faculty of Computers and Artificial Intelligence, Capital University (formerly Helwan) | Cairo',
      educationText: 'Academic study focused on software engineering fundamentals, problem solving, and building reliable software systems.',
      coursework: 'Relevant coursework',
      academicDetails: 'Academic details',
      gpa: 'GPA',
      overallGrade: 'Overall grade',
      veryGood: 'Very Good with Honors',
      graduated: 'Graduated',
      june2026: 'in June 2026',
      experienceEyebrow: 'Experience',
      experienceTitle: 'Work experience and practical training.',
      work: 'Work',
      presentDate: 'Oct 2024 - Present',
      instructor: 'Programming Instructor',
      instructorPlace: '3C - Creative Children Community | Part-time | Cairo, Egypt',
      instructorText: 'Teach Scratch, Python, HTML, CSS, and App Inventor through interactive lessons, project-based learning, and personalized student support.',
      experienceFocus: 'Experience focus',
      teaching: 'Teaching',
      kidsCoding: 'Kids coding',
      projectLearning: 'Project-based learning',
      course: 'Course',
      meanDate: 'Aug 2025',
      meanTitle: 'MEAN Stack Development',
      meanText: 'Completed a MEAN Stack course focused on Angular, TypeScript, and MongoDB.',
      routeDate: 'Mar 2025 - Sep 2025',
      routeTitle: 'Front-End Development Course',
      routeText: 'Completed structured frontend training covering Angular, JavaScript, TypeScript, SASS, Bootstrap, Tailwind, APIs, Git, hosting, and async workflows.',
      selectedWork: 'Selected Work',
      selectedTitle: 'Selected Frontend Projects',
      allProjects: 'All Projects',
      tools: 'Tools',
      techStack: 'Technology stack',
      liveDemo: 'Live Demo',
      skillsEyebrow: 'Skills',
      skillsTitle: 'Technologies and tools I work with.',
      skillAria: 'Skills for',
      certificatesEyebrow: 'Certificates',
      certificatesTitle: 'Certificates from completed learning programs.',
      certificatesAria: 'Certificates',
      openCertificate: 'Open certificate',
      communityEyebrow: 'Community',
      communityTitle: 'Community activities.',
      community: 'Community',
      icpcText: 'Competitive programming practice using C++.',
      campText: 'Algorithmic challenges using C.',
      mindersText: 'Mentorship workshop in HTML, CSS, and JavaScript.',
      closeCertificate: 'Close certificate',
      certificateDetails: 'Certificate Details',
      skillsTech: 'Skills & Technologies',
    },
    ar: {
      name: 'ملك محمد مصطفى',
      heroAvailable: 'متاحة لفرص عمل في هندسة البرمجيات وتطوير الويب',
      heroEyebrow: 'مهندسة برمجيات والرئيس التنفيذي لـ MMM Software Solutions',
      heroTitle: 'أصمم أنظمة برمجية وتطبيقات ويب متطورة، أنيقة، وسهلة الاستخدام.',
      heroIntro: 'أنا ملك محمد مصطفى، مهندسة برمجيات بشركة Infinity Tecs Solution والرئيس التنفيذي لشركة MMM Software Solutions. أُبني تطبيقات ويب متميزة وأنظمة برمجية متكاملة بكود قابل للتطوير.',
      viewWork: 'المشاريع',
      downloadCv: 'تحميل السيرة الذاتية',
      socials: 'حسابات التواصل',
      summary: 'ملخص مهني',
      githubProfile: 'حساب GitHub',
      linkedinProfile: 'حساب LinkedIn',
      core: 'الأساس',
      coreValue: 'هندسة البرمجيات، TypeScript، أنظمة الويب',
      focus: 'أهتم بـ',
      focusValue: 'أنظمة ويب متكاملة وتطبيقات متجاوبة',
      strength: 'أتميز بـ',
      strengthValue: 'معمارية البرمجيات وربط الـ APIs',
      profile: 'ملخص الملف الشخصي',
      badgeRole: 'مهندسة برمجيات',
      contactRole: 'مهندسة برمجيات | CEO لـ MMM Software Solutions',
      completedProjects: 'مشاريع مكتملة',
      proofCertificates: 'شهادات',
      proofGraduate: 'خريجة هندسة برمجيات',
      proofLocation: 'القاهرة',
      proofCairo: 'متاحة لفرص هندسة البرمجيات',
      aboutEyebrow: 'نبذة',
      aboutTitle: 'مهندسة برمجيات متخصصة في بناء وتطوير أنظمة الويب الحديثة.',
      aboutP1: 'أهتم بمعمارية النظام وتجربة الاستخدام كاملة: تدفق البيانات الخلفي، استجابة الـ APIs، سهولة الوصول، والتفاعل السلس الذي يضمن بناء أنظمة موثوقة.',
      aboutP2: 'يجمع عملي بين مبادئ هندسة البرمجيات، TypeScript، الواجهات المتقدمة، وربط الـ APIs مع حس عملي في تنظيم الكود وتطبيق أفضل المعايير المعمارية.',
      strengthsAria: 'نقاط القوة المهنية',
      productInstinct: 'فهم تجربة المستخدم',
      productInstinctText: 'أرتب الواجهة حول الوضوح، الأولويات، وتجربة استخدام مفهومة.',
      frontendSystems: 'أنظمة الواجهات الأمامية',
      frontendSystemsText: 'أبني بمكونات قابلة لإعادة الاستخدام، تنسيقات منظمة، وهيكل سهل الصيانة.',
      visualPolish: 'اهتمام بالتفاصيل البصرية',
      visualPolishText: 'أهتم بالمسافات، الحركة، توافق الشاشات المختلفة، وإحساس التفاعل.',
      educationEyebrow: 'التعليم',
      educationTitle: 'تخرجت بدرجة بكالوريوس في هندسة البرمجيات.',
      graduatedShort: 'تخرجت في يونيو ٢٠٢٦',
      degree: 'بكالوريوس هندسة البرمجيات',
      faculty: 'كلية الحاسبات والذكاء الاصطناعي، جامعة العاصمة - حلوان سابقًا | القاهرة',
      educationText: 'دراسة أكاديمية ركزت على أساسيات هندسة البرمجيات، حل المشكلات، وبناء أنظمة برمجية موثوقة وقابلة للتطوير.',
      coursework: 'المقررات ذات الصلة',
      academicDetails: 'التفاصيل الأكاديمية',
      gpa: 'المعدل',
      overallGrade: 'التقدير العام',
      veryGood: 'جيد جدًا مع مرتبة الشرف',
      graduated: 'تخرجت',
      june2026: 'في يونيو ٢٠٢٦',
      experienceEyebrow: 'الخبرة',
      experienceTitle: 'خبرة عملية وتدريبات متخصصة.',
      work: 'خبرة',
      presentDate: 'أكتوبر ٢٠٢٤ - حتى الآن',
      instructor: 'مدربة برمجة للأطفال',
      instructorPlace: '3C - Creative Children Community | دوام جزئي | القاهرة، مصر',
      instructorText: 'أدرّس Scratch وPython وHTML وCSS وApp Inventor بأسلوب تفاعلي يعتمد على المشاريع، مع متابعة فردية تساعد الطلاب على الفهم والتطبيق.',
      experienceFocus: 'محاور الخبرة',
      teaching: 'تدريس',
      kidsCoding: 'برمجة للأطفال',
      projectLearning: 'تعلم قائم على المشاريع',
      course: 'تدريب',
      meanDate: 'أغسطس ٢٠٢٥',
      meanTitle: 'تطوير MEAN Stack',
      meanText: 'أكملت تدريب MEAN Stack ركز على بناء تطبيقات باستخدام Angular وTypeScript وMongoDB.',
      routeDate: 'مارس ٢٠٢٥ - سبتمبر ٢٠٢٥',
      routeTitle: 'تدريب تطوير الواجهات الأمامية',
      routeText: 'أكملت تدريبًا منظمًا في تطوير الواجهات الأمامية شمل Angular وJavaScript وTypeScript وSASS وBootstrap وTailwind وربط الـ APIs وGit والاستضافة والتعامل مع العمليات غير المتزامنة.',
      selectedWork: 'نماذج من أعمالي',
      selectedTitle: 'مشاريع واجهات أمامية مميزة',
      allProjects: 'كل المشاريع',
      tools: 'الأدوات',
      techStack: 'التقنيات المستخدمة',
      liveDemo: 'عرض مباشر',
      skillsEyebrow: 'المهارات',
      skillsTitle: 'التقنيات والأدوات التي أستخدمها في بناء الواجهات.',
      skillAria: 'مهارات',
      certificatesEyebrow: 'الشهادات',
      certificatesTitle: 'شهادات من برامج تدريبية وتعليمية مكتملة.',
      certificatesAria: 'الشهادات',
      openCertificate: 'فتح الشهادة',
      communityEyebrow: 'المجتمع',
      communityTitle: 'مشاركات وأنشطة مجتمعية.',
      community: 'مجتمع',
      icpcText: 'ممارسة البرمجة التنافسية وحل المشكلات باستخدام C++.',
      campText: 'تدريب على تحديات الخوارزميات وحل المشكلات باستخدام C.',
      mindersText: 'ورشة إرشادية في HTML وCSS وJavaScript.',
      closeCertificate: 'إغلاق الشهادة',
      certificateDetails: 'تفاصيل الشهادة',
      skillsTech: 'المهارات والتقنيات',
    },
  };

  t() {
    return this.copy[this.language()];
  }

  number(value: string | number): string {
    if (this.language() !== 'ar') {
      return String(value);
    }

    return String(value)
      .replace(/\d/g, (digit) => '٠١٢٣٤٥٦٧٨٩'[Number(digit)])
      .replace(/\./g, '٫');
  }

  paddedNumber(value: number): string {
    if (this.language() === 'ar') {
      return `${this.number(value)}.`;
    }

    return this.number(value.toString().padStart(2, '0'));
  }

  readonly workExperiences = computed<WorkExperience[]>(() => this.language() === 'ar' ? [
    {
      role: 'مهندسة برمجيات (Software Engineer)',
      company: 'Infinity Tecs Solution',
      type: 'دوام كامل | On-site',
      date: 'أغسطس ٢٠٢٦ - حتى الآن',
      place: 'Infinity Tecs Solution | دوام كامل | في مقر الشركة (On-site)',
      description: 'تطوير وبناء تطبيقات أنظمة برمجية متكاملة من مقر الشركة، وتطبيق أفضل معايير هندسة البرمجيات وبناء واجهات متجاوبة وربط الـ APIs بكفاءة عالية.',
      focus: ['هندسة البرمجيات', 'دوام كامل', 'في مقر الشركة', 'ربط الـ APIs'],
      websiteUrl: 'https://infinitytecs.com/',
      linkedinUrl: 'https://www.linkedin.com/company/infinity-tecs/posts/?feedView=all',
    },
    {
      role: 'الرئيس التنفيذي | CEO',
      company: 'MMM Software Solutions',
      type: 'قيادة وتطوير برمجيات',
      date: 'يونيو ٢٠٢٦ - حتى الآن',
      place: 'MMM Software Solutions | شركة حلول برمجية',
      description: 'إدارة وتوجيه MMM Software Solutions، وقيادة تطوير الأنظمة والمشاريع البرمجية، وبناء واجهات ويب مخصصة وتطبيقات متكاملة عالية الكفاءة.',
      focus: ['إدارة تقنية', 'معمارية البرمجيات', 'تطوير الويب'],
      websiteUrl: 'https://mmm-software-solutions.vercel.app',
      instagramUrl: 'https://www.instagram.com/mmm_software_solutions/?hl=en',
      linkedinUrl: 'https://www.linkedin.com/company/mmm-software-solutions',
    },
    {
      role: 'مدربة برمجة للأطفال',
      company: '3C - Creative Children Community',
      type: 'دوام جزئي | Part-time',
      date: 'أكتوبر ٢٠٢٤ - حتى الآن',
      place: '3C - Creative Children Community | القاهرة، مصر',
      description: 'أدرّس Scratch وPython وHTML وCSS وApp Inventor بأسلوب تفاعلي يعتمد على المشاريع، مع متابعة فردية تساعد الطلاب على الفهم والتطبيق.',
      focus: ['تدريس', 'برمجة للأطفال', 'تعلم قائم على المشاريع'],
      linkedinUrl: 'https://www.linkedin.com/company/3c-creative-children-community/posts/?feedView=all',
    },
  ] : [
    {
      role: 'Software Engineer',
      company: 'Infinity Tecs Solution',
      type: 'Full-time | On-site',
      date: 'Aug 2026 - Present',
      place: 'Infinity Tecs Solution | Full-time | On-site',
      description: 'Developing and maintaining scalable software applications on-site, implementing clean component architecture, backend API integration, and user-focused interfaces.',
      focus: ['Software Engineering', 'Full-time', 'On-site', 'API Integration'],
      websiteUrl: 'https://infinitytecs.com/',
      linkedinUrl: 'https://www.linkedin.com/company/infinity-tecs/posts/?feedView=all',
    },
    {
      role: 'CEO & Founder',
      company: 'MMM Software Solutions',
      type: 'Leadership & Engineering',
      date: 'June 2026 - Present',
      place: 'MMM Software Solutions | Software Solutions Agency',
      description: 'Leading MMM Software Solutions as CEO, steering project execution, software architecture, product development, and delivery of custom web platforms.',
      focus: ['Leadership', 'Software Architecture', 'Web Development'],
      websiteUrl: 'https://mmm-software-solutions.vercel.app',
      instagramUrl: 'https://www.instagram.com/mmm_software_solutions/?hl=en',
      linkedinUrl: 'https://www.linkedin.com/company/mmm-software-solutions',
    },
    {
      role: 'Programming Instructor',
      company: '3C - Creative Children Community',
      type: 'Part-time',
      date: 'Oct 2024 - Present',
      place: '3C - Creative Children Community | Cairo, Egypt',
      description: 'Teach Scratch, Python, HTML, CSS, and App Inventor through interactive lessons, project-based learning, and personalized student support.',
      focus: ['Teaching', 'Kids Coding', 'Project-based learning'],
      linkedinUrl: 'https://www.linkedin.com/company/3c-creative-children-community/posts/?feedView=all',
    },
  ]);

  readonly skillGroups = computed<SkillGroup[]>(() => this.language() === 'ar' ? [
    { title: 'هندسة الواجهات', description: 'بناء واجهات قابلة للتوسع بمكونات منظمة وتدفقات واضحة.', skills: ['Angular', 'TypeScript', 'JavaScript ES6+', 'RxJS', 'HTML5', 'SCSS'] },
    { title: 'تصميم واجهات المنتجات', description: 'تحويل هدف المنتج إلى تجربة متجاوبة، سهلة الوصول، ومرتبة بصريًا.', skills: ['Responsive UI', 'Accessibility', 'UI Layout', 'Design Systems', 'Bootstrap 5', 'Tailwind CSS'] },
    { title: 'كتابة كود منظم', description: 'تسليم كود قابل للصيانة مع مهارات قوية في التصحيح، ربط الـ APIs، والنشر.', skills: ['API Integration', 'Async Flows', 'Git & GitHub', 'Clean Components', 'Deployment', 'Chrome DevTools'] },
    { title: 'أساسيات علوم الحاسب', description: 'أساس قوي في هندسة البرمجيات وحل المشكلات بطريقة منظمة.', skills: ['OOP', 'Data Structures', 'Algorithms', 'C++', 'Python', 'Problem Solving'] },
  ] : [
    { title: 'Frontend Engineering', description: 'Building scalable interfaces with component architecture and clean stateful flows.', skills: ['Angular', 'TypeScript', 'JavaScript ES6+', 'RxJS', 'HTML5', 'SCSS'] },
    { title: 'Product UI', description: 'Translating product intent into responsive, accessible, polished experiences.', skills: ['Responsive UI', 'Accessibility', 'UI Layout', 'Design Systems', 'Bootstrap 5', 'Tailwind CSS'] },
    { title: 'Engineering Practices', description: 'Shipping maintainable work with strong debugging, API, and deployment habits.', skills: ['API Integration', 'Async Flows', 'Git & GitHub', 'Clean Components', 'Deployment', 'Chrome DevTools'] },
    { title: 'CS Foundation', description: 'Grounded in software engineering fundamentals and structured problem solving.', skills: ['OOP', 'Data Structures', 'Algorithms', 'C++', 'Python', 'Problem Solving'] },
  ]);

  readonly certificates = computed<Certificate[]>(() => this.language() === 'ar' ? [
    {
      title: 'تدريب MEAN Stack',
      issuer: 'معهد تكنولوجيا المعلومات (ITI)',
      year: 'أغسطس ٢٠٢٥',
      description: 'أكملت تدريب MEAN Stack ركز على بناء تطبيقات باستخدام Angular وTypeScript وMongoDB.',
      imageSrc: 'Screenshot 2026-05-20 185157.png',
      skills: ['Angular', 'TypeScript', 'MongoDB'],
    },
    {
      title: 'شهادة تطوير الواجهات الأمامية',
      issuer: 'Route Academy',
      year: 'مارس ٢٠٢٥ - سبتمبر ٢٠٢٥',
      description: 'أكملت تدريبًا منظمًا في تطوير الواجهات الأمامية شمل Angular وJavaScript وTypeScript وSASS وBootstrap وTailwind وربط الـ APIs وGit والاستضافة والتعامل مع العمليات غير المتزامنة.',
      imageSrc: 'Screenshot 2026-05-20 184836.png',
      skills: [
        'HTML 5', 'CSS3', 'SASS', 'Bootstrap 5', 'Tailwind 4', 'Web Accessibility', 'JavaScript',
        'DOM & BOM', 'Async Programming', 'Regular expressions', 'ECMAScript 6+',
        'TypeScript', 'JQuery', 'SASS', 'Hosting and Domain', 'Git', 'Angular',
      ],
    },
    {
      title: 'تطوير الواجهات الأمامية',
      issuer: 'Minders',
      year: 'سبتمبر ٢٠٢٣',
      description: 'ورشة تدريبية وتطبيقية على أساسيات تطوير صفحات وتطبيقات الويب.',
      imageSrc: 'Screenshot 2026-05-20 185110.jpg',
      skills: ['HTML5', 'CSS', 'JavaScript'],
    },
  ] : [
    {
      title: 'MEAN Stack Development',
      issuer: 'Information Technology Institute (ITI)',
      year: 'Aug 2025',
      imageSrc: 'Screenshot 2026-05-20 185157.png',
      skills: ['Angular', 'TypeScript', 'MongoDB'],
    },
    {
      title: 'Front-End Development Certificate',
      issuer: 'Route',
      year: 'Sep 2025',
      imageSrc: 'Screenshot 2026-05-20 184836.png',
      skills: [
        'HTML 5', 'CSS3', 'SASS', 'Bootstrap 5', 'Tailwind 4', 'Web Accessibility', 'JavaScript',
        'DOM & BOM', 'Async Programming', 'Regular expressions', 'ECMAScript 6+',
        'TypeScript', 'JQuery', 'SASS', 'Hosting and Domain', 'Git', 'Angular',
      ],
    },
    {
      title: 'Front-End Web Development',
      issuer: 'Minders',
      year: 'Sep 2023',
      imageSrc: 'Screenshot 2026-05-20 185110.jpg',
      skills: ['HTML5', 'CSS', 'JavaScript'],
    },
  ]);

  readonly courses = computed<CourseItem[]>(() => this.language() === 'ar' ? [
    {
      title: 'تطوير MEAN Stack',
      issuer: 'معهد تكنولوجيا المعلومات (ITI)',
      date: 'أغسطس ٢٠٢٥',
      description: 'أكملت تدريب MEAN Stack ركز على بناء تطبيقات باستخدام Angular وTypeScript وMongoDB.',
      badge: 'تدريب',
      skills: ['Angular', 'TypeScript', 'MongoDB'],
    },
    {
      title: 'تدريب تطوير الواجهات الأمامية',
      issuer: 'Route Academy',
      date: 'مارس ٢٠٢٥ - سبتمبر ٢٠٢٥',
      description: 'أكملت تدريبًا منظمًا في تطوير الواجهات الأمامية شمل Angular وJavaScript وTypeScript وSASS وBootstrap وTailwind وربط الـ APIs وGit والاستضافة والتعامل مع العمليات غير المتزامنة.',
      badge: 'تدريب',
      skills: ['Angular', 'JavaScript', 'TypeScript', 'SASS', 'Bootstrap', 'Tailwind', 'APIs', 'Git'],
    },
  ] : [
    {
      title: 'MEAN Stack Development',
      issuer: 'Information Technology Institute (ITI)',
      date: 'Aug 2025',
      description: 'Completed a MEAN Stack course focused on Angular, TypeScript, and MongoDB.',
      badge: 'Course',
      skills: ['Angular', 'TypeScript', 'MongoDB'],
    },
    {
      title: 'Front-End Development Course',
      issuer: 'Route Academy',
      date: 'Mar 2025 - Sep 2025',
      description: 'Completed structured frontend training covering Angular, JavaScript, TypeScript, SASS, Bootstrap, Tailwind, APIs, Git, hosting, and async workflows.',
      badge: 'Course',
      skills: ['Angular', 'JavaScript', 'TypeScript', 'SASS', 'Bootstrap', 'Tailwind', 'APIs', 'Git'],
    },
  ]);

  readonly projects = computed<Project[]>(() => PROJECTS_BY_LANGUAGE[this.language()]);

  readonly filteredProjects = computed(() => {
    const filter = this.activeFilter();
    return filter === 'All'
      ? this.projects()
      : this.projects().filter((project) => project.category === filter);
  });

  readonly previewProjects = computed(() => {
    return this.filteredProjects().slice(0, 4);
  });

  setFilter(filter: ProjectCategory | 'All'): void {
    this.activeFilter.set(filter);
  }

  openCertificate(cert: Certificate): void {
    this.selectedCertificate.set(cert);
  }

  closeCertificateModal(): void {
    this.selectedCertificate.set(null);
  }

  ngAfterViewInit(): void {
    this.aos.init();
  }

  @HostListener('window:keydown', ['$event'])
  handleKeydown(event: KeyboardEvent): void {
    if (event.key === 'Escape') {
      this.closeCertificateModal();
    }
  }
}
