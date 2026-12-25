import { markImagesLoaded, reduceMotion } from './animations.js';

const escapeHTML = value => String(value).replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[character]));

export function createDialogs(projects) {
    const projectModal = document.getElementById('projectModal');
    const galleryModal = document.getElementById('galleryModal');
    if (!projectModal || !galleryModal) return null;

    const returnFocus = new Map();
    const backgroundState = new Map();
    const slideTimers = new Set();
    let previousOverflow;
    let slideObserver;
    let activeProject;
    let galleryImages = [];
    let galleryIndex = 0;
    let galleryTitle = '';
    let imageRequest = 0;
    let pendingImage;
    let imageTimer;
    const isOpen = modal => modal.style.display === 'block';
    const topDialog = () => isOpen(galleryModal) ? galleryModal : isOpen(projectModal) ? projectModal : null;

    function syncBackground() {
        const active = topDialog();
        if (active) {
            if (previousOverflow === undefined) {
                previousOverflow = document.body.style.overflow;
                [...document.body.children].forEach(element => backgroundState.set(element, element.inert));
            }
            document.body.style.overflow = 'hidden';
            backgroundState.forEach((_value, element) => { element.inert = element !== active && !element.contains(active); });
        } else {
            document.body.style.overflow = previousOverflow ?? '';
            previousOverflow = undefined;
            backgroundState.forEach((value, element) => { element.inert = value; });
            backgroundState.clear();
        }
    }

    function showDialog(modal) {
        if (!isOpen(modal)) returnFocus.set(modal, document.activeElement);
        modal.style.display = 'block';
        modal.setAttribute('aria-hidden', 'false');
        syncBackground();
        (modal.querySelector('.close') || modal).focus({ preventScroll: true });
    }

    function clearSlides() {
        slideObserver?.disconnect();
        slideObserver = undefined;
        slideTimers.forEach(clearTimeout);
        slideTimers.clear();
    }

    function close(modal = topDialog()) {
        if (!modal || !isOpen(modal)) return;
        if (modal === projectModal) {
            if (isOpen(galleryModal)) close(galleryModal);
            clearSlides();
        } else {
            imageRequest++;
            clearTimeout(imageTimer);
            if (pendingImage) pendingImage.onload = pendingImage.onerror = null;
        }
        modal.style.display = 'none';
        modal.setAttribute('aria-hidden', 'true');
        syncBackground();
        const previous = returnFocus.get(modal);
        returnFocus.delete(modal);
        if (previous instanceof HTMLElement && previous.isConnected && !previous.closest('[inert]')) previous.focus({ preventScroll: true });
    }

    function openProject(projectId) {
        const project = projects.find(item => item.id === projectId);
        if (!project) return;
        clearSlides();
        activeProject = project;
        const screenshots = project.screenshots.slice(0, 3);
        const content = [
            ['Описание', `<div class="story-textblock__body description-text">${escapeHTML(project.description || '')}</div>`],
            ['Возможности', `<ul class="features-list">${(project.features || []).map(item => `<li>${escapeHTML(item)}</li>`).join('')}</ul>`],
            ['Технологии', `<ul class="tech-list">${(project.tech || []).map(item => `<li>${escapeHTML(item)}</li>`).join('')}</ul>`]
        ];
        const shell = document.getElementById('projectModalContent');
        shell.innerHTML = `
            <span class="close" role="button" tabindex="0" data-action="close-modal" aria-label="Закрыть проект">&times;</span>
            <header class="story-modal__header">
                <h2 class="story-modal__title" id="projectModalTitle">${escapeHTML(project.name)}</h2>
                <p class="story-modal__subtitle">${project.category.includes('ios-apps') ? 'iOS Приложение' : 'Веб-сайт'}</p>
            </header>
            <div class="project-slides" id="projectSlides">${screenshots.map((source, index) => `
                <section class="modal-slide" data-slide-index="${index}">
                    <div class="modal-slide__media">
                        <img src="${escapeHTML(source)}" alt="${escapeHTML(project.name)} — экран ${index + 1}" loading="eager" role="button" tabindex="0" data-action="open-gallery" aria-haspopup="dialog">
                    </div>
                    <div class="modal-slide__text">
                        <div class="story-textblock">
                            <div class="story-textblock__title">${content[index][0]}</div>
                            ${content[index][1]}
                        </div>
                    </div>
                </section>`).join('')}
            </div>`;
        markImagesLoaded(shell);
        showDialog(projectModal);
        const slides = shell.querySelectorAll('.modal-slide');
        if (!('IntersectionObserver' in window)) {
            slides.forEach(slide => slide.classList.add('is-visible'));
            return;
        }
        let revealIndex = 0;
        slideObserver = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                const timer = setTimeout(() => {
                    slideTimers.delete(timer);
                    entry.target.classList.add('is-visible');
                }, reduceMotion() ? 0 : revealIndex++ * 120);
                slideTimers.add(timer);
                slideObserver.unobserve(entry.target);
            });
        }, { threshold: 0.35, root: document.getElementById('projectSlides') });
        slides.forEach(slide => slideObserver.observe(slide));
    }

    function updateGalleryImage() {
        const image = document.getElementById('galleryImage');
        const container = galleryModal.querySelector('.gallery-image-container');
        const source = galleryImages[galleryIndex];
        if (!source) return;
        const request = ++imageRequest;
        clearTimeout(imageTimer);
        if (pendingImage) pendingImage.onload = pendingImage.onerror = null;
        container.classList.add('loading');
        image.style.opacity = '0';
        image.alt = `${galleryTitle} — экран ${galleryIndex + 1}`;
        document.getElementById('currentImage').textContent = String(galleryIndex + 1);
        galleryModal.querySelectorAll('.gallery-thumbnail').forEach((thumbnail, index) => {
            thumbnail.classList.toggle('active', index === galleryIndex);
            thumbnail.setAttribute('aria-current', String(index === galleryIndex));
        });
        pendingImage = new Image();
        pendingImage.onload = () => {
            if (request !== imageRequest) return;
            image.src = source;
            image.classList.add('loaded');
            container.classList.remove('loading');
            imageTimer = setTimeout(() => {
                if (request === imageRequest) image.style.opacity = '1';
            }, reduceMotion() ? 0 : 100);
        };
        pendingImage.onerror = () => {
            if (request !== imageRequest) return;
            image.src = source;
            container.classList.remove('loading');
            image.style.opacity = '1';
        };
        pendingImage.src = source;
    }

    function openGallery() {
        if (!activeProject?.screenshots.length) return;
        galleryImages = activeProject.screenshots.slice(0, 3);
        galleryIndex = 0;
        galleryTitle = activeProject.name;
        document.getElementById('galleryTitle').textContent = galleryTitle;
        document.getElementById('totalImages').textContent = String(galleryImages.length);
        const thumbnails = document.getElementById('galleryThumbnails');
        thumbnails.replaceChildren(...galleryImages.map((source, index) => {
            const thumbnail = document.createElement('img');
            thumbnail.src = source;
            thumbnail.alt = `Галерея проекта ${index + 1}`;
            thumbnail.className = 'gallery-thumbnail';
            thumbnail.tabIndex = 0;
            thumbnail.setAttribute('role', 'button');
            thumbnail.dataset.action = 'gallery-select';
            thumbnail.dataset.imageIndex = String(index);
            return thumbnail;
        }));
        updateGalleryImage();
        showDialog(galleryModal);
    }

    function selectImage(index) {
        if (!galleryImages.length) return;
        galleryIndex = (index + galleryImages.length) % galleryImages.length;
        updateGalleryImage();
    }

    function changeImage(direction) {
        selectImage(galleryIndex + direction);
    }

    function handleKeydown(event) {
        const modal = topDialog();
        if (!modal) return false;
        if (event.key === 'Escape') {
            event.preventDefault();
            close(modal);
            return true;
        }
        if (modal === galleryModal && ['ArrowLeft', 'ArrowRight'].includes(event.key)) {
            event.preventDefault();
            changeImage(event.key === 'ArrowLeft' ? -1 : 1);
            return true;
        }
        if (event.key === 'Tab') {
            const focusable = [...modal.querySelectorAll('a[href], button, [tabindex="0"]')].filter(element => element.getClientRects().length && !element.closest('[inert]'));
            const first = focusable[0];
            const last = focusable.at(-1);
            if (!first) {
                event.preventDefault();
                modal.focus();
            } else if (event.shiftKey && (document.activeElement === first || document.activeElement === modal)) {
                event.preventDefault();
                last.focus();
            } else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault();
                first.focus();
            }
        }
        return false;
    }

    let touchStart;
    galleryModal.addEventListener('touchstart', event => {
        const touch = event.changedTouches[0];
        touchStart = { x: touch.screenX, y: touch.screenY };
    }, { passive: true });
    galleryModal.addEventListener('touchend', event => {
        if (!touchStart) return;
        const touch = event.changedTouches[0];
        const x = touchStart.x - touch.screenX;
        const y = touchStart.y - touch.screenY;
        if (Math.abs(x) > Math.abs(y) && Math.abs(x) > 50) changeImage(x > 0 ? 1 : -1);
        touchStart = undefined;
    }, { passive: true });
    galleryModal.addEventListener('touchcancel', () => { touchStart = undefined; }, { passive: true });
    window.addEventListener('pagehide', event => {
        if (event.persisted) return;
        clearSlides();
        clearTimeout(imageTimer);
        imageRequest++;
        if (pendingImage) pendingImage.onload = pendingImage.onerror = null;
    });

    return { openProject, openGallery, close, changeImage, selectImage, handleKeydown };
}
