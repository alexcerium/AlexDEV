import { withBase } from '../utils/paths.js';
import { initializeAnimations, reduceMotion } from './animations.js';
import { createDialogs } from './dialogs.js';

function initializeSite() {
    const projectData = document.getElementById('project-data');
    const dialogs = createDialogs(projectData ? JSON.parse(projectData.textContent) : []);
    const menuButton = document.querySelector('.hamburger');
    const menu = document.querySelector('.nav-menu');
    const mobile = window.matchMedia('(max-width: 768px)');
    const timers = new Set();
    const filterTimers = new WeakMap();
    const faqTimers = new WeakMap();

    const schedule = (callback, delay) => {
        const timer = setTimeout(() => {
            timers.delete(timer);
            callback();
        }, reduceMotion() ? 0 : delay);
        timers.add(timer);
        return timer;
    };
    const cancel = timer => {
        clearTimeout(timer);
        timers.delete(timer);
    };

    function setMenuOpen(open) {
        if (!menu || !menuButton) return;
        menu.classList.toggle('active', open);
        menuButton.classList.toggle('active', open);
        menuButton.setAttribute('aria-expanded', String(open));
        menu.inert = mobile.matches && !open;
        menu.setAttribute('aria-hidden', String(menu.inert));
    }
    setMenuOpen(false);
    mobile.addEventListener('change', () => setMenuOpen(false));

    function scrollToSection(id) {
        document.getElementById(id)?.scrollIntoView({ behavior: reduceMotion() ? 'auto' : 'smooth', block: 'start' });
    }

    function filterProjects(filter) {
        document.querySelectorAll('.filter-btn').forEach(button => {
            const active = button.dataset.filter === filter;
            button.classList.toggle('active', active);
            button.setAttribute('aria-pressed', String(active));
        });
        document.querySelectorAll('.project-card').forEach(card => {
            cancel(filterTimers.get(card));
            const visible = filter === 'all' || card.dataset.category.split(' ').includes(filter);
            card.setAttribute('aria-hidden', String(!visible));
            card.tabIndex = visible ? 0 : -1;
            if (visible) {
                card.style.display = 'block';
                filterTimers.set(card, schedule(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                }, 100));
            } else {
                card.style.opacity = '0';
                card.style.transform = 'translateY(20px)';
                filterTimers.set(card, schedule(() => { card.style.display = 'none'; }, 300));
            }
        });
    }

    function toggleFAQ(question) {
        const answer = document.getElementById(question.getAttribute('aria-controls'));
        if (!answer) return;
        cancel(faqTimers.get(answer));
        const open = question.getAttribute('aria-expanded') !== 'true';
        question.setAttribute('aria-expanded', String(open));
        answer.setAttribute('aria-hidden', String(!open));
        const icon = question.querySelector('i');
        if (open) {
            answer.classList.add('show');
            void answer.offsetHeight;
            answer.style.opacity = '1';
            answer.style.maxHeight = '500px';
            answer.style.transform = 'translateY(0)';
            if (icon) icon.style.transform = 'rotate(180deg)';
        } else {
            answer.style.opacity = '0';
            answer.style.maxHeight = '0';
            answer.style.transform = 'translateY(-10px)';
            if (icon) icon.style.transform = 'rotate(0deg)';
            faqTimers.set(answer, schedule(() => answer.classList.remove('show'), 400));
        }
    }

    function downloadResume() {
        const link = document.createElement('a');
        link.href = withBase('assets/AlexMatkava.pdf');
        link.download = 'AlexMatkava.pdf';
        link.hidden = true;
        document.body.append(link);
        link.click();
        link.remove();
        const notification = document.createElement('div');
        notification.className = 'notification notification-success';
        notification.setAttribute('role', 'status');
        notification.innerHTML = '<div class="notification-content"><i class="fas fa-check-circle" aria-hidden="true"></i><span>Резюме успешно скачано!</span></div>';
        document.body.append(notification);
        schedule(() => { notification.style.transform = 'translateX(0)'; }, 100);
        schedule(() => {
            notification.style.transform = 'translateX(100%)';
            schedule(() => notification.remove(), 300);
        }, 3000);
    }

    document.addEventListener('click', event => {
        if (!(event.target instanceof Element)) return;
        const target = event.target;
        if (target.closest('.hamburger')) {
            setMenuOpen(menuButton.getAttribute('aria-expanded') !== 'true');
            return;
        }
        const navLink = target.closest('.nav-link');
        if (navLink) {
            setMenuOpen(false);
            const href = navLink.getAttribute('href');
            if (href?.startsWith('#') && document.getElementById(href.slice(1))) {
                event.preventDefault();
                scrollToSection(href.slice(1));
            }
            return;
        }
        const filter = target.closest('.filter-btn');
        if (filter) {
            filterProjects(filter.dataset.filter);
            return;
        }
        if (target.classList.contains('modal')) {
            dialogs?.close(target);
            return;
        }
        const control = target.closest('[data-action]');
        if (!control) return;
        switch (control.dataset.action) {
            case 'scroll-projects': scrollToSection('projects'); break;
            case 'scroll-contact': scrollToSection('contact'); break;
            case 'download-resume': downloadResume(); break;
            case 'open-project': dialogs?.openProject(control.dataset.projectId); break;
            case 'close-modal': dialogs?.close(control.closest('.modal')); break;
            case 'open-gallery': dialogs?.openGallery(); break;
            case 'gallery-prev': dialogs?.changeImage(-1); break;
            case 'gallery-next': dialogs?.changeImage(1); break;
            case 'gallery-select': dialogs?.selectImage(Number(control.dataset.imageIndex)); break;
            case 'toggle-faq': toggleFAQ(control); break;
            case 'flip-diploma':
                control.setAttribute('aria-pressed', String(control.classList.toggle('flipped')));
                break;
        }
    });

    document.addEventListener('keydown', event => {
        if (dialogs?.handleKeydown(event)) return;
        if (event.key === 'Escape' && menuButton?.getAttribute('aria-expanded') === 'true') {
            setMenuOpen(false);
            menuButton.focus();
            return;
        }
        if ((event.key === 'Enter' || event.key === ' ') && event.target instanceof Element) {
            const control = event.target.closest('[role="button"]');
            if (control) {
                event.preventDefault();
                control.click();
            }
        }
    });

    initializeAnimations();
    window.addEventListener('pagehide', event => {
        if (!event.persisted) timers.forEach(clearTimeout);
    });
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initializeSite, { once: true });
else initializeSite();
