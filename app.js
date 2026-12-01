const LANGUAGES = ["en", "fr", "uk", "ru"];
const DEFAULT_LANGUAGE = "en";
const DIAMOND_POINTS = [
  [50, 6], [50, 6], [94, 50], [50, 94], [50, 94], [6, 50]
];
const HOURGLASS_POINTS = [
  [10, 10], [90, 10], [50, 50], [90, 90], [10, 90], [50, 50]
];
const morphLocks = new WeakSet();
const scrubControllers = new WeakMap();

const copy = {
  en: {
    meta: {
      title: "Oleksandr Sliesariev — Motion, AI Video & Production Pipelines",
      description: "Portfolio of Oleksandr Sliesariev: motion design, AI video and practical production pipelines."
    },
    accessibility: {
      skipToWork: "Skip to work",
      home: "Oleksandr Sliesariev — home",
      animateLogo: "Animate the keyframe logo",
      primaryNavigation: "Primary navigation",
      language: "Language",
      disciplines: "Disciplines",
      projectFilters: "Project filters",
      motionGallery: "Motion design project gallery",
      aiGallery: "AI video project gallery",
      pipelineDiagram: "Example creative production pipeline",
      pipelineApplications: "Pipeline applications",
      closeProject: "Close project",
      upworkPending: "Upwork profile"
    },
    nav: { work: "Work", pipeline: "Pipeline", about: "About", contact: "Contact" },
    cv: {
      group: "Curriculum vitae",
      toggleOpen: "Show CV options",
      toggleClose: "Hide CV options",
      view: "View CV",
      viewAria: "Open CV in a new tab",
      download: "Download CV",
      downloadAria: "Download CV as PDF"
    },
    hero: {
      eyebrow: "Oleksandr Sliesariev",
      title: "Portfolio",
      specialty: "Motion Designer & AI Video Production Specialist",
      body: "I combine visual direction, motion design and AI-assisted workflows to create films, campaigns and scalable production systems.",
      primaryCta: "View work",
      secondaryCta: "See how I work",
      scroll: "Scroll to explore",
      roles: { motion: "Motion design", ai: "AI video", pipeline: "Production pipelines" }
    },
    work: {
      eyebrow: "Works",
      motion: { title: "Motion Design", body: "Explainers, advertising and visual systems built around timing, clarity and craft." },
      ai: { title: "AI Video", body: "Films and campaigns shaped through image generation, iteration and production control." },
      playProject: "Play project",
      scrubHint: "Move cursor to scrub",
      viewDetails: "Project details",
      emptySection: "Projects for this section are being prepared.",
      approach: "Approach",
      format: "Format",
      reset: "Reset filters",
      empty: "No projects match both filters.",
      showAll: "Show all projects",
      oneResult: "1 project",
      manyResults: "{count} projects",
      openProject: "Open project"
    },
    filters: {
      all: "All", ai: "AI Video", motion: "Motion Design",
      advertising: "Advertising", explainer: "Explainer", guide: "Guide", film: "Cinematic", pipeline: "Pipeline"
    },
    pipeline: {
      eyebrow: "Pipeline principle",
      title: "AI-Powered Production Pipelines",
      subtitle: "I organize complex creative processes and improve them using practical combinations of AI, templates, scripts and everyday tools.",
      intro: "There is no universal pipeline. Each system is designed around the project; the five-stage principle stays the same.",
      steps: { analyze: "Analyze", organize: "Organize", connect: "Connect", optimize: "Optimize", deliver: "Deliver" },
      actions: { brief: "Understand", workflow: "Plan", production: "Build", automation: "Automate", delivery: "Deliver" },
      details: {
        analyze: "Task, goals and constraints",
        organize: "Clear stages and process structure",
        connect: "Tools, templates and AI",
        optimize: "Reduce repetitive manual work",
        deliver: "A practical working workflow",
        brief: "Clarify the goal, audience, formats and content volume.",
        workflow: "Define the stages, tools, roles and quality checks.",
        production: "Create templates, prompts, references and a consistent visual system.",
        automation: "Connect AI, structured data and batch workflows for repeatable output.",
        delivery: "Supply finished videos, documentation and a system the team can reuse."
      },
      concepts: {
        analyze: "AI assistants · Research · Briefing · Process mapping",
        organize: "Spreadsheets · Databases · Project management",
        connect: "AI systems · Automation · Databases · Creative software",
        optimize: "Templates · Batch production · Scripting · Quality control",
        deliver: "Documentation · Collaboration · Asset management · Handover"
      },
      toolListLabel: "Typical tools",
      scrollHint: "Scroll to build the system",
      usesIntro: "The same principle adapts to different production needs without forcing every project into one rigid setup.",
      uses: {
        ai: { title: "AI Video Production", body: "Characters, scenes, storyboards and generation workflows." },
        scale: { title: "Scalable Content", body: "Template-based production for large sets of video variations." },
        automation: { title: "Custom Automation", body: "Connected tools, structured data and repeatable production processes." }
      }
    },
    about: {
      eyebrow: "About",
      body: "I’m based near Paris and have spent the past six years working in video production. My experience connects motion, filmmaking, AI-assisted production and the systems that make complex projects clear and repeatable."
    },
    contact: {
      eyebrow: "Contact", title: "Let’s discuss your next project.",
      body: "For roles, freelance work, collaborations and pipeline projects.",
      labels: { email: "Email", linkedin: "LinkedIn", telegram: "Telegram", phone: "Phone", upwork: "Upwork", whatsapp: "WhatsApp" },
      upworkPending: "Alex on Upwork"
    },
    dialog: { loading: "Loading video…", role: "Role", pipeline: "Pipeline", year: "Year", yes: "Custom pipeline used" },
    footer: { backToTop: "Back to top ↑" },
    errors: { projects: "The project list could not be loaded." }
  },
  fr: {
    meta: {
      title: "Oleksandr Sliesariev — Motion, vidéo IA et pipelines de production",
      description: "Portfolio d’Oleksandr Sliesariev : motion design, vidéo IA et pipelines de production concrets."
    },
    accessibility: {
      skipToWork: "Aller aux projets",
      home: "Oleksandr Sliesariev — accueil",
      animateLogo: "Animer le logo keyframe",
      primaryNavigation: "Navigation principale",
      language: "Langue",
      disciplines: "Disciplines",
      projectFilters: "Filtres des projets",
      motionGallery: "Galerie de projets en motion design",
      aiGallery: "Galerie de projets vidéo IA",
      pipelineDiagram: "Exemple de pipeline de production créative",
      pipelineApplications: "Applications du pipeline",
      closeProject: "Fermer le projet",
      upworkPending: "Profil Upwork"
    },
    nav: { work: "Projets", pipeline: "Pipeline", about: "À propos", contact: "Contact" },
    cv: {
      group: "Curriculum vitae",
      toggleOpen: "Afficher les actions du CV",
      toggleClose: "Masquer les actions du CV",
      view: "Voir le CV",
      viewAria: "Ouvrir le CV dans un nouvel onglet",
      download: "Télécharger le CV",
      downloadAria: "Télécharger le CV au format PDF"
    },
    hero: {
      eyebrow: "Oleksandr Sliesariev",
      title: "Portfolio",
      specialty: "Motion designer & spécialiste de la production vidéo IA",
      body: "Je combine direction visuelle, motion design et workflows assistés par l’IA pour créer des films, des campagnes et des systèmes de production évolutifs.",
      primaryCta: "Voir les projets", secondaryCta: "Voir ma méthode", scroll: "Faire défiler pour explorer",
      roles: { motion: "Motion design", ai: "Vidéo IA", pipeline: "Pipelines de production" }
    },
    work: {
      eyebrow: "Projets", approach: "Approche", format: "Format",
      motion: { title: "Motion design", body: "Films explicatifs, publicités et systèmes visuels construits autour du rythme, de la clarté et du geste." },
      ai: { title: "Vidéo IA", body: "Films et campagnes façonnés par la génération d’images, l’itération et le contrôle de production." },
      playProject: "Lire le projet", viewDetails: "Détails du projet",
      scrubHint: "Déplacez le curseur pour parcourir",
      emptySection: "Les projets de cette section sont en préparation.",
      reset: "Réinitialiser", empty: "Aucun projet ne correspond aux deux filtres.", showAll: "Afficher tous les projets",
      oneResult: "1 projet", manyResults: "{count} projets", openProject: "Ouvrir le projet"
    },
    filters: {
      all: "Tous", ai: "Vidéo IA", motion: "Motion design",
      advertising: "Publicité", explainer: "Explicatif", guide: "Guide", film: "Cinéma", pipeline: "Pipeline"
    },
    pipeline: {
      eyebrow: "Principe du pipeline",
      title: "Pipelines de production assistés par l’IA",
      subtitle: "J’organise des processus créatifs complexes et les améliore avec des combinaisons concrètes d’IA, de modèles, de scripts et d’outils du quotidien.",
      intro: "Il n’existe pas de pipeline universel. Chaque système est conçu pour le projet ; le principe en cinq étapes reste le même.",
      steps: { analyze: "Analyser", organize: "Organiser", connect: "Connecter", optimize: "Optimiser", deliver: "Livrer" },
      actions: { brief: "Comprendre", workflow: "Planifier", production: "Construire", automation: "Automatiser", delivery: "Livrer" },
      details: {
        analyze: "Tâche, objectifs et contraintes",
        organize: "Étapes claires et structure du processus",
        connect: "Outils, modèles et IA",
        optimize: "Réduire les tâches manuelles répétitives",
        deliver: "Un workflow concret et opérationnel",
        brief: "Clarifier l’objectif, le public, les formats et le volume de contenu.",
        workflow: "Définir les étapes, les outils, les rôles et les contrôles qualité.",
        production: "Créer les modèles, prompts, références et un système visuel cohérent.",
        automation: "Relier l’IA, les données structurées et la production en série pour un résultat reproductible.",
        delivery: "Fournir les vidéos finalisées, la documentation et un système réutilisable par l’équipe."
      },
      concepts: {
        analyze: "Assistants IA · Recherche · Briefing · Cartographie des processus",
        organize: "Feuilles de calcul · Bases de données · Gestion de projet",
        connect: "Systèmes IA · Automatisation · Bases de données · Logiciels créatifs",
        optimize: "Modèles · Production par lots · Scripts · Contrôle qualité",
        deliver: "Documentation · Collaboration · Gestion des ressources · Transmission"
      },
      toolListLabel: "Outils courants",
      scrollHint: "Faites défiler pour construire le système",
      usesIntro: "Le même principe s’adapte à différents besoins de production sans imposer une structure rigide unique à chaque projet.",
      uses: {
        ai: { title: "Production vidéo par IA", body: "Personnages, scènes, storyboards et workflows de génération." },
        scale: { title: "Contenu à grande échelle", body: "Production à partir de modèles pour décliner de nombreuses vidéos." },
        automation: { title: "Automatisation sur mesure", body: "Outils connectés, données structurées et processus reproductibles." }
      }
    },
    about: {
      eyebrow: "À propos",
      body: "Je vis près de Paris et travaille dans la production vidéo depuis six ans. Mon expérience réunit le motion design, la réalisation, la production assistée par l’IA et la conception de systèmes qui rendent les projets complexes plus clairs et reproductibles."
    },
    contact: {
      eyebrow: "Contact", title: "Parlons de votre prochain projet.",
      body: "Pour un poste, une mission freelance, une collaboration ou un projet de pipeline.",
      labels: { email: "E-mail", linkedin: "LinkedIn", telegram: "Telegram", phone: "Téléphone", upwork: "Upwork", whatsapp: "WhatsApp" },
      upworkPending: "Alex sur Upwork"
    },
    dialog: { loading: "Chargement de la vidéo…", role: "Rôle", pipeline: "Pipeline", year: "Année", yes: "Pipeline personnalisé utilisé" },
    footer: { backToTop: "Retour en haut ↑" },
    errors: { projects: "Impossible de charger la liste des projets." }
  },
  uk: {
    meta: {
      title: "Oleksandr Sliesariev — Motion design, AI-відео та продакшн-пайплайни",
      description: "Портфоліо Oleksandr Sliesariev: motion design, AI-відео та практичні продакшн-пайплайни."
    },
    accessibility: {
      skipToWork: "Перейти до робіт",
      home: "Олександр Слєсарєв — головна",
      animateLogo: "Анімувати логотип-кіфрейм",
      primaryNavigation: "Основна навігація",
      language: "Мова",
      disciplines: "Напрями",
      projectFilters: "Фільтри проєктів",
      motionGallery: "Галерея motion design робіт",
      aiGallery: "Галерея AI-відео",
      pipelineDiagram: "Приклад креативного виробничого пайплайна",
      pipelineApplications: "Застосування пайплайна",
      closeProject: "Закрити проєкт",
      upworkPending: "Профіль Upwork"
    },
    nav: { work: "Роботи", pipeline: "Пайплайн", about: "Про мене", contact: "Контакти" },
    cv: {
      group: "Резюме",
      toggleOpen: "Показати дії з CV",
      toggleClose: "Сховати дії з CV",
      view: "Переглянути CV",
      viewAria: "Відкрити CV у новій вкладці",
      download: "Завантажити CV",
      downloadAria: "Завантажити CV у форматі PDF"
    },
    hero: {
      eyebrow: "Oleksandr Sliesariev",
      title: "Портфоліо",
      specialty: "Motion Designer та спеціаліст з AI-відеопродакшну",
      body: "Я поєдную візуальне керівництво, motion design і робочі процеси з підтримкою ШІ, щоб створювати фільми, кампанії та масштабовані виробничі системи.",
      primaryCta: "Переглянути роботи", secondaryCta: "Як я працюю", scroll: "Гортайте, щоб переглянути",
      roles: { motion: "Motion design", ai: "AI-відео", pipeline: "Виробничі пайплайни" }
    },
    work: {
      eyebrow: "Роботи", approach: "Підхід", format: "Формат",
      motion: { title: "Motion design", body: "Експлейнери, реклама й візуальні системи, побудовані навколо ритму, ясності та майстерності." },
      ai: { title: "AI-відео", body: "Фільми й кампанії, створені через генерацію зображень, ітерації та контроль виробництва." },
      playProject: "Відтворити проєкт", viewDetails: "Деталі проєкту",
      scrubHint: "Рухайте курсор, щоб переглядати",
      emptySection: "Проєкти для цього розділу ще готуються.",
      reset: "Скинути фільтри", empty: "Немає проєктів, що відповідають обом фільтрам.", showAll: "Показати всі проєкти",
      oneResult: "1 проєкт", manyResults: "{count} проєкти", openProject: "Відкрити проєкт"
    },
    filters: {
      all: "Усі", ai: "AI-відео", motion: "Motion design",
      advertising: "Реклама", explainer: "Експлейнер", guide: "Гайд", film: "Кіно", pipeline: "Пайплайн"
    },
    pipeline: {
      eyebrow: "Принцип пайплайна",
      title: "Продакшн-пайплайни на основі ШІ",
      subtitle: "Я організовую складні творчі процеси й покращую їх практичними поєднаннями ШІ, шаблонів, скриптів і повсякденних інструментів.",
      intro: "Універсального пайплайна не існує. Кожна система проєктується під конкретний проєкт; принцип із п’яти етапів залишається незмінним.",
      steps: { analyze: "Аналіз", organize: "Організація", connect: "Поєднання", optimize: "Оптимізація", deliver: "Результат" },
      actions: { brief: "Зрозуміти", workflow: "Спланувати", production: "Побудувати", automation: "Автоматизувати", delivery: "Передати" },
      details: {
        analyze: "Завдання, цілі й обмеження",
        organize: "Зрозумілі етапи та структура процесу",
        connect: "Інструменти, шаблони й ШІ",
        optimize: "Менше повторюваної ручної роботи",
        deliver: "Практичний робочий процес",
        brief: "Уточнити завдання, аудиторію, формати й обсяг контенту.",
        workflow: "Визначити етапи, інструменти, ролі та контроль якості.",
        production: "Створити шаблони, промпти, референси та цілісну візуальну систему.",
        automation: "Поєднати ШІ, структуровані дані й пакетне виробництво для повторюваного результату.",
        delivery: "Передати готові відео, документацію та систему, яку команда зможе використовувати повторно."
      },
      concepts: {
        analyze: "ШІ-асистенти · Дослідження · Брифінг · Мапування процесів",
        organize: "Таблиці · Бази даних · Управління проєктами",
        connect: "ШІ-системи · Автоматизація · Бази даних · Креативне ПЗ",
        optimize: "Шаблони · Пакетне виробництво · Скрипти · Контроль якості",
        deliver: "Документація · Співпраця · Керування ресурсами · Передача"
      },
      toolListLabel: "Типові інструменти",
      scrollHint: "Гортайте, щоб побудувати систему",
      usesIntro: "Той самий принцип адаптується до різних виробничих потреб, не змушуючи підганяти кожен проєкт під одну жорстку схему.",
      uses: {
        ai: { title: "Відеопродакшн із ШІ", body: "Персонажі, сцени, сторіборди й процеси генерації." },
        scale: { title: "Контент у масштабі", body: "Виробництво на основі шаблонів для великої кількості відеоваріацій." },
        automation: { title: "Автоматизація під задачу", body: "Поєднані інструменти, структуровані дані й повторювані виробничі процеси." }
      }
    },
    about: {
      eyebrow: "Про мене",
      body: "Я живу неподалік Парижа й уже шість років працюю у відеовиробництві. Мій досвід поєднує моушн-дизайн, створення фільмів, продакшн із підтримкою ШІ та системи, що роблять складні проєкти зрозумілими й відтворюваними."
    },
    contact: {
      eyebrow: "Контакти", title: "Обговорімо ваш наступний проєкт.",
      body: "Для вакансій, фриланс-проєктів, співпраці та розробки пайплайнів.",
      labels: { email: "Пошта", linkedin: "LinkedIn", telegram: "Telegram", phone: "Телефон", upwork: "Upwork", whatsapp: "WhatsApp" },
      upworkPending: "Алекс на Upwork"
    },
    dialog: { loading: "Завантаження відео…", role: "Роль", pipeline: "Пайплайн", year: "Рік", yes: "Використано власний пайплайн" },
    footer: { backToTop: "На початок ↑" },
    errors: { projects: "Не вдалося завантажити список проєктів." }
  },
  ru: {
    meta: {
      title: "Oleksandr Sliesariev — Motion design, AI-видео и продакшн-пайплайны",
      description: "Портфолио Oleksandr Sliesariev: motion design, AI-видео и практичные продакшн-пайплайны."
    },
    accessibility: {
      skipToWork: "Перейти к работам",
      home: "Александр Слесарев — главная",
      animateLogo: "Анимировать логотип-кифрейм",
      primaryNavigation: "Основная навигация",
      language: "Язык",
      disciplines: "Направления",
      projectFilters: "Фильтры проектов",
      motionGallery: "Галерея работ по motion design",
      aiGallery: "Галерея AI-видео",
      pipelineDiagram: "Пример креативного производственного пайплайна",
      pipelineApplications: "Применение пайплайна",
      closeProject: "Закрыть проект",
      upworkPending: "Профиль Upwork"
    },
    nav: { work: "Работы", pipeline: "Пайплайн", about: "Обо мне", contact: "Контакты" },
    cv: {
      group: "Резюме",
      toggleOpen: "Показать действия с CV",
      toggleClose: "Скрыть действия с CV",
      view: "Открыть CV",
      viewAria: "Открыть CV в новой вкладке",
      download: "Скачать CV",
      downloadAria: "Скачать CV в формате PDF"
    },
    hero: {
      eyebrow: "Oleksandr Sliesariev",
      title: "Портфолио",
      specialty: "Motion Designer и специалист по AI-видеопродакшну",
      body: "Я объединяю визуальное руководство, motion design и рабочие процессы с поддержкой ИИ, чтобы создавать фильмы, кампании и масштабируемые производственные системы.",
      primaryCta: "Смотреть работы", secondaryCta: "Как я работаю", scroll: "Прокрутите для просмотра",
      roles: { motion: "Motion design", ai: "AI-видео", pipeline: "Производственные пайплайны" }
    },
    work: {
      eyebrow: "Работы", approach: "Подход", format: "Формат",
      motion: { title: "Motion design", body: "Эксплейнеры, реклама и визуальные системы, построенные вокруг ритма, ясности и мастерства." },
      ai: { title: "AI-видео", body: "Фильмы и кампании, созданные через генерацию изображений, итерации и контроль производства." },
      playProject: "Запустить проект", viewDetails: "Описание проекта",
      scrubHint: "Двигайте курсор для просмотра",
      emptySection: "Проекты для этого раздела ещё готовятся.",
      reset: "Сбросить фильтры", empty: "Нет проектов, подходящих под оба фильтра.", showAll: "Показать все проекты",
      oneResult: "1 проект", manyResults: "{count} проекта", openProject: "Открыть проект"
    },
    filters: {
      all: "Все", ai: "AI-видео", motion: "Motion design",
      advertising: "Реклама", explainer: "Эксплейнер", guide: "Гайд", film: "Кино", pipeline: "Пайплайн"
    },
    pipeline: {
      eyebrow: "Принцип пайплайна",
      title: "Продакшн-пайплайны на основе ИИ",
      subtitle: "Я организую сложные творческие процессы и улучшаю их практичными сочетаниями ИИ, шаблонов, скриптов и повседневных инструментов.",
      intro: "Универсального пайплайна не существует. Каждая система проектируется под конкретную задачу; принцип из пяти этапов остаётся неизменным.",
      steps: { analyze: "Анализ", organize: "Организация", connect: "Связи", optimize: "Оптимизация", deliver: "Результат" },
      actions: { brief: "Понять", workflow: "Спланировать", production: "Собрать", automation: "Автоматизировать", delivery: "Передать" },
      details: {
        analyze: "Задача, цели и ограничения",
        organize: "Понятные этапы и структура процесса",
        connect: "Инструменты, шаблоны и ИИ",
        optimize: "Меньше повторяющейся ручной работы",
        deliver: "Практичный рабочий процесс",
        brief: "Уточнить задачу, аудиторию, форматы и объём контента.",
        workflow: "Определить этапы, инструменты, роли и контроль качества.",
        production: "Создать шаблоны, промпты, референсы и целостную визуальную систему.",
        automation: "Связать ИИ, структурированные данные и пакетное производство для повторяемого результата.",
        delivery: "Передать готовые видео, документацию и систему, которую команда сможет использовать повторно."
      },
      concepts: {
        analyze: "ИИ-ассистенты · Исследование · Брифинг · Карта процесса",
        organize: "Таблицы · Базы данных · Управление проектами",
        connect: "ИИ-системы · Автоматизация · Базы данных · Креативное ПО",
        optimize: "Шаблоны · Пакетное производство · Скрипты · Контроль качества",
        deliver: "Документация · Совместная работа · Управление материалами · Передача"
      },
      toolListLabel: "Типичные инструменты",
      scrollHint: "Прокручивайте, чтобы собрать систему",
      usesIntro: "Один и тот же принцип адаптируется к разным производственным задачам, не заставляя подгонять каждый проект под одну жёсткую схему.",
      uses: {
        ai: { title: "Видеопродакшн с ИИ", body: "Персонажи, сцены, раскадровки и процессы генерации." },
        scale: { title: "Контент в масштабе", body: "Производство на основе шаблонов для большого количества вариантов видео." },
        automation: { title: "Автоматизация под задачу", body: "Связанные инструменты, структурированные данные и повторяемые производственные процессы." }
      }
    },
    about: {
      eyebrow: "Обо мне",
      body: "Я живу недалеко от Парижа и уже шесть лет работаю в видеопроизводстве. Мой опыт объединяет моушн-дизайн, создание фильмов, продакшн с поддержкой ИИ и системы, которые делают сложные проекты понятными и воспроизводимыми."
    },
    contact: {
      eyebrow: "Контакты", title: "Обсудим ваш следующий проект.",
      body: "Для вакансий, фриланс-проектов, сотрудничества и разработки пайплайнов.",
      labels: { email: "Почта", linkedin: "LinkedIn", telegram: "Telegram", phone: "Телефон", upwork: "Upwork", whatsapp: "WhatsApp" },
      upworkPending: "Алекс на Upwork"
    },
    dialog: { loading: "Загрузка видео…", role: "Роль", pipeline: "Пайплайн", year: "Год", yes: "Использован собственный пайплайн" },
    footer: { backToTop: "Наверх ↑" },
    errors: { projects: "Не удалось загрузить список проектов." }
  }
};

const state = {
  language: getInitialLanguage(),
  videos: [],
  videosLoaded: false,
  videoLoadError: false,
  showcaseSelection: { motion: 0, ai: 0 },
  showcaseAnimating: { motion: false, ai: false },
  activeVideo: null,
  activeTrigger: null,
  dialogHistoryPushed: false,
  dialogClosing: false,
  layout: null,
  activeContactLink: null,
  hoveredContactLink: null,
  focusedContactLink: null,
  activePipelineNode: null,
  layoutFrame: 0,
  animationFrame: 0
};

let activeScrubController = null;
let vimeoSdkPromise = null;
let keyframes3D = null;
let heroShowreelController = null;
let headerMenuControllers = [];
const KEYFRAME_EASING = "cubic-bezier(.65,0,.35,1)";

const elements = {
  webglKeyframes: document.querySelector("[data-webgl-keyframes]"),
  header: document.querySelector("[data-header]"),
  headerMenus: [...document.querySelectorAll("[data-header-menu]")],
  cvWidget: document.querySelector("[data-cv-widget]"),
  cvWidgetTrigger: document.querySelector("[data-cv-widget-trigger]"),
  cvWidgetActions: document.querySelector("[data-cv-widget-actions]"),
  hero: document.querySelector("[data-hero]"),
  heroCopy: document.querySelector(".hero-copy"),
  heroRoles: document.querySelector("[data-hero-roles]"),
  heroShowreel: document.querySelector("[data-hero-showreel]"),
  heroShowreelVideo: document.querySelector("[data-hero-showreel-video]"),
  scrollCue: document.querySelector(".scroll-cue"),
  sectionKeyframes: {
    hero: document.querySelector('[data-section-kf="hero"]'),
    motion: document.querySelector('[data-section-kf="motion"]'),
    ai: document.querySelector('[data-section-kf="ai"]'),
    about: document.querySelector('[data-section-kf="about"]'),
    contact: document.querySelector('[data-section-kf="contact"]')
  },
  showcaseSections: {
    motion: document.querySelector('[data-showcase="motion"]'),
    ai: document.querySelector('[data-showcase="ai"]')
  },
  showcaseKeyframes: {
    motion: document.querySelector('[data-showcase-kf="motion"]'),
    ai: document.querySelector('[data-showcase-kf="ai"]')
  },
  aboutSection: document.querySelector("[data-about-section]"),
  contactSection: document.querySelector("#contact"),
  contactKeyframe: document.querySelector("[data-contact-kf]"),
  contactLinks: [...document.querySelectorAll("[data-contact-link]")],
  showcaseStages: {
    motion: document.querySelector('[data-showcase-stage="motion"]'),
    ai: document.querySelector('[data-showcase-stage="ai"]')
  },
  showcaseGalleries: {
    motion: document.querySelector('[data-showcase-gallery="motion"]'),
    ai: document.querySelector('[data-showcase-gallery="ai"]')
  },
  pipelineSection: document.querySelector("[data-pipeline-section]"),
  pipelineStory: document.querySelector("[data-pipeline-story]"),
  pipelineUses: document.querySelector("[data-pipeline-uses]"),
  pipelineUseGrid: document.querySelector("[data-pipeline-use-grid]"),
  pipelineUseCards: [...document.querySelectorAll("[data-pipeline-use-card]")],
  pipelineViewport: document.querySelector(".pipeline-viewport"),
  pipelineTrack: document.querySelector("[data-pipeline-track]"),
  pipelineNodes: [...document.querySelectorAll("[data-pipeline-node]")],
  pipelineConnectors: [...document.querySelectorAll("[data-pipeline-connector]")],
  pipelineDetails: document.querySelector("[data-pipeline-details]"),
  pipelineDetailsConcepts: document.querySelector("[data-pipeline-details-concepts]"),
  pipelineDetailsTools: document.querySelector("[data-pipeline-details-tools]"),
  pipelinePercent: document.querySelector("[data-pipeline-percent]"),
  dialog: document.querySelector("[data-project-dialog]"),
  dialogMedia: document.querySelector("[data-dialog-media]"),
  dialogTitle: document.querySelector("[data-dialog-title]"),
  dialogShort: document.querySelector("[data-dialog-short]"),
  dialogFull: document.querySelector("[data-dialog-full]"),
  dialogRole: document.querySelector("[data-dialog-role]"),
  dialogPipeline: document.querySelector("[data-dialog-pipeline]"),
  dialogPipelineRow: document.querySelector("[data-dialog-pipeline-row]"),
  dialogYear: document.querySelector("[data-dialog-year]"),
  dialogYearRow: document.querySelector("[data-dialog-year-row]"),
  dialogTags: document.querySelector("[data-dialog-tags]"),
  dialogMorph: document.querySelector("[data-dialog-morph]"),
  metaDescription: document.querySelector('meta[name="description"]')
};

function getInitialLanguage() {
  const urlLanguage = new URL(window.location.href).searchParams.get("lang");
  if (LANGUAGES.includes(urlLanguage)) return urlLanguage;

  try {
    const storedLanguage = window.localStorage.getItem("portfolio-language");
    if (LANGUAGES.includes(storedLanguage)) return storedLanguage;
  } catch {
    // Storage can be unavailable in privacy modes. English remains the default.
  }

  return DEFAULT_LANGUAGE;
}

function getCopy(path, language = state.language) {
  return path.split(".").reduce((value, key) => value?.[key], copy[language])
    ?? path.split(".").reduce((value, key) => value?.[key], copy[DEFAULT_LANGUAGE])
    ?? path;
}

function getLocalized(field, language = state.language) {
  if (field == null) return "";
  if (typeof field === "string") return field;
  return field[language] || field[DEFAULT_LANGUAGE] || Object.values(field).find(Boolean) || "";
}

function getVimeoId(url = "") {
  return getVimeoData(url).id;
}

function getVimeoData(url = "") {
  const value = String(url).trim();
  let parsed;

  try {
    parsed = new URL(value);
  } catch {
    parsed = null;
  }

  const id = (parsed?.pathname || value).match(/(\d{6,})/)?.[1]
    || value.match(/(\d{6,})/)?.[1]
    || "";
  const segments = parsed?.pathname.split("/").filter(Boolean) || [];
  const idIndex = segments.indexOf(id);
  const pathHash = idIndex >= 0 ? segments[idIndex + 1] : "";
  const privacyHash = parsed?.searchParams.get("h")
    || (pathHash && !/^\d+$/.test(pathHash) ? pathHash : "")
    || "";

  return { id, privacyHash };
}

function getVimeoEmbedUrl(url) {
  const { id, privacyHash } = getVimeoData(url);
  const params = new URLSearchParams({
    autoplay: "1",
    title: "0",
    byline: "0",
    portrait: "0",
    dnt: "1"
  });
  if (privacyHash) params.set("h", privacyHash);
  return `https://player.vimeo.com/video/${id}?${params}`;
}

function getVimeoScrubUrl(url) {
  const { id, privacyHash } = getVimeoData(url);
  const params = new URLSearchParams({
    autoplay: "1",
    muted: "1",
    controls: "0",
    keyboard: "0",
    title: "0",
    byline: "0",
    portrait: "0",
    transparent: "0",
    dnt: "1"
  });
  if (privacyHash) params.set("h", privacyHash);
  return `https://player.vimeo.com/video/${id}?${params}`;
}

function canUseScrubPreview() {
  const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  return !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    && !connection?.saveData
    && !["slow-2g", "2g"].includes(connection?.effectiveType);
}

function hasHoverScrubInput() {
  return window.matchMedia("(hover: hover) and (pointer: fine)").matches;
}

function loadVimeoPlayerSdk() {
  if (window.Vimeo?.Player) return Promise.resolve(window.Vimeo.Player);
  if (vimeoSdkPromise) return vimeoSdkPromise;

  vimeoSdkPromise = new Promise((resolve, reject) => {
    const existing = document.querySelector('script[src="https://player.vimeo.com/api/player.js"]');
    const script = existing || document.createElement("script");
    let settled = false;
    let timeout = 0;
    const finish = (callback, value) => {
      if (settled) return;
      settled = true;
      window.clearTimeout(timeout);
      callback(value);
    };
    const handleLoad = () => {
      if (window.Vimeo?.Player) finish(resolve, window.Vimeo.Player);
      else {
        script.remove();
        finish(reject, new Error("Vimeo Player SDK did not initialize"));
      }
    };
    script.addEventListener("load", handleLoad, { once: true });
    script.addEventListener("error", () => {
      script.remove();
      finish(reject, new Error("Could not load Vimeo Player SDK"));
    }, { once: true });
    timeout = window.setTimeout(() => {
      script.remove();
      finish(reject, new Error("Vimeo Player SDK timed out"));
    }, 8000);
    if (!existing) {
      script.src = "https://player.vimeo.com/api/player.js";
      script.async = true;
      document.head.append(script);
    }
  }).catch((error) => {
    vimeoSdkPromise = null;
    throw error;
  });

  return vimeoSdkPromise;
}

function withTimeout(promise, duration, message) {
  return new Promise((resolve, reject) => {
    const timeout = window.setTimeout(() => reject(new Error(message)), duration);
    Promise.resolve(promise).then(
      (value) => {
        window.clearTimeout(timeout);
        resolve(value);
      },
      (error) => {
        window.clearTimeout(timeout);
        reject(error);
      }
    );
  });
}

function initHeroShowreel() {
  const shell = elements.heroShowreel;
  const video = elements.heroShowreelVideo;
  const source = video?.dataset.src?.trim() || "";
  if (!shell || !video || !source) return null;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  let observer = null;
  let sourceAssigned = false;
  let inViewport = false;
  let destroyed = false;

  const canPlay = () => !reducedMotion.matches
    && !connection?.saveData
    && !["slow-2g", "2g"].includes(connection?.effectiveType);

  const ensureVideo = () => {
    if (sourceAssigned || destroyed || !canPlay()) return;
    sourceAssigned = true;
    shell.classList.add("is-loading");
    video.src = source;
    video.load();
  };

  const play = () => {
    if (destroyed || document.hidden || !inViewport || !canPlay()) return;
    ensureVideo();
    video.play().catch(() => {
      shell.classList.remove("is-loading", "is-ready");
      shell.classList.add("is-static");
    });
  };

  const pause = () => {
    video.pause();
  };

  const syncPlayback = () => {
    shell.classList.toggle("is-static", !canPlay());
    if (document.hidden || !inViewport || !canPlay()) {
      pause();
      return;
    }
    play();
  };

  const handlePlaying = () => {
    if (destroyed) return;
    shell.classList.remove("is-loading", "is-static");
    shell.classList.add("is-ready");
  };

  const handleWaiting = () => {
    if (!destroyed && sourceAssigned) shell.classList.add("is-loading");
  };

  const handleError = () => {
    shell.classList.remove("is-loading", "is-ready");
    shell.classList.add("is-static");
  };

  video.muted = true;
  video.defaultMuted = true;
  video.addEventListener("playing", handlePlaying);
  video.addEventListener("waiting", handleWaiting);
  video.addEventListener("stalled", handleWaiting);
  video.addEventListener("error", handleError);
  document.addEventListener("visibilitychange", syncPlayback);
  reducedMotion.addEventListener?.("change", syncPlayback);

  if ("IntersectionObserver" in window) {
    observer = new IntersectionObserver((entries) => {
      const entry = entries[0];
      inViewport = Boolean(entry?.isIntersecting && entry.intersectionRatio >= .06);
      syncPlayback();
    }, { rootMargin: "160px 0px", threshold: [0, .06, .24] });
    observer.observe(shell);
  } else {
    inViewport = true;
    syncPlayback();
  }

  return {
    refresh: syncPlayback,
    destroy() {
      destroyed = true;
      observer?.disconnect();
      document.removeEventListener("visibilitychange", syncPlayback);
      reducedMotion.removeEventListener?.("change", syncPlayback);
      video.removeEventListener("playing", handlePlaying);
      video.removeEventListener("waiting", handleWaiting);
      video.removeEventListener("stalled", handleWaiting);
      video.removeEventListener("error", handleError);
      pause();
      video.removeAttribute("src");
      video.load();
      shell.classList.remove("is-loading", "is-ready");
      sourceAssigned = false;
    }
  };
}

function initVimeoShowreel(reel) {
  const shell = elements.heroShowreel;
  const media = shell?.querySelector(".hero-showreel-media");
  const trigger = shell?.querySelector("[data-showreel-trigger]");
  const dialog = document.querySelector("[data-showreel-dialog]");
  const dialogMedia = dialog?.querySelector("[data-showreel-media]");
  const closeButton = dialog?.querySelector("[data-showreel-close]");
  if (!media || !trigger || !dialogMedia || !closeButton) return null;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let inViewport = !("IntersectionObserver" in window);
  let iframe;
  let player;
  let destroyed = false;
  const observer = inViewport ? null : new IntersectionObserver(([entry]) => {
    inViewport = entry.isIntersecting;
    refresh();
  });

  function refresh() {
    if (destroyed) return;
    const shouldPlay = inViewport && !document.hidden && !dialog.open && !reducedMotion.matches
      && !navigator.connection?.saveData;
    if (!shouldPlay) {
      player?.pause().catch(() => {});
      return;
    }
    if (player) {
      player.play().catch(() => {});
      return;
    }
    if (iframe) return;
    iframe = document.createElement("iframe");
    const url = new URL(getVimeoScrubUrl(reel.vimeoUrl));
    url.searchParams.set("autoplay", "0");
    url.searchParams.set("loop", "1");
    iframe.title = "Showreel";
    iframe.tabIndex = -1;
    iframe.allow = "autoplay";
    iframe.className = "hero-showreel-frame";
    iframe.src = url.href;
    loadVimeoPlayerSdk().then((Player) => {
      if (destroyed) return;
      media.append(iframe);
      player = new Player(iframe);
      player.on("playing", () => shell.classList.add("is-ready"));
      player.on("error", () => shell.classList.remove("is-ready"));
      refresh();
    }).catch(() => {});
  }

  function openShowreel() {
    const url = new URL(getVimeoEmbedUrl(reel.vimeoUrl));
    url.searchParams.set("muted", "0");
    const playback = document.createElement("iframe");
    playback.title = "Showreel";
    playback.allow = "autoplay; fullscreen; picture-in-picture";
    playback.allowFullscreen = true;
    playback.src = url.href;
    dialogMedia.replaceChildren(playback);
    dialog.showModal();
    refresh();
  }

  function closeShowreel() {
    dialog.close();
  }

  function handleBackdropClick(event) {
    if (event.target === dialog) closeShowreel();
  }

  function clearShowreel() {
    dialogMedia.replaceChildren();
    refresh();
  }

  trigger.hidden = false;
  trigger.addEventListener("click", openShowreel);
  closeButton.addEventListener("click", closeShowreel);
  dialog.addEventListener("click", handleBackdropClick);
  dialog.addEventListener("close", clearShowreel);
  observer?.observe(shell);
  document.addEventListener("visibilitychange", refresh);
  reducedMotion.addEventListener?.("change", refresh);
  refresh();
  return {
    refresh,
    destroy() {
      destroyed = true;
      observer?.disconnect();
      document.removeEventListener("visibilitychange", refresh);
      reducedMotion.removeEventListener?.("change", refresh);
      trigger.hidden = true;
      trigger.removeEventListener("click", openShowreel);
      closeButton.removeEventListener("click", closeShowreel);
      dialog.removeEventListener("click", handleBackdropClick);
      dialog.removeEventListener("close", clearShowreel);
      if (dialog.open) dialog.close();
      dialogMedia.replaceChildren();
      player?.destroy().catch(() => {});
      iframe?.remove();
      shell.classList.remove("is-ready");
    }
  };
}

function createScrubController(shell, media, video) {
  let player = null;
  let iframe = null;
  let duration = 0;
  let targetRatio = 0;
  let lastAppliedRatio = -1;
  let lastSeekAt = 0;
  let seekTimer = 0;
  let seeking = false;
  let seekFailures = 0;
  let activating = false;
  let retryAfter = 0;
  let destroyed = false;
  let activationId = 0;
  let primeObserver = null;

  function deactivate() {
    activationId += 1;
    activating = false;
    window.clearTimeout(seekTimer);
    seekTimer = 0;
    player?.destroy?.().catch(() => {});
    iframe?.remove();
    player = null;
    iframe = null;
    duration = 0;
    seeking = false;
    seekFailures = 0;
    lastAppliedRatio = -1;
    shell.classList.remove("is-scrub-loading", "is-scrub-ready", "has-scrub-frame", "is-scrub-unavailable");
    if (activeScrubController === controller) activeScrubController = null;
  }

  const controller = {
    shell,
    async activate({ passive = false } = {}) {
      if (destroyed || Date.now() < retryAfter || player || activating || !canUseScrubPreview()) return;
      if (passive
        && activeScrubController
        && activeScrubController !== controller
        && activeScrubController.shell.matches(":hover")) return;
      activating = true;
      const currentActivation = ++activationId;
      if (activeScrubController && activeScrubController !== controller) activeScrubController.deactivate();
      activeScrubController = controller;
      shell.classList.remove("is-scrub-unavailable");
      shell.classList.add("is-scrub-loading");
      let activationIframe = null;
      let activationPlayer = null;
      const isActivationCurrent = () => !destroyed
        && currentActivation === activationId
        && (!activationPlayer || player === activationPlayer);

      try {
        const Player = await loadVimeoPlayerSdk();
        if (!isActivationCurrent()) return;
        activationIframe = document.createElement("iframe");
        activationIframe.className = "scrub-player";
        activationIframe.src = getVimeoScrubUrl(video.vimeoUrl);
        activationIframe.title = `${getLocalized(video.title)} preview`;
        activationIframe.tabIndex = -1;
        activationIframe.setAttribute("aria-hidden", "true");
        activationIframe.allow = "autoplay; fullscreen; picture-in-picture";
        media.append(activationIframe);
        iframe = activationIframe;
        activationPlayer = new Player(activationIframe);
        player = activationPlayer;
        await withTimeout(activationPlayer.ready(), 9000, "Vimeo preview timed out");
        if (!isActivationCurrent()) return;
        await withTimeout(activationPlayer.setVolume(0), 3000, "Vimeo mute timed out");
        if (!isActivationCurrent()) return;
        const initialDuration = await withTimeout(activationPlayer.getDuration(), 5000, "Vimeo duration timed out");
        if (!isActivationCurrent()) return;
        const warmupPlay = Promise.resolve().then(() => activationPlayer.play());
        void warmupPlay.finally(() => activationPlayer.pause().catch(() => {})).catch(() => {});
        try {
          await withTimeout(warmupPlay, 4000, "Vimeo preview warm-up timed out");
        } catch {
          // Muted autoplay can still be declined; seeking remains available.
        }
        if (!isActivationCurrent()) return;
        try {
          await withTimeout(activationPlayer.pause(), 3000, "Vimeo pause timed out");
        } catch {
          // A failed warm-up should not make the preview unusable.
        }
        if (!isActivationCurrent()) return;
        const refreshedDuration = await withTimeout(activationPlayer.getDuration(), 5000, "Vimeo duration refresh timed out");
        if (!isActivationCurrent()) return;
        const resolvedDuration = Number(refreshedDuration) || Number(initialDuration) || 0;
        if (!resolvedDuration) throw new Error("Vimeo preview duration is unavailable");
        duration = resolvedDuration;
        shell.classList.remove("is-scrub-loading");
        shell.classList.add("is-scrub-ready");
        activating = false;
        queueSeek();
      } catch (error) {
        if (!isActivationCurrent()) {
          activationPlayer?.destroy?.().catch(() => {});
          activationIframe?.remove();
          return;
        }
        console.warn("Vimeo scrub preview is unavailable:", error);
        shell.classList.remove("is-scrub-loading", "is-scrub-ready");
        shell.classList.add("is-scrub-unavailable");
        activationPlayer?.destroy?.().catch(() => {});
        activationIframe?.remove();
        if (player === activationPlayer) player = null;
        if (iframe === activationIframe) iframe = null;
        activating = false;
        retryAfter = Date.now() + 3500;
        if (activeScrubController === controller) activeScrubController = null;
      }
    },
    deactivate,
    destroy() {
      if (destroyed) return;
      destroyed = true;
      primeObserver?.disconnect();
      deactivate();
    }
  };

  async function applySeek() {
    seekTimer = 0;
    if (destroyed || !player || !duration || seeking) return;
    const seekActivation = activationId;
    const seekPlayer = player;
    const isCurrent = () => !destroyed && activationId === seekActivation && player === seekPlayer;
    seeking = true;
    const ratio = targetRatio;
    lastSeekAt = performance.now();
    try {
      const seekTime = Math.min(clamp(ratio, .005, .995) * duration, Math.max(0, duration - .06));
      await withTimeout(seekPlayer.setCurrentTime(seekTime), 2500, "Vimeo seek timed out");
      if (!isCurrent()) return;
      try {
        await withTimeout(seekPlayer.pause(), 1400, "Vimeo preview pause timed out");
      } catch {
        // The requested frame can still be shown if Vimeo already paused itself.
      }
      if (!isCurrent()) return;
      lastAppliedRatio = ratio;
      seekFailures = 0;
      shell.classList.add("has-scrub-frame");
    } catch (error) {
      if (!isCurrent()) return;
      shell.classList.remove("has-scrub-frame");
      seekFailures += 1;
      if (seekFailures === 1) console.warn(`Vimeo scrub seek failed for ${getVimeoId(video.vimeoUrl)}:`, error);
      if (seekFailures < 3) {
        const recoveryPlay = Promise.resolve().then(() => seekPlayer.play());
        void recoveryPlay.finally(() => seekPlayer.pause().catch(() => {})).catch(() => {});
        try {
          await withTimeout(recoveryPlay, 1800, "Vimeo preview recovery timed out");
        } catch {
          // A later pointer move can still retry the requested frame.
        }
        if (!isCurrent()) return;
        try {
          await withTimeout(seekPlayer.pause(), 1400, "Vimeo preview recovery pause timed out");
        } catch {
          // The recovery play promise also pauses itself if it resolves late.
        }
        if (!isCurrent()) return;
      } else {
        lastAppliedRatio = ratio;
      }
    } finally {
      if (!isCurrent()) return;
      seeking = false;
      if (!destroyed && Math.abs(targetRatio - lastAppliedRatio) > .006) {
        if (seekFailures > 0 && seekFailures < 3) {
          seekTimer = window.setTimeout(applySeek, 260 * seekFailures);
        } else {
          queueSeek();
        }
      }
    }
  }

  function queueSeek() {
    if (destroyed || !player || !duration || seeking || seekTimer) return;
    const delay = Math.max(0, 135 - (performance.now() - lastSeekAt));
    seekTimer = window.setTimeout(applySeek, delay);
  }

  const updateTarget = (event) => {
    if (event.pointerType && !["mouse", "pen"].includes(event.pointerType)) return;
    const rect = shell.getBoundingClientRect();
    targetRatio = clamp((event.clientX - rect.left) / Math.max(1, rect.width));
    shell.style.setProperty("--scrub-progress", String(targetRatio));
    if (!player) controller.activate();
    else queueSeek();
  };

  shell.addEventListener("pointerenter", (event) => {
    if (event.pointerType && !["mouse", "pen"].includes(event.pointerType)) return;
    updateTarget(event);
    controller.activate();
  });
  shell.addEventListener("pointermove", updateTarget);

  if ("IntersectionObserver" in window
    && canUseScrubPreview()
    && hasHoverScrubInput()) {
    primeObserver = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      primeObserver?.disconnect();
      primeObserver = null;
      controller.activate({ passive: true });
    }, { rootMargin: "320px 0px" });
    primeObserver.observe(shell);
  }
  return controller;
}

function setLanguage(language, { updateUrl = true } = {}) {
  if (!LANGUAGES.includes(language)) return;
  state.language = language;
  document.documentElement.lang = language;
  document.title = getCopy("meta.title");
  if (elements.metaDescription) elements.metaDescription.content = getCopy("meta.description");

  document.querySelectorAll("[data-i18n]").forEach((node) => {
    node.textContent = getCopy(node.dataset.i18n);
  });

  document.querySelectorAll("[data-i18n-aria]").forEach((node) => {
    node.setAttribute("aria-label", getCopy(node.dataset.i18nAria));
  });

  refreshHeaderMenuLabels();
  if (elements.cvWidgetTrigger) {
    const cvOpen = elements.cvWidgetTrigger.getAttribute("aria-expanded") === "true";
    elements.cvWidgetTrigger.setAttribute("aria-label", getCopy(cvOpen ? "cv.toggleClose" : "cv.toggleOpen"));
  }

  document.querySelectorAll("[data-language]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.language === language));
  });

  refreshPipelineDetails();

  if (updateUrl) {
    const url = new URL(window.location.href);
    if (language === DEFAULT_LANGUAGE) url.searchParams.delete("lang");
    else url.searchParams.set("lang", language);
    window.history.replaceState(window.history.state, "", `${url.pathname}${url.search}${url.hash}`);
  }

  try {
    window.localStorage.setItem("portfolio-language", language);
  } catch {
    // The selected language still works for the current page view.
  }

  renderShowcases();
  if (state.activeVideo) fillDialog(state.activeVideo, { reloadVideo: false });
  requestScrollUpdate();
}

function labelForTechnique(value) {
  return getCopy(`filters.${value}`);
}

function labelForFormat(value) {
  return getCopy(`filters.${value}`);
}

function getVideoTechniques(video) {
  if (Array.isArray(video.techniques)) return [...new Set(video.techniques.filter(Boolean))];
  if (video.technique === "hybrid") return ["motion", "ai"];
  return video.technique ? [video.technique] : [];
}

function makeTag(label, className = "") {
  const tag = document.createElement("span");
  tag.className = `tag ${className}`.trim();
  tag.textContent = label;
  return tag;
}

function makeKeyframeIcon(points = DIAMOND_POINTS) {
  const namespace = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(namespace, "svg");
  svg.setAttribute("viewBox", "0 0 100 100");
  svg.setAttribute("aria-hidden", "true");
  const path = document.createElementNS(namespace, "path");
  path.setAttribute("d", pointsToPath(points));
  svg.append(path);
  return svg;
}

function spinRigidIcon(icon, direction = 1, duration = 540) {
  if (!icon || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return null;
  return icon.animate([
    { transform: "rotateX(0deg) rotateY(0deg) rotateZ(0deg) translateZ(0)" },
    { transform: `rotateX(${-14 * direction}deg) rotateY(${190 * direction}deg) rotateZ(${18 * direction}deg) translateZ(10px)`, offset: .55 },
    { transform: `rotateX(0deg) rotateY(${360 * direction}deg) rotateZ(0deg) translateZ(0)` }
  ], { duration, easing: KEYFRAME_EASING });
}

function bindMorphHover(button) {
  button.classList.add("rigid-control");
}

function runMorphAction(button, path, callback) {
  if (morphLocks.has(button)) return;
  morphLocks.add(button);
  button.disabled = true;
  button.classList.add("is-rigid-active");
  spinRigidIcon(path?.closest("svg") || button.querySelector("svg"), 1, 360);

  const finish = () => {
    morphLocks.delete(button);
    button.disabled = false;
    button.classList.remove("is-rigid-active");
    callback();
  };

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) finish();
  else window.setTimeout(finish, 300);
}

function kickShowcaseKeyframe(technique) {
  const keyframe = elements.showcaseKeyframes[technique];
  if (!keyframe || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const upper = keyframe.querySelector(".kf-piece-top .kf-articulation");
  const lower = keyframe.querySelector(".kf-piece-bottom .kf-articulation");
  if (!upper || !lower) return;
  const direction = technique === "ai" ? -1 : 1;
  const travel = Math.min(22, keyframe.offsetWidth * .12);
  [upper, lower].forEach((piece) => piece.getAnimations().forEach((animation) => animation.cancel()));
  upper.animate([
    { transform: "translate3d(0,0,0) rotateX(0deg) rotateY(0deg)" },
    { transform: `translate3d(${-travel}px,0,16px) rotateX(${-11 * direction}deg) rotateY(${170 * direction}deg)`, offset: .52 },
    { transform: `translate3d(0,0,0) rotateX(0deg) rotateY(${360 * direction}deg)` }
  ], { duration: 820, easing: KEYFRAME_EASING });
  lower.animate([
    { transform: "translate3d(0,0,0) rotateX(0deg) rotateY(0deg)" },
    { transform: `translate3d(${travel}px,0,-12px) rotateX(${11 * direction}deg) rotateY(${-170 * direction}deg)`, offset: .52 },
    { transform: `translate3d(0,0,0) rotateX(0deg) rotateY(${-360 * direction}deg)` }
  ], { duration: 820, easing: KEYFRAME_EASING });
}

function setShowcaseBusy(technique, busy) {
  const gallery = elements.showcaseGalleries[technique];
  if (!gallery) return;
  gallery.setAttribute("aria-busy", String(busy));
  gallery.querySelectorAll("button").forEach((item) => {
    item.disabled = busy || item.getAttribute("aria-pressed") === "true";
  });
}

function selectShowcaseVideo(technique, index, button, icon) {
  if (!keyframes3D) {
    kickShowcaseKeyframe(technique);
    runMorphAction(button, icon, () => {
      state.showcaseSelection[technique] = index;
      renderShowcase(technique);
    });
    return;
  }

  if (state.showcaseAnimating[technique]) return;
  state.showcaseAnimating[technique] = true;
  setShowcaseBusy(technique, true);
  button.disabled = true;
  button.classList.add("is-rigid-active");
  spinRigidIcon(icon?.closest("svg") || button.querySelector("svg"), 1, 520);

  const started = keyframes3D.playWorks(technique, {
    onMidpoint: () => {
      state.showcaseSelection[technique] = index;
      renderShowcase(technique);
      requestAnimationFrame(measureLayout);
    },
    onComplete: () => {
      state.showcaseAnimating[technique] = false;
      setShowcaseBusy(technique, false);
    }
  });

  if (!started) {
    state.showcaseAnimating[technique] = false;
    setShowcaseBusy(technique, false);
    button.disabled = false;
    button.classList.remove("is-rigid-active");
    kickShowcaseKeyframe(technique);
    runMorphAction(button, icon, () => {
      state.showcaseSelection[technique] = index;
      renderShowcase(technique);
    });
  }
}

function getTechniqueVideos(technique) {
  const videos = state.videos
    .filter((video) => video.published !== false)
    .filter((video) => getVideoTechniques(video).includes(technique));
  return [...videos.filter((video) => video.featured), ...videos.filter((video) => !video.featured)];
}

function createShowcaseFeature(video, technique) {
  const vimeoId = getVimeoId(video.vimeoUrl);
  const feature = document.createElement("div");
  feature.className = "showcase-feature";

  const preview = document.createElement("div");
  preview.className = "showcase-preview-shell";
  preview.dataset.videoId = vimeoId;
  const [ratioWidth, ratioHeight] = String(video.aspectRatio || "16:9").split(":");
  preview.style.setProperty("--project-ratio", `${Number(ratioWidth) || 16} / ${Number(ratioHeight) || 9}`);
  if (Number(ratioHeight) > Number(ratioWidth)) preview.classList.add("is-portrait");
  else if (Number(ratioHeight) === Number(ratioWidth)) preview.classList.add("is-square");

  const media = document.createElement("span");
  media.className = "scrub-media";
  const image = document.createElement("img");
  image.src = video.thumbnail || `https://vumbnail.com/${vimeoId}.jpg`;
  image.alt = "";
  image.loading = technique === "motion" ? "eager" : "lazy";
  image.decoding = "async";
  image.addEventListener("error", () => image.remove(), { once: true });
  media.append(image);

  const action = document.createElement("button");
  action.type = "button";
  action.className = "showcase-preview-action";
  action.setAttribute("aria-label", `${getCopy("work.playProject")}: ${getLocalized(video.title)}`);

  const play = document.createElement("span");
  play.className = "play-control";
  const playIcon = makeKeyframeIcon();
  play.append(playIcon);
  action.append(play);

  const scrubHint = document.createElement("span");
  scrubHint.className = "scrub-hint";
  scrubHint.setAttribute("aria-hidden", "true");
  scrubHint.textContent = getCopy("work.scrubHint");
  const scrubProgress = document.createElement("span");
  scrubProgress.className = "scrub-progress";
  scrubProgress.setAttribute("aria-hidden", "true");
  scrubProgress.append(document.createElement("i"));
  preview.append(media, action, scrubHint, scrubProgress);

  const scrubController = createScrubController(preview, media, video);
  scrubControllers.set(preview, scrubController);
  bindMorphHover(action, playIcon.querySelector("path"));
  action.addEventListener("click", () => {
    scrubController.deactivate();
    runMorphAction(action, playIcon.querySelector("path"), () => openDialog(video, action));
  });

  const info = document.createElement("article");
  info.className = "showcase-copy";
  const tags = document.createElement("span");
  tags.className = "project-tags";
  tags.append(...getVideoTechniques(video).map((technique) => makeTag(labelForTechnique(technique), "tag-technique")));
  if (video.format) tags.append(makeTag(labelForFormat(video.format), "tag-format"));
  if (video.pipeline) tags.append(makeTag(getCopy("filters.pipeline"), "tag-pipeline"));

  const title = document.createElement("h4");
  title.className = "showcase-title";
  title.textContent = getLocalized(video.title);

  const description = document.createElement("span");
  description.className = "showcase-description";
  description.textContent = getLocalized(video.shortDescription);

  const fullDescription = document.createElement("p");
  fullDescription.className = "showcase-full-description";
  fullDescription.textContent = getLocalized(video.fullDescription);

  const meta = document.createElement("p");
  meta.className = "showcase-meta";
  meta.textContent = `${getCopy("dialog.role")}: ${getLocalized(video.role)}${video.year ? ` · ${video.year}` : ""}`;

  const details = document.createElement("button");
  details.type = "button";
  details.className = "morph-action";
  const detailsIcon = makeKeyframeIcon();
  const detailsLabel = document.createElement("span");
  detailsLabel.textContent = getCopy("work.viewDetails");
  details.append(detailsIcon, detailsLabel);
  details.addEventListener("click", () => runMorphAction(details, detailsIcon.querySelector("path"), () => openDialog(video, details)));
  bindMorphHover(details, detailsIcon.querySelector("path"));

  info.append(tags, title, description, fullDescription, meta, details);
  feature.append(preview, info);
  return feature;
}

function createGalleryItem(video, index, active, technique) {
  const vimeoId = getVimeoId(video.vimeoUrl);
  const button = document.createElement("button");
  button.type = "button";
  button.className = `gallery-item${active ? " is-active" : ""}`;
  button.disabled = active;
  button.setAttribute("aria-pressed", String(active));
  button.setAttribute("aria-label", `${getCopy("work.openProject")}: ${getLocalized(video.title)}`);

  const thumb = document.createElement("span");
  thumb.className = "gallery-thumb";
  const image = document.createElement("img");
  image.src = video.thumbnail || `https://vumbnail.com/${vimeoId}.jpg`;
  image.alt = "";
  image.loading = "lazy";
  image.decoding = "async";
  image.addEventListener("error", () => image.remove(), { once: true });
  thumb.append(image);

  const number = document.createElement("small");
  number.textContent = String(index + 1).padStart(2, "0");
  const title = document.createElement("span");
  title.textContent = getLocalized(video.title);
  const icon = makeKeyframeIcon(active ? HOURGLASS_POINTS : DIAMOND_POINTS);
  icon.classList.add("gallery-keyframe");
  button.append(thumb, number, title, icon);

  if (!active) {
    bindMorphHover(button, icon.querySelector("path"));
    button.addEventListener("click", () => {
      selectShowcaseVideo(technique, index, button, icon.querySelector("path"));
    });
  }
  return button;
}

function renderShowcase(technique) {
  const stage = elements.showcaseStages[technique];
  const gallery = elements.showcaseGalleries[technique];
  if (!stage || !gallery) return;
  stage.querySelectorAll(".showcase-preview-shell").forEach((shell) => scrubControllers.get(shell)?.destroy());
  if (!state.videosLoaded) {
    stage.replaceChildren();
    gallery.replaceChildren();
    stage.setAttribute("aria-busy", "true");
    return;
  }

  const videos = getTechniqueVideos(technique);
  if (state.videoLoadError || !videos.length) {
    const message = document.createElement("p");
    message.className = "showcase-empty";
    message.textContent = state.videoLoadError ? getCopy("errors.projects") : getCopy("work.emptySection");
    stage.replaceChildren(message);
    gallery.replaceChildren();
    stage.setAttribute("aria-busy", "false");
    return;
  }

  const selected = clamp(state.showcaseSelection[technique] || 0, 0, videos.length - 1);
  state.showcaseSelection[technique] = selected;
  stage.replaceChildren(createShowcaseFeature(videos[selected], technique));
  gallery.replaceChildren(...videos.map((video, index) => createGalleryItem(video, index, index === selected, technique)));
  stage.setAttribute("aria-busy", "false");
  setShowcaseBusy(technique, state.showcaseAnimating[technique]);
}

function renderShowcases() {
  renderShowcase("motion");
  renderShowcase("ai");
  requestAnimationFrame(measureLayout);
}

function fillDialog(video, { reloadVideo = true } = {}) {
  const vimeoId = getVimeoId(video.vimeoUrl);
  elements.dialogTitle.textContent = getLocalized(video.title);
  elements.dialogShort.textContent = getLocalized(video.shortDescription);
  elements.dialogFull.textContent = getLocalized(video.fullDescription);
  elements.dialogRole.textContent = getLocalized(video.role);
  elements.dialogYear.textContent = video.year || "";
  elements.dialogYearRow.hidden = !video.year;

  elements.dialogTags.replaceChildren(
    ...getVideoTechniques(video).map((technique) => makeTag(labelForTechnique(technique), "tag-technique")),
    ...(video.format ? [makeTag(labelForFormat(video.format), "tag-format")] : []),
    ...(video.pipeline ? [makeTag(getCopy("filters.pipeline"), "tag-pipeline")] : [])
  );

  const pipelineNote = getLocalized(video.pipelineNote);
  elements.dialogPipeline.textContent = pipelineNote || getCopy("dialog.yes");
  elements.dialogPipelineRow.hidden = !video.pipeline;

  if (reloadVideo) {
    const loading = document.createElement("div");
    loading.className = "video-loading";
    loading.textContent = getCopy("dialog.loading");
    const iframe = document.createElement("iframe");
    iframe.src = getVimeoEmbedUrl(video.vimeoUrl);
    iframe.title = getLocalized(video.title);
    iframe.allow = "autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share";
    iframe.setAttribute("allowfullscreen", "");
    iframe.addEventListener("load", () => loading.remove(), { once: true });
    elements.dialogMedia.replaceChildren(loading, iframe);
  }
}

function openDialog(video, trigger, { fromHistory = false } = {}) {
  if (!video || !elements.dialog) return;
  state.dialogClosing = false;
  state.activeVideo = video;
  state.activeTrigger = trigger || state.activeTrigger;
  fillDialog(video);

  if (!elements.dialog.open) elements.dialog.showModal();
  document.body.classList.add("dialog-open");
  requestAnimationFrame(measureLayout);
  spinRigidIcon(elements.dialogMorph?.closest("svg"), 1, 520);

  if (!fromHistory) {
    const vimeoId = getVimeoId(video.vimeoUrl);
    const url = new URL(window.location.href);
    url.hash = `project-${vimeoId}`;
    window.history.pushState({ project: vimeoId }, "", `${url.pathname}${url.search}${url.hash}`);
    state.dialogHistoryPushed = true;
  } else {
    state.dialogHistoryPushed = false;
  }
}

function requestDialogClose() {
  if (!elements.dialog.open || state.dialogClosing) return;
  state.dialogClosing = true;
  spinRigidIcon(elements.dialogMorph?.closest("svg"), -1, 300);

  const finish = () => {
    if (state.dialogHistoryPushed) {
      window.history.back();
    } else {
      const url = new URL(window.location.href);
      url.hash = "";
      window.history.replaceState(null, "", `${url.pathname}${url.search}`);
      closeDialog();
    }
  };

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) finish();
  else window.setTimeout(finish, 230);
}

function closeDialog({ restoreFocus = true } = {}) {
  if (!elements.dialog.open) return;
  elements.dialog.close();
  elements.dialogMedia.replaceChildren();
  document.body.classList.remove("dialog-open");
  requestAnimationFrame(measureLayout);
  state.activeVideo = null;
  state.dialogHistoryPushed = false;
  state.dialogClosing = false;

  if (restoreFocus && state.activeTrigger?.isConnected) state.activeTrigger.focus({ preventScroll: true });
  state.activeTrigger = null;
}

function pointsToPath(points) {
  return `${points.map(([x, y], index) => `${index ? "L" : "M"}${x.toFixed(2)} ${y.toFixed(2)}`).join(" ")} Z`;
}

function smoothstep(value) {
  const progress = clamp(value);
  return progress * progress * (3 - 2 * progress);
}

function easeInOutCubic(value) {
  const progress = clamp(value);
  return progress < .5
    ? 4 * progress * progress * progress
    : 1 - Math.pow(-2 * progress + 2, 3) / 2;
}

function animationPhase(progress, start = 0, end = 1) {
  if (end <= start) return progress >= end ? 1 : 0;
  return easeInOutCubic(clamp((progress - start) / (end - start)));
}

function clamp(value, min = 0, max = 1) {
  return Math.min(max, Math.max(min, value));
}

function documentTop(element) {
  return element ? element.getBoundingClientRect().top + window.scrollY : 0;
}

function documentOffsetTop(element) {
  let top = 0;
  let node = element;
  while (node) {
    top += node.offsetTop || 0;
    node = node.offsetParent;
  }
  return top;
}

function setStyleVariables(element, variables) {
  if (!element) return;
  Object.entries(variables).forEach(([name, value]) => {
    const nextValue = String(value);
    if (element.style.getPropertyValue(name) !== nextValue) {
      element.style.setProperty(name, nextValue);
    }
  });
}

function elementEntranceProgress(element) {
  if (!element) return 0;
  const rect = element.getBoundingClientRect();
  return entranceProgress(rect.top, rect.height);
}

function entranceProgress(top, height) {
  const start = window.innerHeight * .9;
  const distance = Math.max(window.innerHeight * .7, Math.min(height + window.innerHeight * .35, window.innerHeight * 1.35));
  return clamp((start - top) / distance);
}

function updateHeroMotion(scrollY, reducedMotion) {
  if (!elements.hero || !elements.sectionKeyframes.hero) return;
  const range = Math.max(1, (state.layout?.heroHeight || elements.hero.offsetHeight) - window.innerHeight);
  const rawProgress = reducedMotion ? 1 : clamp(scrollY / range);
  const progress = reducedMotion ? 1 : easeInOutCubic(rawProgress);
  const turn = reducedMotion ? 0 : animationPhase(rawProgress, .02, .5);
  const split = animationPhase(rawProgress, .48, .84);
  const links = reducedMotion ? 1 : animationPhase(rawProgress, .69, .84);
  const keyframeWidth = state.layout?.heroKeyframeWidth
    || elements.sectionKeyframes.hero.offsetWidth
    || window.innerWidth;
  const compact = window.matchMedia("(max-width: 820px)").matches;
  const rolesWidth = state.layout?.heroRolesWidth || elements.heroRoles?.offsetWidth || 0;
  const naturalSeparation = keyframeWidth * (compact ? .3 : .27);
  const clearSeparation = (rolesWidth + (compact ? 12 : 20)) / 2;
  const separation = Math.min(Math.max(naturalSeparation, clearSeparation), compact ? 98 : 140) * split;

  if (keyframes3D) {
    keyframes3D.setHeroPose({
      turn: Math.PI * 2 * turn,
      splitPixels: separation
    });
  } else {
    setStyleVariables(elements.sectionKeyframes.hero, {
      "--kf-spin-x": compact ? "-3deg" : "-5deg",
      "--kf-spin-y": compact ? "5deg" : "8deg",
      "--kf-spin-z": "0deg",
      "--kf-lift": "0px",
      "--kf-left-x": `${-separation}px`,
      "--kf-right-x": `${separation}px`,
      "--kf-left-z": "0px",
      "--kf-right-z": "0px",
      "--kf-left-ry": "0deg",
      "--kf-right-ry": "0deg"
    });
  }
  setStyleVariables(elements.hero, {
    "--hero-copy-y": `${-18 * progress}px`,
    "--hero-copy-scale": String(1 - progress * .025),
    "--hero-copy-opacity": String(1 - progress * .16),
    "--hero-links-opacity": String(links),
    "--hero-links-y": `${(1 - links) * 14}px`,
    "--scroll-cue-opacity": String(clamp(1 - progress * 1.8)),
    "--scroll-cue-y": `${progress * 12}px`
  });
  elements.heroRoles?.classList.toggle("is-links-visible", links > .04 || reducedMotion);
}

function updateShowcaseKeyframes(reducedMotion) {
  if (keyframes3D) return;
  ["motion", "ai"].forEach((technique) => {
    const keyframe = elements.showcaseKeyframes[technique];
    if (!keyframe) return;
    const progress = reducedMotion ? 1 : elementEntranceProgress(keyframe);
    const direction = technique === "ai" ? -1 : 1;
    const open = animationPhase(progress, .12, .84);
    const turn = animationPhase(progress, 0, .86);
    const depth = Math.sin(Math.PI * turn);
    const travel = Math.min(24, keyframe.offsetWidth * .13) * open;
    setStyleVariables(keyframe, {
      "--kf-spin-x": `${-5 * depth}deg`,
      "--kf-spin-y": `${10 * direction * depth}deg`,
      "--kf-spin-z": "0deg",
      "--kf-lift": `${depth * 6}px`,
      "--kf-top-x": `${-travel}px`,
      "--kf-bottom-x": `${travel}px`,
      "--kf-top-z": `${8 * depth}px`,
      "--kf-bottom-z": `${-8 * depth}px`,
      "--kf-top-rx": `${-7 * direction * depth}deg`,
      "--kf-bottom-rx": `${7 * direction * depth}deg`,
      "--kf-top-ry": `${18 * direction * depth}deg`,
      "--kf-bottom-ry": `${-18 * direction * depth}deg`
    });
  });
}

function updateAboutKeyframe(reducedMotion) {
  const keyframe = elements.sectionKeyframes.about;
  if (!keyframe) return;
  const cachedTop = state.layout?.about;
  const progress = reducedMotion
    ? 1
    : keyframes3D && Number.isFinite(cachedTop)
      ? entranceProgress(cachedTop - window.scrollY, state.layout.aboutHeight)
      : elementEntranceProgress(keyframe);

  if (keyframes3D) {
    keyframes3D.setAboutPose(progress);
    return;
  }

  const spin = animationPhase(progress, 0, .52);
  const morph = animationPhase(progress, .18, .72);
  const butterfly = animationPhase(progress, .66, 1);
  const depth = Math.sin(Math.PI * morph);
  setStyleVariables(keyframe, {
    "--kf-spin-x": `${-7 * depth}deg`,
    "--kf-spin-y": `${180 * spin}deg`,
    "--kf-spin-z": `${90 * butterfly}deg`,
    "--kf-lift": `${depth * 12}px`,
    "--kf-left-y": `${44 * morph}%`,
    "--kf-right-y": `${-44 * morph}%`,
    "--kf-left-z": `${8 * depth}px`,
    "--kf-right-z": `${-8 * depth}px`,
    "--kf-left-ry": `${-22 * depth}deg`,
    "--kf-right-ry": `${22 * depth}deg`,
    "--kf-left-rz": `${90 * morph}deg`,
    "--kf-right-rz": `${90 * morph}deg`
  });
}

function updateContactKeyframe(reducedMotion) {
  const keyframe = elements.contactKeyframe;
  if (!keyframe) return;
  const cachedTop = state.layout?.contact;
  const progress = reducedMotion
    ? 1
    : keyframes3D && Number.isFinite(cachedTop)
      ? entranceProgress(cachedTop - window.scrollY, state.layout.contactHeight)
      : elementEntranceProgress(keyframe);
  const close = animationPhase(progress, .08, .84);

  if (keyframes3D) {
    keyframes3D.setContactPose(close);
    return;
  }

  const depth = Math.sin(Math.PI * close);
  const gap = 42 * (1 - close);
  setStyleVariables(keyframe, {
    "--kf-spin-x": `${-6 * depth}deg`,
    "--kf-spin-y": `${14 * depth}deg`,
    "--kf-spin-z": "0deg",
    "--kf-lift": `${depth * 8}px`,
    "--kf-top-y": `${-(44 + gap)}%`,
    "--kf-bottom-y": `${44 + gap}%`,
    "--kf-top-z": `${5 * depth}px`,
    "--kf-bottom-z": `${-5 * depth}px`,
    "--kf-top-rx": `${-8 * depth}deg`,
    "--kf-bottom-rx": `${8 * depth}deg`
  });
}

function updateContactPointer(link = state.activeContactLink) {
  const keyframe = elements.contactKeyframe;
  if (!keyframe || !link?.isConnected) {
    keyframes3D?.setContactLink(null);
    keyframe?.classList.remove("is-pointing");
    return;
  }

  if (keyframes3D) {
    keyframes3D.setContactLink(link);
    keyframe.classList.remove("is-pointing");
    return;
  }

  const keyframeRect = keyframe.getBoundingClientRect();
  const linkRect = link.getBoundingClientRect();
  const dx = linkRect.left + linkRect.width / 2 - (keyframeRect.left + keyframeRect.width / 2);
  const dy = linkRect.top + linkRect.height / 2 - (keyframeRect.top + keyframeRect.height / 2);
  const angle = Math.atan2(dy, dx);
  setStyleVariables(keyframe, {
    "--pointer-angle": `${angle * 180 / Math.PI - 90}deg`,
    "--pointer-x": `${Math.cos(angle) * 28}px`,
    "--pointer-y": `${Math.sin(angle) * 28}px`,
    "--pointer-z": "18px"
  });
  keyframe.classList.add("is-pointing");
}

function measureLayout() {
  placePipelineDetails(state.activePipelineNode);

  state.layout = {
    heroHeight: elements.hero?.offsetHeight || 0,
    heroKeyframeWidth: elements.sectionKeyframes.hero?.offsetWidth || 0,
    heroRolesWidth: elements.heroRoles?.offsetWidth || 0,
    pipeline: documentOffsetTop(elements.pipelineStory || elements.pipelineSection),
    pipelineHeight: elements.pipelineStory?.offsetHeight || elements.pipelineSection?.offsetHeight || 0,
    pipelineTrackWidth: elements.pipelineTrack?.clientWidth || 0,
    pipelineNodeTops: elements.pipelineNodes.map(documentOffsetTop),
    uses: documentOffsetTop(elements.pipelineUses),
    useGrid: documentOffsetTop(elements.pipelineUseGrid),
    about: documentOffsetTop(elements.sectionKeyframes.about),
    aboutHeight: elements.sectionKeyframes.about?.offsetHeight || 0,
    contact: documentOffsetTop(elements.contactKeyframe),
    contactHeight: elements.contactKeyframe?.offsetHeight || 0
  };
  keyframes3D?.refreshLayout();
  updateContactPointer();
  requestScrollUpdate();
}

function requestLayoutMeasure() {
  if (state.layoutFrame) return;
  state.layoutFrame = requestAnimationFrame(() => {
    state.layoutFrame = 0;
    measureLayout();
  });
}

function updatePipelineMotion(scrollY, reducedMotion) {
  if (!elements.pipelineSection || !elements.pipelineStory || !elements.pipelineTrack) return;
  const compact = window.matchMedia("(max-width: 820px), (pointer: coarse)").matches;
  const sectionTop = state.layout?.pipeline ?? documentTop(elements.pipelineStory);
  const sectionHeight = state.layout?.pipelineHeight || elements.pipelineStory.offsetHeight;
  const range = Math.max(1, sectionHeight - window.innerHeight);
  const desktopProgress = clamp((scrollY - sectionTop) / range);
  const compactEntries = compact && !reducedMotion
    ? elements.pipelineNodes.map((node, index) => {
      const nodeTop = state.layout?.pipelineNodeTops?.[index] ?? documentOffsetTop(node);
      return clamp((scrollY + window.innerHeight * .8 - nodeTop) / (window.innerHeight * .3));
    })
    : [];
  const compactProgress = compactEntries.length
    ? compactEntries.reduce((sum, value) => sum + easeInOutCubic(value), 0) / compactEntries.length
    : 1;
  const progress = reducedMotion ? 1 : compact ? compactProgress : desktopProgress;
  const nodeStarts = [.02, .22, .42, .62, .82];
  const lineStarts = [.17, .37, .57, .77];

  const trackWidth = state.layout?.pipelineTrackWidth || window.innerWidth;
  const zoom = smoothstep(clamp((progress - .02) / .94));
  const buildProgress = compact ? compactProgress : easeInOutCubic(clamp((progress - .02) / .94));
  setStyleVariables(elements.pipelineSection, {
    "--pipeline-progress": buildProgress,
    "--pipeline-shift": `${compact ? 0 : (1 - zoom) * trackWidth * .4}px`,
    "--pipeline-scale": compact ? 1 : 1.62 - zoom * .62
  });
  if (elements.pipelinePercent) {
    const percent = String(Math.round(buildProgress * 100)).padStart(2, "0");
    if (elements.pipelinePercent.textContent !== percent) elements.pipelinePercent.textContent = percent;
  }

  elements.pipelineNodes.forEach((node, index) => {
    const local = reducedMotion ? 1 : compact ? compactEntries[index] : clamp((progress - nodeStarts[index]) / .14);
    const turn = animationPhase(local, 0, .68);
    const lock = animationPhase(local, .16, 1);
    const visible = index === 0 || reducedMotion
      ? 1
      : compact
        ? smoothstep(clamp((local + .12) / .42))
        : easeInOutCubic(clamp((progress - nodeStarts[index] + .025) / .05));
    const copyProgress = index === 0 || reducedMotion
      ? 1
      : compact
        ? smoothstep(clamp((local - .28) / .52))
        : easeInOutCubic(clamp((progress - nodeStarts[index] - .06) / .065));
    setStyleVariables(node, {
      "--node-progress": visible,
      "--copy-progress": copyProgress
    });
    const detailsReady = reducedMotion || compact || copyProgress > .78;
    const detailsToggle = node.querySelector("[data-pipeline-details-toggle]");
    node.classList.toggle("is-details-ready", detailsReady);
    if (detailsToggle) detailsToggle.tabIndex = detailsReady ? 0 : -1;
    if (!detailsReady && node.classList.contains("is-details-open")) {
      setPipelineDetailsOpen(node, false);
    }
    if (keyframes3D) {
      keyframes3D.setPipelinePose(index, local, visible);
    } else {
      const rig = node.querySelector("[data-stage-rig]");
      const depth = Math.sin(Math.PI * turn);
      setStyleVariables(rig, {
        "--stage-spin-x": `${-7 * depth}deg`,
        "--stage-spin-y": `${20 * depth}deg`,
        "--stage-spin-z": "0deg",
        "--stage-lift": `${depth * 8}px`,
        "--stage-piece-rz": `${90 * turn}deg`,
        "--stage-left-y": `${44 * lock}%`,
        "--stage-right-y": `${-44 * lock}%`,
        "--stage-left-z": `${6 * depth}px`,
        "--stage-right-z": `${-6 * depth}px`,
        "--stage-left-ry": `${-28 * depth}deg`,
        "--stage-right-ry": `${28 * depth}deg`
      });
    }
  });

  elements.pipelineConnectors.forEach((connector, index) => {
    const connectorProgress = reducedMotion
      ? 1
      : compact
        ? smoothstep(compactEntries[index + 1] || 0)
        : easeInOutCubic(clamp((progress - lineStarts[index]) / .08));
    setStyleVariables(connector, { "--connector-progress": connectorProgress });
  });
}

function updatePipelineUses(scrollY, reducedMotion) {
  if (!elements.pipelineUses || !elements.pipelineUseGrid) return;
  const compact = window.matchMedia("(max-width: 820px), (pointer: coarse)").matches;
  const usesTop = state.layout?.uses ?? documentTop(elements.pipelineUses);
  const gridTop = state.layout?.useGrid ?? documentTop(elements.pipelineUseGrid);
  const headingRaw = reducedMotion || compact
    ? 1
    : clamp((scrollY + window.innerHeight * .84 - usesTop) / (window.innerHeight * .18));
  const headingProgress = smoothstep(headingRaw);
  setStyleVariables(elements.pipelineUses, {
    "--uses-progress": headingProgress,
    "--uses-y": `${(1 - headingProgress) * 18}px`
  });

  elements.pipelineUseCards.forEach((card, index) => {
    const raw = reducedMotion || compact
      ? 1
      : clamp((scrollY + window.innerHeight * (.86 - index * .07) - gridTop) / (window.innerHeight * .16));
    const cardProgress = smoothstep(raw);
    setStyleVariables(card, {
      "--use-card-progress": cardProgress,
      "--use-card-y": `${(1 - cardProgress) * 24}px`,
      "--use-card-blur": `${(1 - cardProgress) * 6}px`
    });
  });
}

function updateScrollAnimations() {
  state.animationFrame = 0;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const scrollY = window.scrollY;
  elements.header?.classList.toggle("is-scrolled", scrollY > 18);
  updateHeroMotion(scrollY, reducedMotion);
  updateShowcaseKeyframes(reducedMotion);
  updatePipelineMotion(scrollY, reducedMotion);
  updatePipelineUses(scrollY, reducedMotion);
  updateAboutKeyframe(reducedMotion);
  updateContactKeyframe(reducedMotion);
  updateContactPointer();
  keyframes3D?.renderNow();
}

function requestScrollUpdate() {
  if (!state.animationFrame) state.animationFrame = requestAnimationFrame(updateScrollAnimations);
}

function isCompactPipeline() {
  return window.matchMedia("(max-width: 820px), (pointer: coarse)").matches;
}

function placePipelineDetails(node = state.activePipelineNode) {
  const zone = elements.pipelineDetails;
  if (!zone) return;

  if (isCompactPipeline() && node?.classList.contains("is-details-open")) {
    if (zone.parentElement !== node) node.append(zone);
    return;
  }

  if (elements.pipelineViewport && zone.parentElement !== elements.pipelineViewport) {
    elements.pipelineViewport.append(zone);
  }
}

function renderPipelineDetails(node) {
  const source = node?.querySelector("[data-pipeline-details-source]");
  if (!source || !elements.pipelineDetailsConcepts || !elements.pipelineDetailsTools) return;

  const concepts = source.querySelector(".pipeline-stage-concepts");
  elements.pipelineDetailsConcepts.textContent = concepts?.textContent?.trim() || "";
  const tools = [...source.querySelectorAll(".pipeline-tool")].map((tool) => tool.cloneNode(true));
  elements.pipelineDetailsTools.replaceChildren(...tools);

  const stageColor = getComputedStyle(node).getPropertyValue("--stage-color").trim();
  if (stageColor) elements.pipelineDetails?.style.setProperty("--pipeline-detail-color", stageColor);
}

function refreshPipelineDetails() {
  if (state.activePipelineNode?.classList.contains("is-details-open")) {
    renderPipelineDetails(state.activePipelineNode);
  }
}

function setPipelineDetailsOpen(node, open) {
  if (!node) return;
  const toggle = node.querySelector("[data-pipeline-details-toggle]");
  const source = node.querySelector("[data-pipeline-details-source]");
  const zone = elements.pipelineDetails;
  if (!toggle || !source || !zone) return;

  node.classList.toggle("is-details-open", open);
  toggle.setAttribute("aria-expanded", String(open));

  if (open) {
    state.activePipelineNode = node;
    renderPipelineDetails(node);
    placePipelineDetails(node);
    zone.classList.add("is-visible");
    zone.setAttribute("aria-hidden", "false");
    zone.removeAttribute("inert");
  } else if (state.activePipelineNode === node) {
    state.activePipelineNode = null;
    zone.classList.remove("is-visible");
    zone.setAttribute("aria-hidden", "true");
    zone.setAttribute("inert", "");
    placePipelineDetails(null);
  }

  if (isCompactPipeline()) {
    requestLayoutMeasure();
  }
}

function closePipelineDetails(exceptNode = null) {
  elements.pipelineNodes.forEach((node) => {
    if (node !== exceptNode && node.classList.contains("is-details-open")) {
      setPipelineDetailsOpen(node, false);
    }
  });
}

function bindPipelineDetails() {
  let lastPointerType = "";
  let closeTimer = 0;
  const cancelClose = () => {
    window.clearTimeout(closeTimer);
    closeTimer = 0;
  };
  const scheduleClose = (node) => {
    cancelClose();
    closeTimer = window.setTimeout(() => {
      closeTimer = 0;
      if (!node?.classList.contains("is-details-open")) return;
      if (node.matches(":hover") || elements.pipelineDetails?.matches(":hover")) return;
      if (node.contains(document.activeElement)) return;
      setPipelineDetailsOpen(node, false);
    }, 260);
  };

  document.addEventListener("keydown", () => {
    lastPointerType = "keyboard";
  }, { capture: true });

  elements.pipelineDetails?.addEventListener("pointerenter", (event) => {
    if (["mouse", "pen"].includes(event.pointerType)) cancelClose();
  });
  elements.pipelineDetails?.addEventListener("pointerleave", (event) => {
    if (["mouse", "pen"].includes(event.pointerType)) scheduleClose(state.activePipelineNode);
  });

  document.querySelectorAll("[data-language]").forEach((button) => {
    button.addEventListener("pointerdown", cancelClose);
  });

  elements.pipelineNodes.forEach((node) => {
    const toggle = node.querySelector("[data-pipeline-details-toggle]");
    if (!toggle) return;

    toggle.addEventListener("pointerdown", (event) => {
      lastPointerType = event.pointerType || "mouse";
    });

    node.addEventListener("pointerenter", (event) => {
      if (!["mouse", "pen"].includes(event.pointerType) || !node.classList.contains("is-details-ready")) return;
      cancelClose();
      closePipelineDetails(node);
      setPipelineDetailsOpen(node, true);
    });

    node.addEventListener("pointerleave", (event) => {
      if (!["mouse", "pen"].includes(event.pointerType) || node.contains(document.activeElement)) return;
      scheduleClose(node);
    });

    node.addEventListener("focusin", () => {
      if (lastPointerType === "touch" || !node.classList.contains("is-details-ready")) return;
      closePipelineDetails(node);
      setPipelineDetailsOpen(node, true);
    });

    node.addEventListener("focusout", (event) => {
      if (node.contains(event.relatedTarget) || elements.pipelineDetails?.contains(event.relatedTarget)) return;
      if (event.relatedTarget?.closest?.("[data-language]")) return;
      setPipelineDetailsOpen(node, false);
    });

    toggle.addEventListener("click", () => {
      if (!node.classList.contains("is-details-ready")) return;
      const compact = isCompactPipeline();
      if (compact) {
        const willOpen = !node.classList.contains("is-details-open");
        closePipelineDetails(node);
        setPipelineDetailsOpen(node, willOpen);
        return;
      }
      closePipelineDetails(node);
      setPipelineDetailsOpen(node, true);
    });
  });

  document.addEventListener("pointerdown", (event) => {
    if (event.target.closest?.("[data-pipeline-node], [data-pipeline-details], [data-language]")) return;
    cancelClose();
    closePipelineDetails();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    const openNode = elements.pipelineNodes.find((node) => node.classList.contains("is-details-open"));
    if (!openNode) return;
    setPipelineDetailsOpen(openNode, false);
    openNode.querySelector("[data-pipeline-details-toggle]")?.focus();
  });
}

function handlePopState() {
  const match = window.location.hash.match(/^#project-(\d+)$/);
  if (!match) {
    closeDialog();
    return;
  }

  const video = state.videos.find((item) => item.published !== false && getVimeoId(item.vimeoUrl) === match[1]);
  if (video && !elements.dialog.open) openDialog(video, null, { fromHistory: true });
}

function refreshHeaderMenuLabels() {
  elements.headerMenus.forEach((menu) => {
    if (!menu.classList.contains("header-menu--cv")) return;
    const trigger = menu.querySelector("[data-header-menu-trigger]");
    if (!trigger) return;
    const isOpen = trigger.getAttribute("aria-expanded") === "true";
    trigger.setAttribute("aria-label", getCopy(isOpen ? "cv.toggleClose" : "cv.toggleOpen"));
  });
}

function bindCvWidget() {
  const widget = elements.cvWidget;
  const trigger = elements.cvWidgetTrigger;
  const actions = elements.cvWidgetActions;
  if (!widget || !trigger || !actions) return;

  let pinnedOpen = false;
  let hoverOpen = false;
  let focusOpen = false;

  const syncOpen = () => {
    const open = pinnedOpen || hoverOpen || focusOpen;
    widget.classList.toggle("is-open", open);
    trigger.setAttribute("aria-expanded", String(open));
    trigger.setAttribute("aria-label", getCopy(open ? "cv.toggleClose" : "cv.toggleOpen"));
    actions.setAttribute("aria-hidden", String(!open));
    actions.inert = !open;
    keyframes3D?.setCvOpen(open);
  };

  trigger.addEventListener("click", () => {
    pinnedOpen = !pinnedOpen;
    syncOpen();
  });

  widget.addEventListener("pointerenter", (event) => {
    if (event.pointerType && !["mouse", "pen"].includes(event.pointerType)) return;
    hoverOpen = true;
    syncOpen();
  });

  widget.addEventListener("pointerleave", () => {
    hoverOpen = false;
    syncOpen();
  });

  widget.addEventListener("focusin", () => {
    focusOpen = true;
    syncOpen();
  });

  widget.addEventListener("focusout", () => {
    queueMicrotask(() => {
      if (widget.contains(document.activeElement)) return;
      focusOpen = false;
      syncOpen();
    });
  });

  document.addEventListener("click", (event) => {
    if (widget.contains(event.target)) return;
    pinnedOpen = false;
    syncOpen();
  });

  syncOpen();
}

function bindHeaderMenus() {
  headerMenuControllers = elements.headerMenus.map((menu) => {
    const trigger = menu.querySelector("[data-header-menu-trigger]");
    const panel = menu.querySelector("[data-header-menu-panel]");
    if (!trigger || !panel) return null;

    let pinnedOpen = false;
    let hoverOpen = false;
    let focusOpen = false;
    let suppressHover = false;
    let effectiveOpen = false;
    let restoringFocus = false;

    const syncOpen = () => {
      const open = pinnedOpen || hoverOpen || focusOpen;
      effectiveOpen = open;
      menu.classList.toggle("is-open", open);
      trigger.setAttribute("aria-expanded", String(open));
      panel.setAttribute("aria-hidden", String(!open));
      panel.inert = !open;
      refreshHeaderMenuLabels();
    };

    const forceClose = ({ suppress = false, returnFocus = false } = {}) => {
      if (returnFocus && document.activeElement !== trigger) {
        restoringFocus = true;
        trigger.focus({ preventScroll: true });
        restoringFocus = false;
      }
      pinnedOpen = false;
      hoverOpen = false;
      focusOpen = false;
      suppressHover = suppress;
      syncOpen();
    };

    const closeOthers = () => {
      headerMenuControllers.forEach((controller) => {
        if (controller?.menu !== menu) controller?.forceClose();
      });
    };

    trigger.addEventListener("click", () => {
      if (pinnedOpen) {
        forceClose({ suppress: true });
        return;
      }
      closeOthers();
      pinnedOpen = true;
      suppressHover = false;
      syncOpen();
    });

    trigger.addEventListener("keydown", (event) => {
      if (!["ArrowDown", "ArrowUp"].includes(event.key)) return;
      event.preventDefault();
      closeOthers();
      pinnedOpen = true;
      suppressHover = false;
      syncOpen();
      const links = [...panel.querySelectorAll("a")];
      (event.key === "ArrowDown" ? links[0] : links.at(-1))?.focus();
    });

    menu.addEventListener("pointerenter", (event) => {
      if (event.pointerType && !["mouse", "pen"].includes(event.pointerType)) return;
      if (suppressHover) return;
      closeOthers();
      hoverOpen = true;
      syncOpen();
    });

    menu.addEventListener("pointerleave", () => {
      hoverOpen = false;
      suppressHover = false;
      syncOpen();
    });

    menu.addEventListener("focusin", () => {
      if (restoringFocus) return;
      closeOthers();
      focusOpen = true;
      syncOpen();
    });

    menu.addEventListener("focusout", () => {
      queueMicrotask(() => {
        if (menu.contains(document.activeElement)) return;
        focusOpen = false;
        pinnedOpen = false;
        hoverOpen = false;
        suppressHover = menu.matches(":hover");
        syncOpen();
      });
    });

    panel.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => forceClose({ returnFocus: true }));
    });

    panel.inert = true;
    syncOpen();
    return { menu, trigger, panel, forceClose, isOpen: () => effectiveOpen };
  }).filter(Boolean);

  document.addEventListener("click", (event) => {
    headerMenuControllers.forEach((controller) => {
      if (controller.menu.contains(event.target)) return;
      controller.forceClose({
        returnFocus: controller.panel.contains(document.activeElement)
      });
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    const openController = headerMenuControllers.find((controller) => controller.isOpen());
    openController?.forceClose({ returnFocus: true });
  });
}

function bindEvents() {
  bindCvWidget();
  bindHeaderMenus();

  document.querySelectorAll("[data-language]").forEach((button) => {
    button.addEventListener("click", () => setLanguage(button.dataset.language));
  });

  bindPipelineDetails();

  elements.pipelineSection?.addEventListener("wheel", (event) => {
    if (event.ctrlKey || window.matchMedia("(max-width: 820px), (pointer: coarse)").matches) return;
    const rect = (elements.pipelineStory || elements.pipelineSection).getBoundingClientRect();
    const pinned = rect.top <= 2 && rect.bottom >= window.innerHeight - 2;
    const horizontalGesture = Math.abs(event.deltaX) > Math.abs(event.deltaY) * 1.1 && Math.abs(event.deltaX) > 3;
    if (!pinned || !horizontalGesture) return;
    event.preventDefault();
    window.scrollBy({ top: event.deltaX, behavior: "auto" });
  }, { passive: false });

  const syncActiveContactLink = () => {
    state.activeContactLink = state.hoveredContactLink || state.focusedContactLink;
    updateContactPointer(state.activeContactLink);
  };

  elements.contactLinks.forEach((link) => {
    link.addEventListener("pointerenter", (event) => {
      if (event?.pointerType && !["mouse", "pen"].includes(event.pointerType)) return;
      state.hoveredContactLink = link;
      syncActiveContactLink();
    });
    link.addEventListener("pointerleave", () => {
      if (state.hoveredContactLink === link) state.hoveredContactLink = null;
      syncActiveContactLink();
    });
    link.addEventListener("focus", () => {
      state.focusedContactLink = link;
      syncActiveContactLink();
    });
    link.addEventListener("blur", () => {
      if (state.focusedContactLink === link) state.focusedContactLink = null;
      syncActiveContactLink();
    });
  });

  document.querySelector("[data-dialog-close]")?.addEventListener("click", requestDialogClose);
  elements.dialog?.addEventListener("click", (event) => {
    if (event.target === elements.dialog) requestDialogClose();
  });
  elements.dialog?.addEventListener("cancel", (event) => {
    event.preventDefault();
    requestDialogClose();
  });

  window.addEventListener("popstate", handlePopState);
  window.addEventListener("scroll", requestScrollUpdate, { passive: true });
  window.addEventListener("resize", requestLayoutMeasure);
  window.addEventListener("pagehide", (event) => {
    if (event.persisted) return;
    activeScrubController?.destroy();
    heroShowreelController?.destroy();
    keyframes3D?.dispose();
  });
  window.addEventListener("pageshow", (event) => {
    if (!event.persisted) return;
    measureLayout();
    heroShowreelController?.refresh();
  });
  window.matchMedia("(prefers-reduced-motion: reduce)").addEventListener?.("change", requestLayoutMeasure);
}

async function loadVideos() {
  try {
    const response = await fetch("data/videos.json", { cache: "no-store" });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const videos = await response.json();
    if (!Array.isArray(videos)) throw new TypeError("videos.json must contain an array");
    const showreel = videos.find((video) => video.contentType === "showreel" && video.published !== false);
    if (showreel) {
      heroShowreelController?.destroy();
      heroShowreelController = initVimeoShowreel(showreel);
    }
    state.videos = videos.filter((video) => video.contentType !== "showreel");
    state.videosLoaded = true;
    state.videoLoadError = false;
    renderShowcases();
    handlePopState();
    requestScrollUpdate();
  } catch (error) {
    console.error("Could not load portfolio videos:", error);
    state.videosLoaded = true;
    state.videoLoadError = true;
    renderShowcases();
  }
}

function mountKeyframes3D() {
  if (keyframes3D || !window.THREE || !elements.webglKeyframes) return false;
  try {
    keyframes3D = window.createPortfolioKeyframes3D?.({
      canvas: elements.webglKeyframes
    }) || null;
  } catch (error) {
    console.warn("Could not initialize WebGL keyframes; using the CSS fallback.", error);
    keyframes3D = null;
  }
  return Boolean(keyframes3D);
}

function init() {
  document.querySelector("[data-current-year]").textContent = String(new Date().getFullYear());
  elements.webglKeyframes?.addEventListener("keyframes3d:disposed", () => {
    keyframes3D = null;
    state.showcaseAnimating.motion = false;
    state.showcaseAnimating.ai = false;
    setShowcaseBusy("motion", false);
    setShowcaseBusy("ai", false);
    requestScrollUpdate();
  });
  const threeRuntime = document.querySelector("[data-three-runtime]");
  const mountWhenReady = () => {
    if (!mountKeyframes3D()) return;
    measureLayout();
    updateScrollAnimations();
  };
  if (!mountKeyframes3D()) threeRuntime?.addEventListener("load", mountWhenReady, { once: true });
  bindEvents();
  setLanguage(state.language, { updateUrl: false });
  heroShowreelController = initHeroShowreel();
  measureLayout();
  updateScrollAnimations();
  loadVideos();
  document.fonts?.ready.then(measureLayout);
}

init();
