(function () {
    var STORAGE_KEY = 'persona-theme';
    var MOTION_KEY = 'persona-nav-motion';
    var EXIT_MS = 175;
    var isNavigating = false;
    var enterCleanupTimer = null;

    function getInitialTheme() {
        try {
            var saved = localStorage.getItem(STORAGE_KEY);
            if (saved === 'dark' || saved === 'light') {
                return saved;
            }
        } catch (e) {}
        return 'light';
    }

    function updateToggleUI(theme) {
        var btn = document.getElementById('theme-toggle');
        if (!btn) return;
        var isDark = theme === 'dark';
        btn.setAttribute('aria-pressed', isDark ? 'true' : 'false');
        var lightOpt = btn.querySelector('[data-theme-opt="light"]');
        var darkOpt = btn.querySelector('[data-theme-opt="dark"]');
        if (lightOpt) lightOpt.classList.toggle('active', !isDark);
        if (darkOpt) darkOpt.classList.toggle('active', isDark);
    }

    function applyTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        try {
            localStorage.setItem(STORAGE_KEY, theme);
        } catch (e) {}
        updateToggleUI(theme);
    }

    function prefersReducedMotion() {
        return Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    }

    function consumeNavMotion() {
        try {
            var val = sessionStorage.getItem(MOTION_KEY);
            sessionStorage.removeItem(MOTION_KEY);
            if (val === 'forward' || val === 'back' || val === 'lang-to-id' || val === 'lang-to-en') {
                return val;
            }
        } catch (e) {}
        return 'initial';
    }

    function triggerEnterAnimation(direction) {
        var root = document.documentElement;
        clearTimeout(enterCleanupTimer);
        root.removeAttribute('data-nav-leave');
        root.setAttribute('data-nav-enter', direction || 'initial');
        enterCleanupTimer = setTimeout(function () {
            root.removeAttribute('data-nav-enter');
        }, 560);
    }

    function navigateWithTransition(url, direction, opts) {
        if (!url || isNavigating) return;
        var dir = direction || 'forward';

        try {
            sessionStorage.setItem(MOTION_KEY, dir);
        } catch (e) {}

        if (prefersReducedMotion()) {
            isNavigating = true;
            window.location.href = url;
            return;
        }

        isNavigating = true;

        if (opts && opts.langBtn) {
            var switcher = opts.langBtn.closest('.lang-switcher');
            if (switcher) {
                var prevActive = switcher.querySelector('.lang-btn.active');
                if (prevActive && prevActive !== opts.langBtn) {
                    prevActive.classList.remove('active');
                }
                opts.langBtn.classList.add('active');
            }
        }

        document.documentElement.removeAttribute('data-nav-enter');
        document.documentElement.setAttribute('data-nav-leave', dir);

        setTimeout(function () {
            window.location.href = url;
        }, EXIT_MS);
    }

    var currentTheme = getInitialTheme();
    document.documentElement.setAttribute('data-theme', currentTheme);
    triggerEnterAnimation(consumeNavMotion());

    window.PersonaNav = {
        navigate: navigateWithTransition,
    };

    window.addEventListener('pageshow', function (event) {
        isNavigating = false;
        document.documentElement.removeAttribute('data-nav-leave');
        if (event && event.persisted) {
            document.documentElement.removeAttribute('data-nav-enter');
            void document.documentElement.offsetWidth;
            triggerEnterAnimation('back');
        }
    });

    document.addEventListener('DOMContentLoaded', function () {
        var active = document.documentElement.getAttribute('data-theme') || currentTheme;
        updateToggleUI(active);
        var btn = document.getElementById('theme-toggle');
        if (btn) {
            btn.addEventListener('click', function () {
                var isDark = document.documentElement.getAttribute('data-theme') === 'dark';
                applyTheme(isDark ? 'light' : 'dark');
            });
        }
    });

    document.addEventListener('click', function (e) {
        if (e.defaultPrevented || isNavigating) return;
        if (e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;

        var link = e.target && e.target.closest ? e.target.closest('a[href]') : null;
        if (!link) return;
        if (link.target === '_blank' || link.hasAttribute('download')) return;

        var rawHref = link.getAttribute('href');
        if (!rawHref || rawHref.charAt(0) === '#') return;

        var targetUrl;
        try {
            targetUrl = new URL(link.href, window.location.href);
        } catch (err) {
            return;
        }
        if (targetUrl.origin !== window.location.origin) return;

        if (link.classList.contains('lang-btn')) {
            if (link.classList.contains('active') || targetUrl.pathname === window.location.pathname) {
                e.preventDefault();
                return;
            }
            e.preventDefault();
            var toId = /\/id(\/|$)/.test(targetUrl.pathname);
            navigateWithTransition(link.href, toId ? 'lang-to-id' : 'lang-to-en', { langBtn: link });
            return;
        }

        if (targetUrl.pathname === window.location.pathname && targetUrl.hash) return;

        var isBackNav = Boolean(
            link.closest('header .eyebrow') ||
            link.classList.contains('btn-home') ||
            link.id === 'overall-unlock-banner'
        );

        e.preventDefault();
        navigateWithTransition(link.href, isBackNav ? 'back' : 'forward');
    });
})();
