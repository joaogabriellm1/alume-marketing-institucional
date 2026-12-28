/** Prepare entries before they intersect, so visible content never resets to zero. */
const boot = document.documentElement.classList.contains('reveal-boot');
const motion = matchMedia('(prefers-reduced-motion: reduce)');

if ('IntersectionObserver' in window && 'animate' in Element.prototype && !motion.matches) {
    const pending = new Map<HTMLElement, Animation>();
    const active = new Set<Animation>();
    const cardSelector =
        'article:not(.post-article), .case-card, .case-tile, .contact-card, .solution-card, .quote-card, .stats > div, .service-item';
    const prioritySelector = '.case-card, .case-tile, .article-card, .blog-card';
    const candidates = new Set<HTMLElement>();
    let observer: IntersectionObserver | undefined;

    const finish = (element: HTMLElement) => {
        const animation = pending.get(element);
        if (!animation) return;
        pending.delete(element);
        observer?.unobserve(element);
        active.add(animation);
        animation.play();
    };
    const restore = () => {
        document.documentElement.classList.remove('reveal-boot');
        observer?.disconnect();
        pending.forEach((animation) => animation.cancel());
        active.forEach((animation) => animation.cancel());
        pending.clear();
        active.clear();
    };

    try {
        document
            .querySelectorAll<HTMLElement>(
                `main h1, main h2, main p, main img, main ${cardSelector.split(', ').join(', main ')}, main [data-reveal]`,
            )
            .forEach((element) => {
                if (
                    element.closest(
                        'footer, dialog, .site-header, .clients__logos, [aria-hidden="true"]',
                    )
                )
                    return;
                if (element.parentElement?.closest(cardSelector + ', .agency-motion__video'))
                    return;
                if (
                    element.matches('img') &&
                    (getComputedStyle(element).position === 'absolute' ||
                        /background|ambient/.test(element.className))
                )
                    return;
                candidates.add(element);
            });
        document
            .querySelectorAll<HTMLElement>(
                '.hero__image, .brand-hero__image, .blog-hero__image, .agency-motion__video',
            )
            .forEach((element) => candidates.add(element));
        candidates.forEach((element) => {
            element.dataset.reveal ||= element.matches('img, .agency-motion__video')
                ? 'image'
                : 'up';
        });
        observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    const threshold = entry.target.matches(prioritySelector) ? 0.05 : 0.15;
                    if (entry.isIntersecting && entry.intersectionRatio >= threshold)
                        finish(entry.target as HTMLElement);
                });
            },
            { threshold: [0.05, 0.15] },
        );

        candidates.forEach((element) => {
            const bounds = element.getBoundingClientRect();
            // Already visible content, restored scroll positions and very tall blocks
            // must not disappear when the deferred module initializes.
            const inViewport = bounds.top < innerHeight && bounds.bottom > 0;
            const hero = element.closest('.hero, .brand-hero, .blog-hero');
            if (
                (inViewport && (!hero || !boot)) ||
                bounds.bottom <= 0 ||
                bounds.height > innerHeight * 2
            )
                return;
            const siblings = [...(element.parentElement?.children ?? [])].filter((child) =>
                candidates.has(child as HTMLElement),
            );
            const priority = element.matches(prioritySelector);
            const isCase = element.matches('.case-card, .case-tile');
            const delay = priority
                ? Math.min(Math.max(0, siblings.indexOf(element)), 2) * 40
                : Math.min(Math.max(0, siblings.indexOf(element)), 3) * 120;
            const image = element.dataset.reveal === 'image';
            const animation = element.animate(
                priority
                    ? [
                          { opacity: 0, translate: isCase ? '0 32px' : '0 40px', offset: 0 },
                          { opacity: 1, translate: isCase ? '0 20px' : '0 24px', offset: 0.35 },
                          { opacity: 1, translate: '0 0', offset: 1 },
                      ]
                    : [
                          {
                              opacity: 0,
                              translate: image ? '0 0' : '0 28px',
                              scale: image ? '1.04' : '1',
                          },
                          { opacity: 1, translate: '0 0', scale: '1' },
                      ],
                {
                    duration: isCase ? 1000 : priority ? 850 : 1100,
                    delay,
                    easing: isCase
                        ? 'cubic-bezier(0.25, 0.65, 0.35, 1)'
                        : 'cubic-bezier(0.22, 1, 0.36, 1)',
                    fill: 'both',
                },
            );
            animation.pause();
            pending.set(element, animation);
            animation.finished.then(
                () => {
                    active.delete(animation);
                    // Release animated properties so hover/focus and existing styles keep control.
                    animation.cancel();
                },
                () => active.delete(animation),
            );
            if (hero && inViewport) finish(element);
            else observer?.observe(element);
        });
        document.addEventListener('focusin', (event) => {
            if (!(event.target instanceof Element)) return;
            pending.forEach((animation, element) => {
                if (element.contains(event.target as Node)) {
                    pending.delete(element);
                    observer?.unobserve(element);
                    animation.cancel();
                }
            });
        });
        window.addEventListener('beforeprint', restore);
        window.addEventListener('pagehide', restore);
        motion.addEventListener('change', () => {
            if (motion.matches) restore();
        });
    } catch {
        // Progressive enhancement: an initialization failure cannot hide content.
        restore();
    }
}

// Release the pre-paint hero guard after preparing entries (or when motion is disabled).
document.documentElement.classList.remove('reveal-boot');
