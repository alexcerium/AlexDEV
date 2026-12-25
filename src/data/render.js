import { SITE as content } from './site.js';
import { escapeHTML } from '../utils/html.js';

// Escape repository content once before inserting it into HTML templates.
const escapeContent = value => typeof value === 'string' ? escapeHTML(value)
    : Array.isArray(value) ? value.map(escapeContent)
    : value && typeof value === 'object' ? Object.fromEntries(Object.entries(value).map(([key, item]) => [key, escapeContent(item)]))
    : value;
const SITE = escapeContent(content);

export const navMenu = () => SITE.navigation.map((nav, index) =>
        `<li class="nav-item" data-index="${index}"><a href="#${nav.id}" class="nav-link">${nav.text}</a></li>`
    ).join('');

export const heroBulletList = () => SITE.hero.bulletPoints.map(point =>
            `<li>${point}</li>`
        ).join('');

export const skillsGrid = () => SITE.skills.map(skill =>
            `<div class="skill-badge">${skill}</div>`
        ).join('');

export const skillsExtendedGrid = () => SITE.skillsExtended.map(skill =>
            `<div class="skill-badge">${skill}</div>`
        ).join('');

export const projectFilters = () => SITE.filters.map(filter =>
            `<button class="filter-btn ${filter.id === 'all' ? 'active' : ''}" data-filter="${filter.id}">${filter.text}</button>`
        ).join('');

export const projectsGrid = () => SITE.projects.map(project => `
            <div class="project-card" data-category="${project.category.join(' ')}" role="button" tabindex="0" data-action="open-project" data-project-id="${project.id}">
                <div class="project-image">
                    <img src="${project.preview}" alt="${project.name}" class="project-img" loading="lazy">
                    ${project.isFlagship ? '<div class="project-flagship-badge"><i class="fas fa-star"></i></div>' : ''}
                </div>
                <div class="project-content">
                    <div class="project-role">${project.category.includes('ios-apps') ? 'iOS Приложение' : 'Веб-сайт'}</div>
                    <h3>${project.name}</h3>
                    <p>${project.description ? project.description.substring(0, 120) + '...' : ''}</p>
                </div>
            </div>
        `).join('');

export const diplomasSection = () => SITE.education.map(education => `
            <div class="diploma-wrapper">
                <div class="diploma-header">
                    <div class="diploma-header-icon">
                        <i class="${education.icon}"></i>
                    </div>
                    <div class="diploma-header-content">
                        <h3>${education.title}</h3>
                        <p>${education.organization} — ${education.year}</p>
                    </div>
                </div>
                <div class="diploma-card" role="button" tabindex="0" data-action="flip-diploma" aria-label="Перевернуть диплом" aria-pressed="false">
                    <div class="diploma-inner">
                        <div class="diploma-front">
                            <img src="${education.images[0]}" alt="${education.title} - лицевая сторона" loading="lazy">
                        </div>
                        <div class="diploma-back">
                            <img src="${education.images[1]}" alt="${education.title} - обратная сторона" loading="lazy">
                        </div>
                    </div>
                </div>
            </div>
        `).join('');

export const contactActions = () => SITE.contact.methods.map(method => `
            <a href="${method.url}" class="contact-action ${method.type}-action" ${method.type === 'telegram' ? 'target="_blank" rel="noopener"' : ''}>
                <div class="action-icon">
                    <i class="${method.icon}"></i>
                </div>
                <div class="action-content">
                    <h3>${method.title}</h3>
                    <p>${method.description}</p>
                </div>
                <div class="action-arrow">
                    <i class="fas fa-arrow-right"></i>
                </div>
            </a>
        `).join('');

export const servicesGrid = () => SITE.services.packages.map(service => `
            <div class="service-card">
                <div class="service-header">
                    <h3>${service.name}</h3>
                </div>
                <div class="service-info">
                    <div class="service-price">${service.price}</div>
                    <div class="service-duration">${service.duration}</div>
                </div>
                <p>${service.description}</p>
            </div>
        `).join('');

export const processSteps = () => SITE.process.steps.map((step, index) => `
            <div class="process-step" data-step="${index}">
                <div class="step-number">${step.number}</div>
                <div class="step-content">
                    <h3>${step.title}</h3>
                    <p>${step.description}</p>
                </div>
            </div>
        `).join('');

export const processSla = () => `
            <h3>${SITE.process.sla.title}</h3>
            <ul>
                ${SITE.process.sla.items.map(item => `<li>${item}</li>`).join('')}
            </ul>
        `;

export const faqContent = () => SITE.faq.items.map((item, index) => `
            <div class="faq-item">
                <div class="faq-question" role="button" tabindex="0" data-action="toggle-faq" aria-controls="faq-answer-${index}" aria-expanded="false">
                    <h3>${item.question}</h3>
                    <i class="fas fa-chevron-down"></i>
                </div>
                <div class="faq-answer" id="faq-answer-${index}">
                    <p>${item.answer}</p>
                </div>
            </div>
        `).join('');

      const metrics = [
    { label: 'Быстрое оформление заказа', description: 'В среднем клиент делает заказ за 1 минуту' },
    { label: 'Рост лояльности', description: 'История заказов стимулирует повторные покупки' },
    { label: 'Скорость обслуживания', description: 'Клиенты получают заказ без ожидания' },
    { label: 'Эффективный маркетинг', description: 'Push-уведомления о скидках и акциях без лишних затрат' }
];

        const positions = ['top-left', 'top-right', 'bottom-left', 'bottom-right'];

export const featuredMetrics = () => metrics.map((metric, index) => `
            <div class="metric-item ${positions[index]}" data-index="${index}">
                <div class="metric-label">${metric.label}</div>
                <div class="metric-description">${metric.description}</div>
            </div>
        `).join('');
