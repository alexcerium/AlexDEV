const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');

export const reduceMotion = () => motionPreference.matches;

export function markImagesLoaded(root = document) {
    root.querySelectorAll('img[loading], #heroImage').forEach(image => {
        const complete = () => {
            image.classList.add('loaded');
            image.removeEventListener('load', complete);
            image.removeEventListener('error', complete);
        };
        if (image.complete) complete();
        else {
            image.addEventListener('load', complete, { once: true });
            image.addEventListener('error', complete, { once: true });
        }
    });
}

export function initializeAnimations() {
    const observers = [];
    const timers = new Set();
    const frames = new Set();
    const schedule = (callback, delay) => {
        const timer = setTimeout(() => {
            timers.delete(timer);
            callback();
        }, reduceMotion() ? 0 : delay);
        timers.add(timer);
        return timer;
    };
    const frame = callback => {
        const id = requestAnimationFrame(() => {
            frames.delete(id);
            callback();
        });
        frames.add(id);
        return id;
    };
    const observe = (elements, callback, options) => {
        if (!elements.length) return;
        if (!('IntersectionObserver' in window)) {
            callback(elements.map(target => ({ target, isIntersecting: true })), { unobserve() {} });
            return;
        }
        const observer = new IntersectionObserver(callback, options);
        elements.forEach(element => observer.observe(element));
        observers.push(observer);
    };

    markImagesLoaded();

    const revealElements = [...document.querySelectorAll('.section-title, .about-content, .project-card, .diploma-wrapper, .contact-content')];
    revealElements.forEach(element => element.classList.add('reveal'));
    observe(revealElements, (entries, observer) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('active');
            observer.unobserve(entry.target);
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    observe([...document.querySelectorAll('.skills-grid')], (entries, observer) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            document.querySelectorAll('.skill-badge').forEach((badge, index) => {
                schedule(() => badge.classList.add('animate'), index * 100);
            });
            observer.unobserve(entry.target);
        });
    }, { threshold: 0.3, rootMargin: '0px 0px -100px 0px' });

    observe([...document.querySelectorAll('.skills-subsection')], (entries, observer) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('animate');
            schedule(() => {
                entry.target.querySelectorAll('.skill-badge').forEach((badge, index) => {
                    schedule(() => badge.classList.add('animate'), index * 50);
                });
            }, 200);
            observer.unobserve(entry.target);
        });
    }, { threshold: 0.3, rootMargin: '0px 0px -50px 0px' });

    observe([...document.querySelectorAll('.process-steps')], entries => {
        entries.forEach(entry => {
            entry.target.querySelectorAll('.process-step').forEach((step, index) => {
                step.classList.remove('animate');
                if (entry.isIntersecting) schedule(() => step.classList.add('animate'), index * 300);
            });
        });
    }, { threshold: 0.3, rootMargin: '0px 0px -100px 0px' });

    observe([...document.querySelectorAll('.featured-project')], (entries, observer) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            const section = entry.target;
            const metrics = [...section.querySelectorAll('.metric-item')];
            section.classList.add('active');
            observer.unobserve(section);
            const animateMetric = index => {
                if (index >= metrics.length) {
                    schedule(() => section.querySelector('.featured-cta')?.classList.add('active'), 1000);
                    return;
                }
                metrics[index].classList.add('active');
                schedule(() => {
                    metrics[index].classList.remove('active');
                    schedule(() => animateMetric(index + 1), 500);
                }, 3000);
            };
            schedule(() => animateMetric(0), 2000);
        });
    }, { threshold: 0.5 });

    const heroBackground = document.querySelector('.hero-background');
    const legalNavbar = document.querySelector('.legal-page') ? document.querySelector('.navbar') : null;
    let scrollFrame = 0;
    const updateScroll = () => {
        if (scrollFrame) return;
        scrollFrame = frame(() => {
            scrollFrame = 0;
            if (heroBackground) heroBackground.style.transform = reduceMotion() ? '' : `translateY(${window.scrollY * 0.5}px)`;
            if (legalNavbar) legalNavbar.style.background = window.scrollY > 100 ? 'rgba(10, 10, 11, 0.98)' : 'rgba(10, 10, 11, 0.95)';
        });
    };
    if (heroBackground || legalNavbar) window.addEventListener('scroll', updateScroll, { passive: true });

    document.querySelectorAll('.magnetic, #heroImage').forEach(element => {
        let pointerFrame = 0;
        element.addEventListener('mousemove', event => {
            if (reduceMotion()) return;
            if (pointerFrame) {
                cancelAnimationFrame(pointerFrame);
                frames.delete(pointerFrame);
            }
            pointerFrame = frame(() => {
                pointerFrame = 0;
                const rect = element.getBoundingClientRect();
                const x = event.clientX - rect.left - rect.width / 2;
                const y = event.clientY - rect.top - rect.height / 2;
                element.style.transform = element.id === 'heroImage'
                    ? `perspective(1000px) rotateX(${(y / rect.height) * -5}deg) rotateY(${(x / rect.width) * 5}deg) scale(1.02)`
                    : `translate(${x * 0.1}px, ${y * 0.1}px)`;
            });
        });
        element.addEventListener('mouseleave', () => {
            cancelAnimationFrame(pointerFrame);
            frames.delete(pointerFrame);
            pointerFrame = 0;
            element.style.transform = element.id === 'heroImage'
                ? 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)'
                : 'translate(0px, 0px)';
        });
    });

    window.addEventListener('pagehide', event => {
        if (event.persisted) return;
        timers.forEach(clearTimeout);
        frames.forEach(cancelAnimationFrame);
        observers.forEach(observer => observer.disconnect());
    });
}
