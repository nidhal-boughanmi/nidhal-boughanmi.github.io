(() => {
  "use strict";

  const DEFAULT_LANG = "en";
  const SUPPORTED_LANGS = new Set(["en", "fr", "ar"]);

  const TRANSLATIONS = {
    en: {
      meta_title: "Nidhal Boughanmi — Backend-Focused Full-Stack Engineer",
      meta_description: "Backend-focused full-stack engineer in Tunis. I build event-driven microservices with Spring Boot, Kafka, and Kubernetes, plus React interfaces.",
      lang_names: { en: "English", fr: "Français", ar: "العربية" },
      lang_changed: "Language changed to",
      skip_link: "Skip to content",
      nav_about: "About",
      nav_experience: "Experience",
      nav_projects: "Projects",
      nav_skills: "Skills",
      nav_education: "Education",
      nav_contact: "Contact",
      language_group: "Language",
      menu_open: "Open menu",
      menu_close: "Close menu",
      hero_status: "Available for new opportunities",
      hero_role: "Backend-focused full-stack engineer",
      hero_description: "I design and build event-driven backend systems that simplify complex operations — from event contracts and service boundaries to deployment, monitoring, and the interfaces people use.",
      hero_cta_primary: "Let's talk",
      hero_cta_secondary: "View selected work",
      hero_location: "Tunis, Tunisia",
      hero_remote: "Remote / hybrid",
      hero_focus_label: "Current focus",
      hero_portrait: "Portrait of Nidhal Boughanmi",
      scroll_cue: "Scroll",
      aria_email: "Email",
      aria_linkedin: "LinkedIn profile",
      aria_github: "GitHub profile",
      aria_phone: "Call",
      about_tag: "Who I am",
      about_title: "About me",
      about_summary: "I'm a backend-focused full-stack engineer with 1+ year of professional experience. I've worked with event-driven microservices built with Java, Spring Boot, and Apache Kafka, and delivered a computer-vision module that cut manual processing by 40%. On the front end, I build with React, care about clean testable design, and take work from CI/CD to production.",
      about_lead: "I turn messy workflows into services that stay reliable after launch.",
      focus_1_title: "Event-driven design",
      focus_1_text: "Kafka-first flows, clear contracts, and resilient retries that keep systems moving when parts fail.",
      focus_2_title: "Secure, testable APIs",
      focus_2_text: "RBAC, JWT/OAuth2, TDD, and CI gates that catch problems before users do.",
      focus_3_title: "Deploy with confidence",
      focus_3_text: "Docker, Kubernetes, GitHub Actions, Prometheus, and Grafana for safe delivery and clear observability.",
      glance_title: "At a glance",
      stat_years: "1+",
      stat_years_label: "Years of professional experience",
      stat_projects: "4",
      stat_projects_label: "Selected projects",
      stat_impact: "40%",
      stat_impact_label: "Less manual processing",
      stat_languages: "3",
      stat_languages_label: "Spoken languages",
      fact_availability: "Open to remote / hybrid work",
      about_cta: "Start a conversation",
      exp_tag: "Career path",
      exp_title: "Professional experience",
      exp_note: "Internships and graduate project work across logistics, employability, HR, and network operations.",
      exp1_role: "Software Engineer Intern – PFE",
      exp1_type: "Graduate project",
      exp1_b1: "Architected an audit-ready MERN logistics platform with Jenkins/Docker CI/CD and SonarQube quality gates.",
      exp1_b2: "Engineered a computer vision module for claim-photo classification: –40% manual processing, –2 days resolution.",
      exp1_b3: "Built CI/CD pipelines with Jenkins and GitHub Actions.",
      exp1_b4: "Deployed on Kubernetes (Minikube) with Prometheus/Grafana observability.",
      exp1_b5: "Integrated Apache Kafka for event-driven communication.",
      exp2_role: "Software Engineer Intern",
      exp2_b1: "Developed a secure employability platform with Spring Boot and React, including RBAC and JWT for data segregation.",
      exp2_b2: "Applied TDD and clean code principles throughout development.",
      exp3_role: "Software Engineer Intern",
      exp3_b1: "Automated HR workflows with Spring and Angular, improving operational efficiency.",
      exp4_role: "Network Supervision Intern",
      exp4_b1: "Developed a real-time Linux network supervision tool to monitor system performance.",
      exp_internship: "Internship",
      proj_tag: "Selected work",
      proj_title: "Projects",
      proj_note: "A mix of freelance products, academic systems, and tooling that reflects how I work across the stack.",
      proj_freelance: "Freelance",
      proj_academic: "Academic",
      proj1_title: "Medical Appointment Booking System",
      proj1_desc: "A full-stack MERN booking app with an intelligent conflict-detection algorithm that prevents scheduling overlaps.",
      proj2_title: "DevSkillTracker",
      proj2_desc: "An analytics dashboard that surfaces developer skill gaps and tracks proficiency growth over time.",
      proj3_title: "Play Stream",
      proj3_desc: "A distributed streaming platform built with microservices, Keycloak, OAuth2, and Docker.",
      proj4_title: "DevOps Pipeline",
      proj4_desc: "An end-to-end CI/CD pipeline with SonarQube quality gates, Prometheus metrics, and Grafana dashboards.",
      skills_tag: "Tech stack",
      skills_title: "Skills & technologies",
      skills_note: "Tools and practices I use to move from idea to a monitored, maintainable delivery pipeline.",
      skills_backend: "Backend & architecture",
      skills_event: "Event-driven & AI",
      skills_devops: "DevOps & infrastructure",
      skills_frontend: "Frontend",
      skills_security: "Security & quality",
      skills_db: "Databases",
      skills_obs: "Observability",
      skills_practices: "Methodologies",
      edu_tag: "Academic background",
      edu_title: "Education",
      edu_note: "A foundation in computer science, networks, and software engineering, built through study and applied projects.",
      edu1_degree: "Engineering Degree in Computer Science",
      edu1_school: "ESPRIT — Private Higher School of Engineering and Technology",
      edu2_degree: "Software Development Certificate",
      edu2_school: "elife Center",
      edu3_degree: "Applied Licence – Networks & Services",
      edu3_school: "ISET Béja — Higher Institute of Technological Studies",
      lang_tag: "Languages",
      lang_title: "Spoken languages",
      lang_note: "Working across Arabic, French, and English for teams, documentation, and client conversations.",
      lang_ar: "Arabic",
      lang_fr: "French",
      lang_en: "English",
      lang_native: "Native",
      lang_fluent: "Fluent",
      lang_professional: "Professional",
      interests_tag: "Beyond code",
      interest_note: "Building, teaching, and learning outside of work.",
      int1: "AI content creation (YouTube)",
      int2: "Football",
      contact_tag: "Let's connect",
      contact_title: "Let's build something",
      contact_title_accent: "reliable",
      contact_subtitle: "Open to new opportunities, collaborations, or just a technical chat.",
      contact_email: "Email me",
      contact_phone: "Call +216 26 593 757",
      contact_note: "Tunis, Tunisia · GMT+1",
      contact_note_2: "Open to remote and collaboration.",
      footer_rights: "All rights reserved.",
      back_to_top: "Back to top"
    },
    fr: {
      meta_title: "Nidhal Boughanmi — Ingénieur full-stack orienté backend",
      meta_description: "Ingénieur full-stack orienté backend à Tunis. Je construis des microservices événementiels avec Spring Boot, Kafka et Kubernetes, ainsi que des interfaces React.",
      lang_names: { en: "English", fr: "Français", ar: "العربية" },
      lang_changed: "Langue modifiée en",
      skip_link: "Ignorer le contenu",
      nav_about: "À propos",
      nav_experience: "Expérience",
      nav_projects: "Projets",
      nav_skills: "Compétences",
      nav_education: "Formation",
      nav_contact: "Contact",
      language_group: "Langue",
      menu_open: "Ouvrir le menu",
      menu_close: "Fermer le menu",
      hero_status: "Disponible pour de nouvelles opportunités",
      hero_role: "Ingénieur full-stack orienté backend",
      hero_description: "Je conçois et je construis des systèmes backend événementiels qui simplifient les opérations complexes : des contrats d'événements et des frontières de services jusqu'au déploiement, à la surveillance et aux interfaces utilisées.",
      hero_cta_primary: "Discutons",
      hero_cta_secondary: "Voir mes projets",
      hero_location: "Tunis, Tunisie",
      hero_remote: "À distance / hybride",
      hero_focus_label: "Focus actuel",
      hero_portrait: "Portrait de Nidhal Boughanmi",
      scroll_cue: "Faites défiler",
      aria_email: "E-mail",
      aria_linkedin: "Profil LinkedIn",
      aria_github: "Profil GitHub",
      aria_phone: "Appeler",
      about_tag: "Qui je suis",
      about_title: "À propos",
      about_summary: "Ingénieur full-stack orienté backend avec plus d'un an d'expérience professionnelle. J'ai travaillé avec des microservices événementiels basés sur Java, Spring Boot et Apache Kafka, et livré un module de vision par ordinateur qui a réduit le traitement manuel de 40 %. Front-end avec React, souci de conception testable et propre, et travail du CI/CD à la production.",
      about_lead: "Je transforme les workflows complexes en services fiables après le lancement.",
      focus_1_title: "Conception événementielle",
      focus_1_text: "Flux pilotés par Kafka, contrats clairs et réessais résilients pour maintenir les systèmes en marche quand une partie tombe.",
      focus_2_title: "APIs sécurisées et testables",
      focus_2_text: "RBAC, JWT/OAuth2, TDD et gates de CI qui détectent les problèmes avant les utilisateurs.",
      focus_3_title: "Déploiement en confiance",
      focus_3_text: "Docker, Kubernetes, GitHub Actions, Prometheus et Grafana pour une livraison sûre et une observabilité claire.",
      glance_title: "En un coup d'œil",
      stat_years: "1+",
      stat_years_label: "Années d'expérience professionnelle",
      stat_projects: "4",
      stat_projects_label: "Projets sélectionnés",
      stat_impact: "40 %",
      stat_impact_label: "Moins de traitement manuel",
      stat_languages: "3",
      stat_languages_label: "Langues parlées",
      fact_availability: "Ouvert au travail à distance / hybride",
      about_cta: "Discutons",
      exp_tag: "Parcours",
      exp_title: "Expérience professionnelle",
      exp_note: "Stages et projets de fin d'études dans la logistique, l'employabilité, les RH et les réseaux.",
      exp1_role: "Stagiaire ingénieur – PFE",
      exp1_type: "Projet de fin d'études",
      exp1_b1: "Architecte une plateforme logistique MERN auditable avec une CI/CD Jenkins/Docker et des gates de qualité SonarQube.",
      exp1_b2: "Développé un module de vision par ordinateur pour la classification de photos de réclamations : –40 % de traitement manuel, –2 jours de résolution.",
      exp1_b3: "Mis en place de pipelines CI/CD avec Jenkins et GitHub Actions.",
      exp1_b4: "Déploiement sur Kubernetes (Minikube) avec une observabilité Prometheus/Grafana.",
      exp1_b5: "Intégration d'Apache Kafka pour la communication événementielle.",
      exp2_role: "Stagiaire ingénieur",
      exp2_b1: "Développé une plateforme d'employabilité sécurisée avec Spring Boot et React, incluant RBAC et JWT pour la ségrégation des données.",
      exp2_b2: "Appliqué les pratiques TDD et les principes de code propre tout au long du développement.",
      exp3_role: "Stagiaire ingénieur",
      exp3_b1: "Automatisé des workflows RH avec Spring et Angular, en améliorant l'efficacité opérationnelle.",
      exp4_role: "Stagiaire en supervision réseau",
      exp4_b1: "Développé un outil de supervision réseau temps réel sous Linux pour surveiller les performances du système.",
      exp_internship: "Stage",
      proj_tag: "Projets sélectionnés",
      proj_title: "Projets",
      proj_note: "Un mélange de produits freelance, de systèmes académiques et d'outils qui reflète ma façon de travailler à travers la pile.",
      proj_freelance: "Freelance",
      proj_academic: "Académique",
      proj1_title: "Système de réservation de rendez-vous médicaux",
      proj1_desc: "Une application de réservation full-stack MERN avec un algorithme intelligent de détection de conflits qui évite les chevauchements de planification.",
      proj2_title: "DevSkillTracker",
      proj2_desc: "Un tableau de bord analytique qui met en évidence les lacunes de compétences des développeurs et suit la progression de leur maîtrise.",
      proj3_title: "Play Stream",
      proj3_desc: "Une plateforme de streaming distribuée basée sur des microservices, Keycloak, OAuth2 et Docker.",
      proj4_title: "Pipeline DevOps",
      proj4_desc: "Un pipeline CI/CD de bout en bout avec des gates de qualité SonarQube, des métriques Prometheus et des tableaux de bord Grafana.",
      skills_tag: "Stack technique",
      skills_title: "Compétences & technologies",
      skills_note: "Outils et pratiques pour passer de l'idée à un pipeline de livraison surveillé et maintenable.",
      skills_backend: "Backend & architecture",
      skills_event: "Event-driven & IA",
      skills_devops: "DevOps & infrastructure",
      skills_frontend: "Frontend",
      skills_security: "Sécurité & qualité",
      skills_db: "Bases de données",
      skills_obs: "Observabilité",
      skills_practices: "Méthodologies",
      edu_tag: "Formation",
      edu_title: "Éducation",
      edu_note: "Une fondation en informatique, réseaux et génie logicielle, acquise par l'étude et des projets appliqués.",
      edu1_degree: "Diplôme d'ingénieur en informatique",
      edu1_school: "ESPRIT — École privée d'ingénierie et de technologie",
      edu2_degree: "Certificat en développement logiciel",
      edu2_school: "elife Center",
      edu3_degree: "Licence appliquée – Réseaux & services",
      edu3_school: "ISET Béja — Institut supérieur d'études technologiques",
      lang_tag: "Langues",
      lang_title: "Langues parlées",
      lang_note: "Travail en arabe, français et anglais pour les équipes, la documentation et les échanges clients.",
      lang_ar: "Arabe",
      lang_fr: "Français",
      lang_en: "Anglais",
      lang_native: "Natif",
      lang_fluent: "Courant",
      lang_professional: "Professionnel",
      interests_tag: "Hors code",
      interest_note: "Construire, enseigner et apprendre en dehors du travail.",
      int1: "Création de contenu IA (YouTube)",
      int2: "Football",
      contact_tag: "Entretenons le contact",
      contact_title: "Construisons",
      contact_title_accent: "fiable",
      contact_subtitle: "Ouvert aux nouvelles opportunités, collaborations ou simple échange technique.",
      contact_email: "Écrivez-moi",
      contact_phone: "Appelez le +216 26 593 757",
      contact_note: "Tunis, Tunisie · GMT+1",
      contact_note_2: "Ouvert au travail à distance et à la collaboration.",
      footer_rights: "Tous droits réservés.",
      back_to_top: "Retour en haut"
    },
    ar: {
      meta_title: "Nidhal Boughanmi — مهندس full-stack مع تركيز على الواجهة الخلفية",
      meta_description: "مهندس full-stack منظم نحو الواجهة الخلفية في تونس. أبني خدمات دقيقة موزعة باستخدام Spring Boot وKafka وKubernetes، وواجهات React.",
      lang_names: { en: "English", fr: "Français", ar: "العربية" },
      lang_changed: "تم تغيير اللغة إلى",
      skip_link: "تخطّ إلى المحتوى",
      nav_about: "نبذة عني",
      nav_experience: "الخبرة",
      nav_projects: "المشاريع",
      nav_skills: "المهارات",
      nav_education: "التعليم",
      nav_contact: "التواصل",
      language_group: "اللغة",
      menu_open: "فتح القائمة",
      menu_close: "إغلاق القائمة",
      hero_status: "متاح لفرص جديدة",
      hero_role: "مهندس full-stack مع تركيز على الواجهة الخلفية",
      hero_description: "أصمم وأبني أنظمة خلفيات قائمة على الأحداث تبسط العمليات المعقدة — من عقود الأحداث وحدود الخدمات إلى النشر والمراقبة والواجهات.",
      hero_cta_primary: "تحدّث معي",
      hero_cta_secondary: "عرض أعمالي المختارة",
      hero_location: "تونس، تونس",
      hero_remote: "عن بُعد / هجين",
      hero_focus_label: "التركيز الحالي",
      hero_portrait: "صورة لـ Nidhal Boughanmi",
      scroll_cue: "مرّر",
      aria_email: "البريد الإلكتروني",
      aria_linkedin: "ملف LinkedIn",
      aria_github: "ملف GitHub",
      aria_phone: "اتصال",
      about_tag: "من أنا",
      about_title: "نبذة عني",
      about_summary: "أنا مهندس full-stack منظم نحو الواجهة الخلفية مع عام وأكثر من سنة من الخبرة المهنية. عملت على خدمات دقيقة موزعة تعتمد على Java وSpring Boot وApache Kafka، وسلّمت وحدة رؤية حاسوبية خفضت المعالجة اليدوية بنسبة 40%. في الواجهة الأمامية أبني بـ React، وأهتم بتصميم نظيف وقابل للاختبار، وأنجز العمل من CI/CD حتى الإنتاج.",
      about_lead: "حوّل سير العمل المعقد إلى خدمات تبقى موثوقة بعد الإطلاق.",
      focus_1_title: "التصميم القائم على الأحداث",
      focus_1_text: "تدفقات قائمة على Kafka واتفاقيات واضحة وإعادة محاولات متسامحة مع الأعطال.",
      focus_2_title: "واجهات برمجية آمنة وقابلة للاختبار",
      focus_2_text: "RBAC وJWT/OAuth2 وTDD وأبواب CI تكتشف المشكلات قبل المستخدمين.",
      focus_3_title: "نشر بثقة",
      focus_3_text: "Docker وKubernetes وGitHub Actions وPrometheus وGrafana لتسليم آمن ومراقبة واضحة.",
      glance_title: "نظرة سريعة",
      stat_years: "1+",
      stat_years_label: "سنوات من الخبرة المهنية",
      stat_projects: "4",
      stat_projects_label: "مشاريع مختارة",
      stat_impact: "40%",
      stat_impact_label: "أقل معالجة يدوية",
      stat_languages: "3",
      stat_languages_label: "لغات متحدثة",
      fact_availability: "متاح للعمل عن بُعد أو هجينًا",
      about_cta: "لنبدأ حوارًا",
      exp_tag: "المسار المهني",
      exp_title: "الخبرة المهنية",
      exp_note: "تدريب ومشاريع تخرج في اللوجستيك وتوظيف الموارد البشرية وعمليات الشبكات.",
      exp1_role: "متدرب مهندس برمجيات – PFE",
      exp1_type: "مشروع التخرج",
      exp1_b1: "تصميم منصة لوجستية MERN جاهزة للتدقيق مع خطوط CI/CD باستخدام Jenkins/Docker وأبواب جودة SonarQube.",
      exp1_b2: "وحدة رؤية حاسوبية لتصنيف صور المطالبات: خفضت المعالجة اليدوية 40% وزمن الحل يومين.",
      exp1_b3: "بناء خطوط CI/CD باستخدام Jenkins وGitHub Actions.",
      exp1_b4: "نشر على Kubernetes (Minikube) مع مراقبة Prometheus/Grafana.",
      exp1_b5: "تكامل Apache Kafka للتواصل القائم على الأحداث.",
      exp2_role: "متدرب مهندس برمجيات",
      exp2_b1: "طورت منصة توظيف آمنة باستخدام Spring Boot وReact، مع RBAC وJWT لعزل البيانات.",
      exp2_b2: "طوّرت ممارسات TDD ومبادئ الكود النظيف طوال التطوير.",
      exp3_role: "متدرب مهندس برمجيات",
      exp3_b1: "أتمتة سير عمل الموارد البشرية باستخدام Spring وAngular، مما حسّن الكفاءة التشغيلية.",
      exp4_role: "متدرب مراقبة الشبكات",
      exp4_b1: "طورت أداة مراقبة شبكة مباشرة على Linux لرصد أداء النظام.",
      exp_internship: "تدريب",
      proj_tag: "أعمال مختارة",
      proj_title: "المشاريع",
      proj_note: "مزيج من منتجات مستقلة وأنظمة أكاديمية وأدوات يعكس طريقة عملي عبر الطبقات.",
      proj_freelance: "مستقل",
      proj_academic: "أكاديمي",
      proj1_title: "نظام حجز المواعيد الطبية",
      proj1_desc: "تطبيق حجز MERN كامل مع خوارزمية ذكية لكشف التعارض تمنع تداخل المواعيد.",
      proj2_title: "DevSkillTracker",
      proj2_desc: "لوحة تحليلات تكشف فجوات مهارات المطورين وتتقدم إتقانهم بمرور الوقت.",
      proj3_title: "Play Stream",
      proj3_desc: "منصة بث موزّعة تعتمد على الخدمات المصغّرة وKeycloak وOAuth2 وDocker.",
      proj4_title: "خط أنابيب DevOps",
      proj4_desc: "خط CI/CD شامل مع أبواب جودة SonarQube ومقاييس Prometheus ولوحات Grafana.",
      skills_tag: "المجموعة التقنية",
      skills_title: "المهارات والتقنيات",
      skills_note: "أدوات وممارسات للانتقال من الفكرة إلى خط نشر مراقب وقابل للصيانة.",
      skills_backend: "الواجهة الخلفية والهيكلة",
      skills_event: "الأنظمة القائمة على الأحداث والذكاء الاصطناعي",
      skills_devops: "DevOps والبنية التحتية",
      skills_frontend: "الواجهة الأمامية",
      skills_security: "الأمان والجودة",
      skills_db: "قواعد البيانات",
      skills_obs: "المراقبة",
      skills_practices: "الممارسات",
      edu_tag: "الخلفية الأكاديمية",
      edu_title: "التعليم",
      edu_note: "أساس في علوم الحاسوب والشبكات وهندسة البرمجيات، بُني من الدراسة والمشاريع التطبيقية.",
      edu1_degree: "درجة هندسة في علوم الحاسوب",
      edu1_school: "ESPRIT — المدرسة الخاصة للهندسة والتقنية",
      edu2_degree: "شهادة في تطوير البرمجيات",
      edu2_school: "elife Center",
      edu3_degree: "إجازة تطبيقية – الشبكات والخدمات",
      edu3_school: "ISET بيا — المدرسة العليا للدراسات التقنية",
      lang_tag: "اللغات",
      lang_title: "اللغات المتحدثة",
      lang_note: "العمل بالعربية والفرنسية والإنجليزية مع الفرق والوثائق ومحادثات العملاء.",
      lang_ar: "العربية",
      lang_fr: "الفرنسية",
      lang_en: "الإنجليزية",
      lang_native: "اللغة الأم",
      lang_fluent: "طلاقة",
      lang_professional: "احترافي",
      interests_tag: "خارج الكود",
      interest_note: "بناء وتعليم وتعلّم خارج العمل.",
      int1: "إنشاء محتوى بالذكاء الاصطناعي (YouTube)",
      int2: "كرة القدم",
      contact_tag: "لنتواصل",
      contact_title: "ليبني",
      contact_title_accent: "موثوقًا",
      contact_subtitle: "مفتح للفرص الجديدة والتعاون أو مجرد نقاش تقني.",
      contact_email: "راسلني",
      contact_phone: "اتصل على +216 26 593 757",
      contact_note: "تونس، تونس · GMT+1",
      contact_note_2: "مفتاح للعمل عن بُعد والتعاون.",
      footer_rights: "جميع الحقوق محفوظة.",
      back_to_top: "العودة إلى الأعلى"
    }
  };

  const html = document.documentElement;
  const currentDict = { value: TRANSLATIONS[DEFAULT_LANG] };
  let menuOpen = false;

  const langButtons = Array.from(document.querySelectorAll("[data-lang]"));
  const textElements = Array.from(document.querySelectorAll("[data-i18n]"));
  const ariaElements = Array.from(document.querySelectorAll("[data-i18n-aria]"));
  const altElements = Array.from(document.querySelectorAll("[data-i18n-alt]"));
  const descriptionMeta = document.querySelector('meta[name="description"]');
  const liveRegion = document.getElementById("live-region");
  const yearElement = document.getElementById("year");
  const menuToggle = document.querySelector(".menu-toggle");
  const nav = document.getElementById("primary-nav");
  const header = document.getElementById("site-header");
  const pageContent = [document.querySelector("main"), document.querySelector(".site-footer")].filter(Boolean);
  const toTop = document.getElementById("to-top");
  const progress = document.getElementById("scroll-progress");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  function getLangFromUrl() {
    const params = new URLSearchParams(window.location.search);
    const lang = params.get("lang");
    return SUPPORTED_LANGS.has(lang) ? lang : null;
  }

  function getStoredLang() {
    try {
      const lang = localStorage.getItem("portfolio_lang");
      return SUPPORTED_LANGS.has(lang) ? lang : null;
    } catch (error) {
      return null;
    }
  }

  function getInitialLang() {
    return getLangFromUrl() || getStoredLang() || DEFAULT_LANG;
  }

  function updateUrl(lang) {
    if (!window.location.protocol.startsWith("http")) return;
    try {
      const url = new URL(window.location.href);
      if (url.searchParams.get("lang") === lang) return;
      url.searchParams.set("lang", lang);
      history.replaceState(null, "", url);
    } catch (error) {}
  }

  function setMenu(open, options = {}) {
    if (open === menuOpen) return;
    menuOpen = open;
    if (nav) nav.classList.toggle("is-open", open);
    if (menuToggle) {
      menuToggle.setAttribute("aria-expanded", String(open));
      menuToggle.setAttribute("aria-label", open ? currentDict.value.menu_close : currentDict.value.menu_open);
    }
    if (document.body) document.body.classList.toggle("menu-open", open);
    if (pageContent) pageContent.forEach((section) => { section.inert = open; });
    if (open && options.focusFirst) {
      const firstLink = nav ? nav.querySelector("a") : null;
      if (firstLink) firstLink.focus({ preventScroll: true });
    }
    if (!open && options.returnFocus && menuToggle) menuToggle.focus();
  }

  function applyLanguage(lang, announce = false, persist = true) {
    const dict = TRANSLATIONS[lang] || TRANSLATIONS[DEFAULT_LANG];
    currentDict.value = dict;
    const isRTL = lang === "ar";
    html.setAttribute("lang", lang);
    html.setAttribute("dir", isRTL ? "rtl" : "ltr");

    textElements.forEach((element) => {
      const key = element.getAttribute("data-i18n");
      if (dict[key] !== undefined) element.textContent = dict[key];
    });

    ariaElements.forEach((element) => {
      const key = element.getAttribute("data-i18n-aria");
      if (dict[key] !== undefined) element.setAttribute("aria-label", dict[key]);
    });

    altElements.forEach((element) => {
      const key = element.getAttribute("data-i18n-alt");
      if (dict[key] !== undefined) element.setAttribute("alt", dict[key]);
    });

    langButtons.forEach((button) => {
      const isActive = button.getAttribute("data-lang") === lang;
      button.classList.toggle("is-active", isActive);
      button.setAttribute("aria-pressed", String(isActive));
    });

    document.title = dict.meta_title;

    if (descriptionMeta) descriptionMeta.setAttribute("content", dict.meta_description);

    document.querySelectorAll('meta[property="og:title"]').forEach((meta) => meta.setAttribute("content", dict.meta_title));
    document.querySelectorAll('meta[property="og:description"]').forEach((meta) => meta.setAttribute("content", dict.meta_description));
    document.querySelectorAll('meta[name="twitter:title"]').forEach((meta) => meta.setAttribute("content", dict.meta_title));
    document.querySelectorAll('meta[name="twitter:description"]').forEach((meta) => meta.setAttribute("content", dict.meta_description));

    if (menuToggle) {
      menuToggle.setAttribute("aria-label", menuOpen ? dict.menu_close : dict.menu_open);
    }

    if (announce && liveRegion) {
      liveRegion.textContent = `${dict.lang_changed} ${dict.lang_names[lang] || lang}`;
    }

    if (persist) {
      try {
        localStorage.setItem("portfolio_lang", lang);
      } catch (error) {}
      updateUrl(lang);
    }
  }

  langButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const lang = button.getAttribute("data-lang");
      if (!SUPPORTED_LANGS.has(lang) || lang === html.getAttribute("lang")) return;
      applyLanguage(lang, true, true);
    });
  });

  if (menuToggle && nav) {
    menuToggle.addEventListener("click", () => {
      setMenu(!menuOpen, { focusFirst: !menuOpen });
    });

    nav.addEventListener("click", (event) => {
      if (event.target.closest("a")) setMenu(false);
    });

    document.addEventListener("click", (event) => {
      if (!menuOpen) return;
      if (nav.contains(event.target) || menuToggle.contains(event.target)) return;
      setMenu(false);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && menuOpen) {
        setMenu(false, { returnFocus: true });
      }
    });

    const desktopQuery = window.matchMedia("(min-width: 1081px)");
    const handleBreakpoint = (event) => {
      if (event.matches && menuOpen) setMenu(false);
    };
    if (desktopQuery.addEventListener) desktopQuery.addEventListener("change", handleBreakpoint);
    else if (desktopQuery.addListener) desktopQuery.addListener(handleBreakpoint);
  }

  const revealElements = Array.from(document.querySelectorAll("[data-reveal]"));
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

    revealElements.forEach((element) => revealObserver.observe(element));
  } else {
    revealElements.forEach((element) => element.classList.add("is-visible"));
  }

  const sections = Array.from(document.querySelectorAll("main section[id]"));
  const navAnchors = Array.from(document.querySelectorAll(".nav-links a[href^='#']"));

  if ("IntersectionObserver" in window && sections.length && navAnchors.length) {
    const navObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.getAttribute("id");
        navAnchors.forEach((anchor) => {
          const isActive = anchor.getAttribute("href") === `#${id}`;
          anchor.classList.toggle("is-active", isActive);
          if (isActive) anchor.setAttribute("aria-current", "location");
          else anchor.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-35% 0px -55% 0px", threshold: 0 });

    sections.forEach((section) => navObserver.observe(section));
  }

  let scrollTicking = false;
  function updateScroll() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const progressValue = maxScroll > 0 ? Math.min(scrollTop / maxScroll, 1) : 0;
    if (progress) progress.style.transform = `scaleX(${progressValue})`;
    if (header) header.classList.toggle("is-scrolled", scrollTop > 8);
    if (toTop) toTop.classList.toggle("is-visible", scrollTop > 600);
    scrollTicking = false;
  }

  window.addEventListener("scroll", () => {
    if (scrollTicking) return;
    scrollTicking = true;
    window.requestAnimationFrame(updateScroll);
  }, { passive: true });

  window.addEventListener("resize", updateScroll);
  updateScroll();

  if (toTop) {
    toTop.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: reduceMotion.matches ? "auto" : "smooth"
      });
    });
  }

  if (yearElement) yearElement.textContent = String(new Date().getFullYear());

  applyLanguage(getInitialLang(), false, false);
})();