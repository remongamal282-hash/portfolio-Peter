const skills = [
  {
    title_en: "Development",
    title_ar: "التطوير",
    items: [
      "PHP", "Zend Framework", "JavaScript", "jQuery", "ASP.NET", "API",
      "OOP & MVC", "WordPress (Plugins)", "Three.js", "dash.js",
      "HTML5", "CSS3", "Bootstrap"
    ]
  },
  {
    title_en: "Design",
    title_ar: "التصميم",
    items: [
      "Adobe Photoshop", "Adobe Illustrator", "Responsive Design",
      "Google Analytics", "SEO"
    ]
  },
  {
    title_en: "System Administration",
    title_ar: "إدارة الأنظمة",
    items: [
      "Apache", "Nginx", "php-fpm", "SSL",
      "Exim", "Postfix",
      "MySQL", "phpMyAdmin", "SQL",
      "Linux (Red Hat, CentOS, Fedora)",
      "cPanel", "Plesk",
      "Redis", "APC",
      "FTP", "SSH",
      "Git, GitHub, GitLab"
    ]
  }
];

const experiences = [
  {
    role_en: "Experience Details",
    role_ar: "تفاصيل الخبرة",
    company_en: "Available upon request or LinkedIn",
    company_ar: "متاحة عند الطلب أو على لينكدإن",
    date_en: "—",
    date_ar: "—",
    points_en: ["Full timeline and roles are listed on LinkedIn."],
    points_ar: ["الخط الزمني الكامل والخبرات متاحة على لينكدإن."]
  }
];

const projects = [
  {
    name_en: "Case Studies",
    name_ar: "دراسات حالة",
    desc_en: "Project details can be shared upon request.",
    desc_ar: "يمكن مشاركة تفاصيل المشاريع عند الطلب.",
    tech_en: "Web • Full‑Stack",
    tech_ar: "ويب • برمجة متكاملة"
  },
  {
    name_en: "Selected Work",
    name_ar: "أعمال مختارة",
    desc_en: "Curated highlights of engineering projects.",
    desc_ar: "مختارات من أبرز الأعمال الهندسية.",
    tech_en: "JavaScript • React",
    tech_ar: "جافاسكريبت • رياكت"
  },
  {
    name_en: "Open Source",
    name_ar: "المصادر المفتوحة",
    desc_en: "Contributions and experiments in modern web tech.",
    desc_ar: "مساهمات وتجارب في تقنيات الويب الحديثة.",
    tech_en: "Node.js • APIs",
    tech_ar: "نود جي إس • واجهات برمجية"
  }
];

const translations = {
  en: {
    nav_about: "About",
    nav_skills: "Skills",
    nav_experience: "Experience",
    nav_projects: "Projects",
    nav_contact: "Contact",
    hero_eyebrow: "Software Engineer Portfolio",
    hero_name: "Eng. Peter B. Kostandy",
    hero_title: "Software Engineer / Web Developer",
    hero_tagline: "Passionate software engineer with experience in building modern web applications.",
    hero_btn_linkedin: "LinkedIn",
    hero_btn_email: "Email",
    hero_btn_contact: "Contact",
    about_title: "About",
    about_sub: "A quick professional summary",
    about_text: "Hello, my name is Peter Bassem Youssef. I graduated from the Faculty of Computer & Information, Assiut University in 2015 with an excellent grade. Full‑stack developer with expertise in PHP, WordPress, and Laravel, as well as graphic design and system administration. I’m passionate about creating beautiful and functional websites that provide real business value. With over 7 years of experience in web development, I’ve honed my skills in front‑end (HTML, CSS3, JavaScript, jQuery, Bootstrap) and back‑end (PHP, MySQL, Laravel). I also have experience with system administration including web servers, mail services, databases, and Linux. I believe websites are not just lines of code—they are pieces of art and real business value. I have strong experience in graphic design and social network marketing using Adobe Photoshop and Adobe Illustrator. I love computer science, I’m a C# fan, and I’m passionate about self‑learning. I’m always seeking new challenges and opportunities to expand my skills—let’s connect and discuss how I can help bring your web projects to life with high‑quality work and fast delivery.",
    skills_title: "Skills",
    skills_sub: "Tools and technologies I use",
    exp_title: "Experience",
    exp_sub: "Professional timeline",
    projects_title: "Projects",
    projects_sub: "Highlighted work and case studies",
    contact_title: "Contact",
    contact_sub: "Let’s build something great",
    contact_info_title: "Contact Info",
    contact_email: "Email:",
    contact_linkedin: "LinkedIn:",
    contact_website: "Website:",
    contact_name: "Name",
    contact_email_label: "Email",
    contact_message: "Message",
    contact_send: "Send Message",
    footer_copy: "© 2026 Eng. Peter B. Kostandy. All rights reserved.",
    footer_linkedin: "LinkedIn",
    footer_github: "GitHub",
    theme_dark: "Dark",
    theme_light: "Light"
  },
  ar: {
    nav_about: "نبذة",
    nav_skills: "المهارات",
    nav_experience: "الخبرات",
    nav_projects: "المشاريع",
    nav_contact: "تواصل",
    hero_eyebrow: "بورتفوليو مهندس برمجيات",
    hero_name: "م. بيتر قسطندى",
    hero_title: "مهندس برمجيات / مطور ويب",
    hero_tagline: "مهندس برمجيات شغوف ببناء تطبيقات ويب حديثة.",
    hero_btn_linkedin: "لينكدإن",
    hero_btn_email: "البريد",
    hero_btn_contact: "تواصل",
    about_title: "نبذة",
    about_sub: "ملخص مهني سريع",
    about_text: "مرحبًا، اسمي بيتر باسم يوسف. تخرّجت من كلية الحاسبات والمعلومات بجامعة أسيوط عام 2015 بتقدير ممتاز. مطوّر Full‑Stack بخبرة في PHP وWordPress وLaravel، بالإضافة إلى التصميم الجرافيكي وإدارة الأنظمة. شغوفي هو بناء مواقع جميلة وعملية تقدّم قيمة حقيقية للأعمال. لدي أكثر من 7 سنوات خبرة في تطوير الويب، وأتقن الواجهة الأمامية (HTML وCSS3 وJavaScript وjQuery وBootstrap) والواجهة الخلفية (PHP وMySQL وإطار Laravel). لدي خبرة أيضًا في إدارة الأنظمة بما يشمل خوادم الويب وخدمات البريد وقواعد البيانات وأنظمة Linux. أؤمن أن المواقع ليست مجرد أسطر كود، بل هي قطع فنية وقيمة تجارية. لدي خبرة قوية في التصميم الجرافيكي والتسويق عبر الشبكات الاجتماعية باستخدام Adobe Photoshop وAdobe Illustrator. أحب علوم الحاسب وأنا من محبي C# وأعشق التعلّم الذاتي. وأسعى دائمًا لتحديات وفرص جديدة لتطوير مهاراتي—يسعدني التواصل ومناقشة كيف أستطيع تحويل أفكارك إلى مشاريع ويب عالية الجودة وبإنجاز سريع.",
    skills_title: "المهارات",
    skills_sub: "الأدوات والتقنيات التي أستخدمها",
    exp_title: "الخبرات",
    exp_sub: "الخط الزمني المهني",
    projects_title: "المشاريع",
    projects_sub: "أعمال مختارة ودراسات حالة",
    contact_title: "تواصل",
    contact_sub: "لنصنع شيئًا رائعًا",
    contact_info_title: "معلومات التواصل",
    contact_email: "البريد:",
    contact_linkedin: "لينكدإن:",
    contact_website: "الموقع:",
    contact_name: "الاسم",
    contact_email_label: "البريد",
    contact_message: "الرسالة",
    contact_send: "إرسال الرسالة",
    footer_copy: "© 2026 م. بيتر قسطندى. جميع الحقوق محفوظة.",
    footer_linkedin: "لينكدإن",
    footer_github: "جيت هاب",
    theme_dark: "داكن",
    theme_light: "فاتح"
  }
};

const skillsGrid = document.getElementById("skillsGrid");
const timeline = document.getElementById("timeline");
const projectsGrid = document.getElementById("projectsGrid");
const langToggle = document.getElementById("langToggle");
const themeToggle = document.getElementById("themeToggle");
const menuToggle = document.getElementById("menuToggle");
const mobileMenu = document.getElementById("mobileMenu");
let currentLang = "en";

function renderSkills(lang = "en") {
  skillsGrid.innerHTML = skills
    .map(
      (group) => `
      <div class="card skill-card reveal">
        <h3 class="text-lg font-semibold">${lang === "ar" ? group.title_ar : group.title_en}</h3>
        <div class="mt-4 flex flex-wrap gap-2">
          ${group.items
            .map((item) => `<span class="skill-pill">${item}</span>`)
            .join("")}
        </div>
      </div>
    `
    )
    .join("");
}

function renderExperience(lang) {
  timeline.innerHTML = experiences
    .map(
      (exp) => `
      <div class="timeline-item card reveal">
        <div class="flex flex-col gap-1">
          <h3 class="text-lg font-semibold">${lang === "ar" ? exp.role_ar : exp.role_en}</h3>
          <p class="text-sm text-muted">${lang === "ar" ? exp.company_ar : exp.company_en}</p>
          <span class="text-xs text-muted">${lang === "ar" ? exp.date_ar : exp.date_en}</span>
          <ul class="mt-3 space-y-2 text-sm">
            ${(lang === "ar" ? exp.points_ar : exp.points_en)
              .map((p) => `<li>• ${p}</li>`)
              .join("")}
          </ul>
        </div>
      </div>
    `
    )
    .join("");
}

function renderProjects(lang) {
  projectsGrid.innerHTML = projects
    .map(
      (p) => `
      <div class="card project-card reveal">
        <h3 class="text-lg font-semibold">${lang === "ar" ? p.name_ar : p.name_en}</h3>
        <p class="text-sm text-muted mt-2">${lang === "ar" ? p.desc_ar : p.desc_en}</p>
        <span class="mt-4 inline-block text-xs font-semibold text-accent">${lang === "ar" ? p.tech_ar : p.tech_en}</span>
      </div>
    `
    )
    .join("");
}

function applyTranslations(lang) {
  currentLang = lang;
  const map = translations[lang];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (map[key]) el.textContent = map[key];
  });

  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.body.classList.toggle("rtl", lang === "ar");

  langToggle.textContent = lang === "ar" ? "EN" : "AR";
  updateThemeLabel();
}

function applyTheme(theme) {
  const isDark = theme === "dark";
  document.documentElement.classList.toggle("dark", isDark);
  themeToggle.querySelector(".theme-icon").textContent = isDark ? "☀" : "☾";
  updateThemeLabel();
}

function updateThemeLabel() {
  const isDark = document.documentElement.classList.contains("dark");
  const labelKey = isDark ? "theme_light" : "theme_dark";
  const label = translations[currentLang][labelKey];
  const textEl = themeToggle.querySelector(".theme-text");
  if (textEl) textEl.textContent = label;
}

function initReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("visible");
      });
    },
    { threshold: 0.15 }
  );

  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
}

function init() {
  const savedLang = localStorage.getItem("lang") || "en";
  const savedTheme = localStorage.getItem("theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const initialTheme = savedTheme || (prefersDark ? "dark" : "light");

  renderSkills(savedLang);
  renderExperience(savedLang);
  renderProjects(savedLang);
  applyTranslations(savedLang);
  applyTheme(initialTheme);
  initReveal();

  langToggle.addEventListener("click", () => {
    const next = document.documentElement.lang === "en" ? "ar" : "en";
    localStorage.setItem("lang", next);
    applyTranslations(next);
    renderSkills(next);
    renderExperience(next);
    renderProjects(next);
    initReveal();
  });

  themeToggle.addEventListener("click", () => {
    const next = document.documentElement.classList.contains("dark") ? "light" : "dark";
    localStorage.setItem("theme", next);
    applyTheme(next);
  });

  menuToggle.addEventListener("click", () => {
    mobileMenu.classList.toggle("hidden");
  });
}

init();
