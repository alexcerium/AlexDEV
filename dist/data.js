// Site Data Configuration

// Function to get the correct base path for assets
function getBasePath() {
    // Check if we're in production (GitHub Pages)
    if (window.location.hostname === 'alexcerium.github.io') {
        return '/AlexDEV';
    }
    // For local development
    return '';
}

// Get base path
const basePath = getBasePath();

window.SITE = {
    // Site Meta
    meta: {
        title: "Разработка сайтов в Пятигорске, Ессентуках и Москве | SMM и iOS приложения | Александр Маткава",
        description: "Создание сайтов в Пятигорске и КМВ. SMM-продвижение, разработка iOS приложений. Лендинги, корпоративные сайты, интернет-магазины. Быстрая разработка от 7 дней. Адаптивный дизайн, SEO-оптимизация.",
        keywords: "разработка сайтов Пятигорск, создание сайтов КМВ, веб-разработка Кавказские Минеральные Воды, SMM специалист Пятигорск, разработка iOS приложений Пятигорск, лендинги Пятигорск, корпоративные сайты КМВ, интернет-магазины Пятигорск, адаптивный дизайн, SEO-оптимизация, веб-приложения, Александр Маткава",
        author: "Александр Маткава",
        ogTitle: "Разработка сайтов в Пятигорске, Ессентуках и Москве | SMM и iOS приложения",
        ogDescription: "Создание сайтов в Пятигорске и КМВ. SMM-продвижение, разработка iOS приложений. Лендинги, корпоративные сайты. Быстрая разработка от 7 дней.",
        ogImage: `${basePath}/assets/Hero.png`,
        ogUrl: "https://alexcerium.github.io/AlexDEV",
        twitterCard: "summary_large_image",
        twitterTitle: "Разработка сайтов в Пятигорске | SMM и iOS приложения",
        twitterDescription: "Создание сайтов в Пятигорске и КМВ и Москве. SMM-продвижение, разработка iOS приложений. Быстрая разработка от 7 дней.",
        twitterImage: `${basePath}/assets/Hero.png`,
        location: "Пятигорск, Кавказские Минеральные Воды",
        geoRegion: "RU-STA",
        geoPlacename: "Пятигорск",
        geoPosition: "44.0486;43.0594"
    },

    // UI Text
    ui: {
        navLogo: "",
        downloadResumeText: "Посмотреть проекты",
        contactMeText: "Обсудить ваш проект",
        aboutTitle: "Обо мне",
        skillsTitle: "Технологии",
        skillsExtendedTitle: "В ходе работы взаимодействовал",
        projectsTitle: "Кейсы",
        featuredCtaText: "Подробнее о проекте",
        educationTitle: "Образование",
        contactTitle: "Связаться со мной",
        backButtonText: "В начало",
        galleryTitle: "Галерея проекта",
        downloadResumeButtonText: "Скачать резюме"
    },

    // Hero Section
    hero: {
        title: "Запускаю сайты и iOS-приложения для бизнеса и брендов",
        bulletPoints: [
            "Сайт-визитка за 7 дней, который поможет представить бренд",
            "Приложения для бизнеса: меню, каталог, оплата",
            "SEO-оптимизация и быстрая загрузка из коробки"
        ],
        heroImage: `${basePath}/assets/Hero.png`
    },

    // About Section
    about: {
        description: "Меня зовут Александр Маткава. Я специализируюсь на создании сайтов и приложений, уделяя внимание каждой детали. Мне близка идея, что просто — значит гениально, ведь сделать сложное легко, а простое требует настоящего мастерства. Мой путь начался с высшего образования в сфере фармации, где я научился точности, системному мышлению и работе с ответственными задачами. Сегодня эти качества помогают мне разрабатывать цифровые решения, которые работают безупречно и выглядят гармонично.",
        portrait: `${basePath}/assets/Portrait.jpeg`
    },

    // Skills Section
    skills: [
        "HTML5",
        "CSS3",
        "JavaScript",
        "WordPress",
        "Figma",
        "Xcode",
        "Swift",
        "SwiftUI", 
        "HIG",
        "SEO оптимизация",
        "Адаптивный дизайн",
        "Git/GitHub"
    ],
    
    // Extended Skills Section (includes additional technologies)
    skillsExtended: [
        "ЮКасса",
        "Python",
        "Core Data / Realm",
        "URLSession",
        "Alamofire",
        "Kingfisher",
        "Combine",
        "Firebase",
        "REST API",
        "Postman",
    ],

    // Education Section
    education: [
        {
            id: "programming",
            title: "Разработка программного обеспечения",
            organization: "Skillfactory, Москва", 
            year: "2025",
            icon: "fas fa-code",
            images: [`${basePath}/assets/IT-1.jpg`, `${basePath}/assets/IT-2.jpg`]
        },
        {
            id: "pharmacy", 
            title: "Высшее фармацевтическое образование",
            organization: "Волг ГМУ, Волгоград",
            year: "2025",
            icon: "fas fa-graduation-cap",
            images: [`${basePath}/assets/Pharm-1.jpg`, `${basePath}/assets/Pharm-2.jpg`]
        }
    ],

    // Projects Section
    projects: [
        {
            id: "coffeedaily",
            name: "CoffeeDaily",
            category: ["ios-apps"],
            preview: `${basePath}/assets/coffeedaily-preview.png`,
            screenshots: [
                `${basePath}/assets/coffeedaily-1.png`,
                `${basePath}/assets/coffeedaily-2.png`,
                `${basePath}/assets/coffeedaily-3.png`
            ],
            description: "Задача была сделать заказ кофе максимально простым. Я предложил решение: удобное меню с фото, выбор размера, корзина, карта филиалов и акции на главном экране. Мы доработали каждую деталь под стиль бренда. Результат — приложение, которое любят клиенты и которое работает на продажи.",
            features: [
                "Умный главный экран с акциями и картой кофеен",
                "Меню напитков с фото, описанием, выбором размера и цены",
                "Корзина с редактированием заказа в один тап",
                "История заказов с возможностью повторной покупки",
                "Уведомления о скидках и новинках"
            ],
            tech: [
                "Язык: Swift 5.9",
                "UI: SwiftUI, UIKit (VisualEffectBlur)",
                "Архитектура: Clean MVVM",
                "Библиотеки: Combine, MapKit",
                "Платформа: iOS 17+ с использованием .ultraThinMaterial и новейших компонентов",
                "Анимации: matchedGeometryEffect и кастомные переходы"
            ],
            isFlagship: true
        },
        {
            id: "boopa",
            name: "Boopa",
            category: ["ios-apps"],
            preview: `${basePath}/assets/boopa-preview.png`,
            screenshots: [
                `${basePath}/assets/boopa-1.png`,
                `${basePath}/assets/boopa-2.png`,
                `${basePath}/assets/boopa-3.png`
            ],
            description: "Мы создали прототип приложения для обмена фото, видео и историями между любителями кулинарии и путешествий. Простой интерфейс, лента, истории, поиск и профили пользователей — всё для тестирования идеи и сбора обратной связи перед запуском.",
            features: [
                "Главная лента с историями и постами",
                "Поиск с визуальной галереей",
                "Создание постов, сторис и видео",
                "Видео Reels с поддержкой лайков и комментариев",
                "Профиль пользователя с вкладками: друзья, сообщества, закладки",
                "Просмотр комментариев под видео"
            ],
            tech: [
                "Язык: Swift 6",
                "UI: SwiftUI с Liquid Glass эффектами",
                "Архитектура: MVVM + Services",
                "Библиотеки: Combine, AVKit",
                "Платформа: iOS 16+",
                "Анимированная навигация"
            ],
            isFlagship: true
        },
        {
            id: "testgenius",
            name: "TestGenius",
            category: ["ios-apps"],
            preview: `${basePath}/assets/testgenius-preview.png`,
            screenshots: [
                `${basePath}/assets/testgenius-1.png`,
                `${basePath}/assets/testgenius-2.png`,
                `${basePath}/assets/testgenius-3.png`
            ],
            description: "Приложение создавалось для учебных центров, компаний и индивидуальных экспертов. Пользователи могут быстро проходить тесты из PDF, видеть результат сразу и отслеживать прогресс. Минималистичный дизайн, таймер, выделение правильных и неправильных ответов — всё, чтобы обучение было эффективным и наглядным.",
            features: [
                "Загрузка тестов из PDF",
                "Автоматический выбор случайных вопросов",
                "Таймер на 30 минут",
                "Подсветка правильных и неправильных ответов",
                "Быстрый переход при верном ответе",
                "Сохранение состояния и прогресса",
                "Финальный результат в процентах",
                "Защита от случайного выхода из теста"
            ],
            tech: [
                "Язык: Swift",
                "UI: SwiftUI",
                "Работа с документами: PDFKit",
                "Архитектура: MVVM"
            ],
            isFlagship: false
        },
        {
            id: "moviemate",
            name: "MovieMate",
            category: ["ios-apps"],
            preview: `${basePath}/assets/moviemate-preview.png`,
            screenshots: [
                `${basePath}/assets/moviemate-1.png`,
                `${basePath}/assets/moviemate-2.png`,
                `${basePath}/assets/moviemate-3.png`
            ],
            description: "Интуитивный поиск, яркие карточки фильмов и визуально чистый дизайн. Каждая деталь интерфейса создана, чтобы выбор фильма был таким же приятным, как его просмотр.",
            features: [
                "Подборки фильмов по категориям с яркими обложками",
                "Персонализированные рекомендации",
                "Карточки фильмов с рейтингом, описанием, сценами и трейлерами",
                "Добавление фильмов в избранное в одно нажатие",
                "Быстрый и удобный поиск"
            ],
            tech: [
                "Язык: Swift 6",
                "UI: SwiftUI с Liquid Glass эффектом",
                "Библиотеки: Combine, SwiftData, Kingfisher",
                "Архитектура: Clean Architecture + MVVM",
                "Безопасное хранение данных: Security framework"
            ],
            isFlagship: false
        },
        {
            id: "smm-promo",
            name: "OlesyaSMM",
            category: ["websites"],
            preview: `${basePath}/assets/smm-promo-preview.png`,
            screenshots: [
                `${basePath}/assets/smm-promo-1.png`,
                `${basePath}/assets/smm-promo-2.png`,
                `${basePath}/assets/smm-promo-3.png`
            ],
            description: "OlesyaSMM — лендинг-решение для персонального бренда в сфере SMM-продвижения. Разработан как инструмент захвата внимания и коверсии взаявки. Проект сфокусирован на сильной подаче услуг, экспертизе и контакте с клиентом.",
            features: [
                "Главная секция с оффером, сразу формирующим интерес и доверие",
                "Блок с кейсами, подтверждающими результат и экспертность",
                "Ответы на частые возражения (FAQ) для снятия барьеров",
                "Контактная форма и прямые ссылки — минимум шагов до заявки и звонка",
                "Оптимизация скорости и SEO — лендинг работает быстро и продаёт"
            ],
            tech: [
                "HTML5",
                "CSS3 с адаптивной версткой",
                "JavaScript (без фреймворков)",
                "Плавные анимации"
            ],
            isFlagship: false
        }
    ],

    // Featured Project Section
    featured: {
        title: "CoffeeDaily",
        subtitle: "Флагман-кейс: Приложение для кофейни",
        image: `${basePath}/assets/coffeedaily-preview.png`,
        imageAlt: "CoffeeDaily App",
        ctaText: "Подробнее"
    },

    // Services Section
    services: {
        title: "Услуги и форматы работы",
        subtitle: "Стоимость и сроки указаны ориентировочно, уточняются при обсуждении проекта",
        packages: [
            {
                name: "Сайт-визитка",
                duration: "от 7-10 дней",
                price: "от 12 000 ₽",
                description: "Ваш бренд в сети — просто и стильно. Сайт-визитка помогает сразу произвести впечатление, рассказать о себе и привести клиентов."
            },
            {
                name: "Сайт-каталог",
                duration: "от 3 недель",
                price: "от 30 000 ₽",
                description: "Продуманный сайт с удобной структурой и каталогом. Помогает клиентам легко найти нужное и оформить покупку без лишних шагов."
            },
            {
                name: "iOS-приложения",
                duration: "от 4 недель",
                price: "от 35 000 ₽",
                description: "Ваше собственное приложение в телефонах клиентов. Push-уведомления, онлайн-меню, удобный доступ к услугам — всё под вашим брендом."
            },
            {
                name: "SMM-продвижение",
                duration: "от 4 недель",
                price: "от 20 000 ₽",
                description: "Создаём системное продвижение: стратегия, tone of voice, съёмка, контент и реклама. Повышаем доверие и превращаем подписчиков в клиентов."
            },
            {
                name: "Консультация",
                duration: "индивидуально",
                price: "Бесплатно",
                description: "Разберём вашу задачу и подберём лучший инструмент: сайт, приложение или продвижение."
            }
        ]
    },

    // Process Section
    process: {
        title: "Процесс работы",
        steps: [
            {
                number: "01",
                title: "Бриф",
                description: "Погружаюсь в проект: выясняю цели, аудиторию и задачи, чтобы предложить лучшее решение"
            },
            {
                number: "02",
                title: "Оценка",
                description: "Составляю прозрачный план работ со сроками и стоимостью без скрытых затрат"
            },
            {
                number: "03",
                title: "Прототип и дизайн",
                description: "Разрабатываю понятный прототип и визуальный стиль, чтобы вы сразу увидели будущий продукт"
            },
            {
                number: "04",
                title: "Разработка",
                description: "Пишу чистый и надёжный код, интегрирую все необходимые функции"
            },
            {
                number: "05",
                title: "Тестирование",
                description: "Проверяю каждую деталь: от скорости работы до удобства использования"
            },
            {
                number: "06",
                title: "Релиз и сопровождение",
                description: "Публикую продукт и обеспечиваю поддержку, чтобы он работал без сбоев и развивался"
            }
        ],
        sla: {
            title: "Коммуникация в проекте",
            items: [
                "Ответ в рабочее время (Пн–Пт, 10:00–19:00 Мск) — в среднем до 3 часов.",
                "Созвоны по договорённости",
                "Основные каналы: Telegram (@alexcerium), email (alexmatkava@gmail.com)"
            ]
        }
    },

    // FAQ Section
    faq: {
        title: "Часто задаваемые вопросы",
        items: [
            {
                question: " Сколько стоит разработка?",
                answer: "Стоимость зависит от сложности и объёма проекта. Я озвучиваю диапазон после брифа и оценки. На сайте указаны ориентировочные цены, но итоговая смета формируется индивидуально."
            },
            {
                question: "Сколько времени займёт проект?",
                answer: "Сроки зависят от количества экранов, функций и этапов согласования. Минимально — от 4 недель для iOS-приложения и от 2 недель для сайта."
            },
            {
                question: "Как происходит оплата?",
                answer: "Работаю по предоплате. Для небольших задач — 100%, для крупных проектов — поэтапно."
            },
            {
                question: "Можно ли вносить правки в процессе?",
                answer: "Доступно бесплатно 3 правки после этапа прототипа. Дополнительные правки обсуждаются отдельно."
            },
            {
                question: "Что нужно от меня для старта работы?",
                answer: "Краткое описание задачи, примеры или референсы, доступы к аккаунтам (если есть), и контактное лицо для согласований."
            },
            {
                question: "Даете ли вы гарантию на работу?",
                answer: "Да, в течение 30 дней после сдачи проекта я бесплатно исправлю найденные баги или ошибки."
            }
        ]
    },

    // Contact Section
    contact: {
        description: "Открыт к новым проектам и сотрудничеству. Готов обсудить ваш проект и предложить решение под задачи и бюджет. Напишите — и уже сегодня получите ориентировочную стоимость и план действий.",
        methods: [
            {
                type: "telegram",
                url: "https://t.me/alexcerium",
                icon: "fab fa-telegram",
                title: "Telegram",
                description: "Быстрый контакт и обмен файлами"
            },
            {
                type: "email",
                url: "mailto:alexmatkava@gmail.com",
                icon: "fas fa-envelope", 
                title: "Email",
                description: "Отправка технического задания, документов и официальная переписка"
            }
        ]
    },

    // Navigation
    navigation: [
        { id: "home", text: "Главная" },
        { id: "about", text: "Обо мне" },
        { id: "projects", text: "Кейсы" },
        { id: "services", text: "Услуги" },
        { id: "process", text: "Процесс" },
        { id: "faq", text: "FAQ" },
        { id: "contact", text: "Контакты" }
    ],

    // Project Filters
    filters: [
        { id: "all", text: "Все" },
        { id: "ios-apps", text: "iOS-приложения" },
        { id: "websites", text: "Сайты" }
    ],

    // Legal Pages
    legal: {
        privacy: {
            title: "Политика конфиденциальности",
            content: "Сайт не собирает и не обрабатывает персональные данные пользователей. Контактная информация передаётся только при обращении напрямую через указанные каналы связи (Telegram или email)."
        },
        terms: {
            title: "Условия использования",
            content: "Вся информация на сайте является правдивой, но носит демонстрационный характер и приведена для ознакомления. Права на проекты принадлежат их владельцам."
        }
    },

    // Footer
    footer: {
        author: "Designed & built by Aleksandr Matkava — with love from the Caucasian Mineral Waters",
        links: []
    }
};
