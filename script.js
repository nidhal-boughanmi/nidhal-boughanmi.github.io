const translations = {
  en: {
    nav_about:"About", nav_experience:"Experience", nav_projects:"Projects",
    nav_skills:"Skills", nav_education:"Education", nav_contact:"Contact",
    nav_languages:"Languages",
    hero_badge:"Open to New Opportunities",
    hero_title:"Full-Stack Software Engineer | Spring Boot · ReactJS · Microservices · DevOps",
    hero_cta_contact:"Get In Touch", hero_cta_projects:"View Projects",
    about_tag:"Who I Am", about_title:"About Me",
    about_summary:"ESPRIT graduate specializing in building scalable, enterprise-ready applications with Spring Boot and ReactJS. Proven expertise in architecting secure REST APIs and microservices, supported by robust CI/CD pipelines using Docker and Jenkins. Passionate about clean code principles and high-performance solutions, with a focus on delivering seamless, production-grade software from design to deployment.",
    stat_years:"Years Exp.", stat_projects:"Major Projects", stat_reduction:"Processing Cut", stat_langs:"Spoken Languages",
    contact_email_label:"Email", contact_phone_label:"Phone", contact_location_label:"Location", contact_location_val:"Tunis, Tunisia",
    exp_tag:"Career Path", exp_title:"Professional Experience",
    exp1_role:"Software Engineer Intern – PFE (Final Year Project)",
    exp1_b1:"Architected an audit-ready MERN logistics platform with Jenkins/Docker CI/CD and SonarQube quality gates",
    exp1_b2:"Engineered a Computer Vision AI module automating claim-photo classification: –40% manual processing, –2 days resolution",
    exp1_b3:"Implemented CI/CD pipelines with Jenkins & GitHub Actions",
    exp1_b4:"Deployed on Kubernetes (Minikube) with Prometheus/Grafana observability",
    exp1_b5:"Integrated Apache Kafka for event-driven communication",
    exp2_role:"Software Engineer Intern",
    exp2_b1:"Developed a secure employability platform (Spring Boot/React) with RBAC and JWT for financial-grade data segregation",
    exp2_b2:"Applied TDD practices and clean code principles throughout development",
    exp3_role:"Software Engineer Intern",
    exp3_b1:"Streamlined HR workflows using Spring and Angular, achieving measurable gains in operational efficiency",
    exp4_role:"Network Supervision Intern – PFE",
    exp4_b1:"Developed real-time network supervision software in a Linux environment to monitor system performance",
    proj_tag:"What I Built", proj_title:"Technical Projects",
    proj_freelance:"Freelance", proj_academic:"Academic",
    proj1_title:"Clinic Appointment Booking System",
    proj1_desc:"Full-stack MERN solution with a custom conflict-detection algorithm to eliminate scheduling overlaps.",
    proj2_title:"DevSkillTracker – Developer Performance Platform",
    proj2_desc:"High-performance analytics dashboard for visualizing skill progression and competency gaps.",
    proj3_title:"Play Stream – Distributed Streaming Platform",
    proj3_desc:"Microservices system with centralized OAuth2/OIDC identity management via Keycloak, Docker, and RESTful patterns.",
    proj4_title:"DevOps Industrialization Pipeline",
    proj4_desc:"CI/CD pipeline automating builds, testing and deployment with SonarQube quality gates, Prometheus & Grafana monitoring.",
    skills_tag:"Tech Stack", skills_title:"Skills & Technologies",
    skills_backend:"Backend & Architecture", skills_event:"Event-Driven & AI", skills_devops:"DevOps & Infrastructure",
    skills_frontend:"Frontend", skills_security:"Security & Quality", skills_db:"Databases", skills_obs:"Observability", skills_practices:"Methodologies",
    edu_tag:"Academic Background", edu_title:"Education",
    edu1_degree:"Engineering Degree in Computer Science",
    edu2_degree:"Software Development Certificate",
    edu2_school:"elife Center",
    edu3_degree:"Applied Licence – Networks & Services",
    lang_tag:"Languages", lang_title:"Spoken Languages",
    lang_ar:"Arabic", lang_fr:"French", lang_en:"English",
    lang_native:"Native", lang_fluent:"Fluent", lang_professional:"Professional",
    interests_tag:"Beyond Code", interests_title:"Interests",
    int1:"AI Content Creation (YouTube)",
    int2:"Football",
    contact_tag:"Let's Connect", contact_title:"Get In Touch",
    contact_subtitle:"Open to new opportunities, collaborations, or just a technical chat.",
    footer_copy:"© 2026 Nidhal Boughanmi. All rights reserved."
  },
  fr: {
    nav_about:"À propos", nav_experience:"Expérience", nav_projects:"Projets",
    nav_skills:"Compétences", nav_education:"Formation", nav_contact:"Contact",
    nav_languages:"Langues",
    hero_badge:"Disponible pour de nouvelles opportunités",
    hero_title:"Ingénieur Full-Stack | Spring Boot · ReactJS · Microservices · DevOps",
    hero_cta_contact:"Me Contacter", hero_cta_projects:"Voir les Projets",
    about_tag:"Qui suis-je", about_title:"À propos de moi",
    about_summary:"Diplômé ESPRIT spécialisé dans la conception d'applications scalables et prêtes pour la production avec Spring Boot et ReactJS. Expertise avérée dans l'architecture d'API REST sécurisées et de microservices, avec des pipelines CI/CD robustes (Docker, Jenkins). Passionné par le clean code et les solutions haute performance, de la conception au déploiement.",
    stat_years:"Ans d'expérience", stat_projects:"Projets majeurs", stat_reduction:"Réduction traitement", stat_langs:"Langues parlées",
    contact_email_label:"E-mail", contact_phone_label:"Téléphone", contact_location_label:"Localisation", contact_location_val:"Tunis, Tunisie",
    exp_tag:"Parcours", exp_title:"Expérience professionnelle",
    exp1_role:"Ingénieur Logiciel Stagiaire – PFE (Projet de Fin d'Études)",
    exp1_b1:"Conception d'une plateforme logistique MERN audit-ready avec pipeline Jenkins/Docker CI/CD et quality gates SonarQube",
    exp1_b2:"Module IA Computer Vision automatisant la classification des photos : –40% traitement manuel, –2 jours de résolution",
    exp1_b3:"Pipelines CI/CD avec Jenkins & GitHub Actions",
    exp1_b4:"Déploiement Kubernetes (Minikube) avec observabilité Prometheus/Grafana",
    exp1_b5:"Intégration Apache Kafka pour la communication event-driven",
    exp2_role:"Ingénieur Logiciel Stagiaire",
    exp2_b1:"Plateforme d'employabilité sécurisée (Spring Boot/React) avec RBAC et JWT pour la ségrégation des données",
    exp2_b2:"Pratiques TDD et principes clean code appliqués tout au long du développement",
    exp3_role:"Ingénieur Logiciel Stagiaire",
    exp3_b1:"Automatisation des workflows RH (Spring + Angular) avec gains mesurables en efficacité opérationnelle",
    exp4_role:"Stagiaire Supervision Réseau – PFE",
    exp4_b1:"Développement d'un logiciel de supervision réseau temps réel sous Linux pour la surveillance des performances",
    proj_tag:"Ce que j'ai construit", proj_title:"Projets Techniques",
    proj_freelance:"Freelance", proj_academic:"Académique",
    proj1_title:"Système de Réservation de Rendez-vous Médicaux",
    proj1_desc:"Solution MERN full-stack avec algorithme de détection de conflits pour éliminer les chevauchements de planification.",
    proj2_title:"DevSkillTracker – Plateforme de Performance Développeur",
    proj2_desc:"Dashboard analytique haute performance pour visualiser la progression des compétences et les lacunes.",
    proj3_title:"Play Stream – Plateforme de Streaming Distribuée",
    proj3_desc:"Système microservices avec gestion centralisée OAuth2/OIDC via Keycloak, Docker et patterns RESTful.",
    proj4_title:"Pipeline DevOps Industrialisé",
    proj4_desc:"CI/CD automatisant builds, tests et déploiements avec quality gates SonarQube, Prometheus & Grafana.",
    skills_tag:"Stack Technique", skills_title:"Compétences & Technologies",
    skills_backend:"Backend & Architecture", skills_event:"Event-Driven & IA", skills_devops:"DevOps & Infrastructure",
    skills_frontend:"Frontend", skills_security:"Sécurité & Qualité", skills_db:"Bases de données", skills_obs:"Observabilité", skills_practices:"Méthodologies",
    edu_tag:"Formation académique", edu_title:"Formation",
    edu1_degree:"Diplôme d'Ingénieur en Informatique",
    edu2_degree:"Certificat de Développement Logiciel",
    edu2_school:"elife Center",
    edu3_degree:"Licence Appliquée – Réseaux & Services",
    lang_tag:"Langues", lang_title:"Langues parlées",
    lang_ar:"Arabe", lang_fr:"Français", lang_en:"Anglais",
    lang_native:"Natif", lang_fluent:"Courant", lang_professional:"Professionnel",
    interests_tag:"Au-delà du code", interests_title:"Centres d'intérêt",
    int1:"Création de contenu IA (YouTube)",
    int2:"Football",
    contact_tag:"Restons en contact", contact_title:"Me Contacter",
    contact_subtitle:"Ouvert aux nouvelles opportunités, collaborations ou simplement un échange technique.",
    footer_copy:"© 2026 Nidhal Boughanmi. Tous droits réservés."
  },
  ar: {
    nav_about:"عنّي", nav_experience:"الخبرات", nav_projects:"المشاريع",
    nav_skills:"المهارات", nav_education:"التعليم", nav_contact:"التواصل",
    nav_languages:"اللغات",
    hero_badge:"متاح لفرص عمل جديدة",
    hero_title:"مهندس Full-Stack | Spring Boot · ReactJS · Microservices · DevOps",
    hero_cta_contact:"تواصل معي", hero_cta_projects:"عرض المشاريع",
    about_tag:"من أنا", about_title:"نبذة عني",
    about_summary:"خريج ESPRIT متخصص في بناء تطبيقات قابلة للتوسع وجاهزة للإنتاج باستخدام Spring Boot وReactJS. خبرة مثبتة في تصميم REST APIs آمنة وخدمات مصغرة مدعومة بخطوط CI/CD باستخدام Docker وJenkins. شغوف بمبادئ الكود النظيف وتسليم برمجيات عالية الجودة من التصميم حتى النشر.",
    stat_years:"سنوات خبرة", stat_projects:"مشاريع رئيسية", stat_reduction:"تخفيض المعالجة", stat_langs:"لغات",
    contact_email_label:"البريد الإلكتروني", contact_phone_label:"الهاتف", contact_location_label:"الموقع", contact_location_val:"تونس العاصمة، تونس",
    exp_tag:"المسار المهني", exp_title:"الخبرة المهنية",
    exp1_role:"مهندس برمجيات متدرب – مشروع التخرج (PFE)",
    exp1_b1:"تصميم منصة لوجستية MERN جاهزة للتدقيق مع خط CI/CD بـ Jenkins/Docker وبوابات جودة SonarQube",
    exp1_b2:"وحدة ذكاء اصطناعي للرؤية الحاسوبية: تخفيض 40% في المعالجة اليدوية و–يومين في وقت الحل",
    exp1_b3:"خطوط CI/CD بـ Jenkins وGitHub Actions",
    exp1_b4:"نشر على Kubernetes مع مراقبة Prometheus/Grafana",
    exp1_b5:"تكامل Apache Kafka للتواصل القائم على الأحداث",
    exp2_role:"مهندس برمجيات متدرب",
    exp2_b1:"منصة توظيف آمنة (Spring Boot/React) مع RBAC وJWT لفصل البيانات بمستوى مالي",
    exp2_b2:"تطبيق منهجية TDD ومبادئ الكود النظيف طوال التطوير",
    exp3_role:"مهندس برمجيات متدرب",
    exp3_b1:"أتمتة سير عمل الموارد البشرية (Spring + Angular) مع مكاسب ملموسة في الكفاءة التشغيلية",
    exp4_role:"متدرب مراقبة الشبكات – PFE",
    exp4_b1:"تطوير برنامج مراقبة الشبكات لحظياً في بيئة Linux لرصد أداء الأنظمة",
    proj_tag:"ما بنيتُه", proj_title:"المشاريع التقنية",
    proj_freelance:"مستقل", proj_academic:"أكاديمي",
    proj1_title:"نظام حجز المواعيد الطبية",
    proj1_desc:"حل MERN متكامل مع خوارزمية كشف التعارض المخصصة للقضاء على تداخل المواعيد.",
    proj2_title:"DevSkillTracker – منصة أداء المطورين",
    proj2_desc:"لوحة تحليلات عالية الأداء لتصور تقدم المهارات وتحديد الفجوات.",
    proj3_title:"Play Stream – منصة بث موزّعة",
    proj3_desc:"نظام Microservices مع إدارة هوية OAuth2/OIDC مركزية عبر Keycloak وDocker.",
    proj4_title:"خط أنابيب DevOps الصناعي",
    proj4_desc:"CI/CD يؤتمت البناء والاختبار والنشر مع بوابات SonarQube ومراقبة Prometheus وGrafana.",
    skills_tag:"التقنيات المستخدمة", skills_title:"المهارات والتقنيات",
    skills_backend:"الخلفية والهيكلة", skills_event:"Event-Driven والذكاء الاصطناعي", skills_devops:"DevOps والبنية التحتية",
    skills_frontend:"الواجهة الأمامية", skills_security:"الأمان والجودة", skills_db:"قواعد البيانات", skills_obs:"المراقبة والرصد", skills_practices:"المنهجيات",
    edu_tag:"الخلفية الأكاديمية", edu_title:"التعليم",
    edu1_degree:"شهادة مهندس في علوم الإعلامية",
    edu2_degree:"شهادة تطوير البرمجيات",
    edu2_school:"elife Center",
    edu3_degree:"إجازة تطبيقية – شبكات وخدمات",
    lang_tag:"اللغات", lang_title:"اللغات المتحدث بها",
    lang_ar:"العربية", lang_fr:"الفرنسية", lang_en:"الإنجليزية",
    lang_native:"اللغة الأم", lang_fluent:"طلاقة", lang_professional:"احترافي",
    interests_tag:"خارج الكود", interests_title:"الاهتمامات",
    int1:"إنشاء محتوى الذكاء الاصطناعي (YouTube)",
    int2:"كرة القدم",
    contact_tag:"لنتواصل", contact_title:"تواصل معي",
    contact_subtitle:"منفتح على الفرص الجديدة والتعاون أو مجرد نقاش تقني.",
    footer_copy:"© 2026 نضال بوغانمي. جميع الحقوق محفوظة."
  }
};

const DEFAULT_LANG = "en";

function applyLanguage(lang) {
  const isRTL = lang === "ar";
  const html = document.documentElement;
  html.setAttribute("lang", lang);
  html.setAttribute("dir", isRTL ? "rtl" : "ltr");
  document.body.classList.toggle("rtl", isRTL);
  const dict = translations[lang] || translations[DEFAULT_LANG];
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (dict[key] !== undefined) el.textContent = dict[key];
  });
  document.querySelectorAll(".lang-btn").forEach(btn => {
    btn.classList.toggle("active", btn.getAttribute("data-lang") === lang);
  });
  localStorage.setItem("portfolio_lang", lang);
}

document.addEventListener("DOMContentLoaded", () => {
  const saved = localStorage.getItem("portfolio_lang") || DEFAULT_LANG;
  applyLanguage(saved);

  document.querySelectorAll(".lang-btn").forEach(btn => {
    btn.addEventListener("click", () => applyLanguage(btn.getAttribute("data-lang")));
  });

  const navbar = document.getElementById("navbar");
  const backToTop = document.getElementById("back-to-top");
  window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 40);
    backToTop.classList.toggle("visible", window.scrollY > 400);
  });

  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("nav-links");
  hamburger.addEventListener("click", () => navLinks.classList.toggle("open"));
  navLinks.querySelectorAll("a").forEach(a => a.addEventListener("click", () => navLinks.classList.remove("open")));

  backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  const revealEls = document.querySelectorAll(".timeline-card,.project-card,.skill-category,.edu-card,.contact-card,.stat-card,.info-card,.lang-card,.interest-card");
  revealEls.forEach(el => el.classList.add("reveal"));
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add("visible"), i * 80);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  revealEls.forEach(el => observer.observe(el));

  const sections = document.querySelectorAll("section[id]");
  const navAnchors = document.querySelectorAll(".nav-links a");
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute("id");
        navAnchors.forEach(a => {
          const active = a.getAttribute("href") === `#${id}`;
          a.style.color = active ? "var(--white)" : "";
          a.style.background = active ? "rgba(96,165,250,0.12)" : "";
        });
      }
    });
  }, { rootMargin: "-40% 0px -40% 0px" });
  sections.forEach(s => sectionObserver.observe(s));
});

/*
  DEPLOYMENT – GitHub Pages
  1. Create repo: nidhal-boughanmi.github.io
  2. Place index.html, style.css, script.js, photonidhal.png at root
  3. git add . && git commit -m "portfolio" && git push origin main
  4. Settings > Pages > main / (root)
  5. Live at: https://nidhal-boughanmi.github.io
*/
