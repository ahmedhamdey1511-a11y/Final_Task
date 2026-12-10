/* ==========================================================================
   CSS Learning Report - Interactive Behavior (script.js)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    const THEME_STORAGE_KEY = 'cssReportTheme';

    // Elements
    const themeToggleBtn = document.getElementById('themeToggle');
    const welcomeBtn = document.getElementById('welcomeBtn');
    const extraWelcomeTriggers = document.querySelectorAll('[data-open-welcome]');
    const welcomeModal = document.getElementById('welcomeModal');
    const closeModalBtn = document.getElementById('closeModalBtn');
    const closeModalIcon = document.getElementById('closeModalIcon');

    const toggleExtraBtn = document.getElementById('toggleExtraBtn');
    const extraContent = document.getElementById('extraContent');

    const backToTopBtn = document.getElementById('backToTopBtn');

    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    let lastFocusedElement = null;

    // ----------------------------------------------------------------------
    // 1. Dark / Light Mode with localStorage persistence
    // ----------------------------------------------------------------------
    function applyTheme(theme) {
        const isDark = theme === 'dark';
        document.body.classList.toggle('dark-mode', isDark);

        if (themeToggleBtn) {
            const iconSpan = themeToggleBtn.querySelector('.theme-icon');
            const labelSpan = themeToggleBtn.querySelector('.theme-label');

            if (iconSpan) {
                iconSpan.innerHTML = isDark ? '&#9728;' : '&#9790;';
            }
            if (labelSpan) {
                labelSpan.textContent = isDark ? 'Light Mode' : 'Dark Mode';
            }

            themeToggleBtn.setAttribute('aria-pressed', String(isDark));
            themeToggleBtn.setAttribute(
                'aria-label',
                isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'
            );
        }
    }

    function getSavedTheme() {
        try {
            return localStorage.getItem(THEME_STORAGE_KEY);
        } catch (err) {
            return null;
        }
    }

    function saveTheme(theme) {
        try {
            localStorage.setItem(THEME_STORAGE_KEY, theme);
        } catch (err) {
            // Ignore storage errors if localStorage is unavailable
        }
    }

    const savedTheme = getSavedTheme();
    if (savedTheme === 'dark' || savedTheme === 'light') {
        applyTheme(savedTheme);
    } else {
        applyTheme('light');
    }

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            const nextTheme = document.body.classList.contains('dark-mode') ? 'light' : 'dark';
            applyTheme(nextTheme);
            saveTheme(nextTheme);
        });
    }

    // ----------------------------------------------------------------------
    // 2. Welcome Modal
    // ----------------------------------------------------------------------
    function openWelcomeModal() {
        if (!welcomeModal) return;
        lastFocusedElement = document.activeElement;
        welcomeModal.hidden = false;
        document.body.style.overflow = 'hidden';

        if (closeModalBtn) {
            closeModalBtn.focus();
        }
    }

    function closeWelcomeModal() {
        if (!welcomeModal || welcomeModal.hidden) return;
        welcomeModal.hidden = true;
        document.body.style.overflow = '';

        if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
            lastFocusedElement.focus();
        }
    }

    if (welcomeBtn) {
        welcomeBtn.addEventListener('click', () => {
            closeMobileNav();
            openWelcomeModal();
        });
    }

    extraWelcomeTriggers.forEach((trigger) => {
        trigger.addEventListener('click', openWelcomeModal);
    });

    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', closeWelcomeModal);
    }

    if (closeModalIcon) {
        closeModalIcon.addEventListener('click', closeWelcomeModal);
    }

    if (welcomeModal) {
        welcomeModal.addEventListener('click', (event) => {
            if (event.target === welcomeModal) {
                closeWelcomeModal();
            }
        });
    }

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            closeWelcomeModal();
            closeMobileNav();
        }
    });

    // ----------------------------------------------------------------------
    // 3. Show More / Show Less Additional Content
    // ----------------------------------------------------------------------
    if (toggleExtraBtn && extraContent) {
        toggleExtraBtn.addEventListener('click', () => {
            const isCurrentlyHidden = extraContent.hidden;
            extraContent.hidden = !isCurrentlyHidden;
            toggleExtraBtn.setAttribute('aria-expanded', String(isCurrentlyHidden));
            toggleExtraBtn.textContent = isCurrentlyHidden ? 'Show Less' : 'Show More';
        });
    }

    // ----------------------------------------------------------------------
    // 4. Back to Top Floating Button & Active Nav Highlighting
    // ----------------------------------------------------------------------
    const sectionIds = Array.from(navLinks)
        .map((link) => link.getAttribute('href'))
        .filter((href) => href && href.startsWith('#'))
        .map((href) => href.slice(1));

    function updateScrollUI() {
        const scrollPosition = window.scrollY || window.pageYOffset;

        if (backToTopBtn) {
            backToTopBtn.classList.toggle('visible', scrollPosition > 280);
        }

        let currentSectionId = '';
        for (const id of sectionIds) {
            const target = document.getElementById(id);
            if (target) {
                const rect = target.getBoundingClientRect();
                if (rect.top <= 140) {
                    currentSectionId = id;
                }
            }
        }

        navLinks.forEach((link) => {
            const href = link.getAttribute('href');
            const isActive = currentSectionId && href === `#${currentSectionId}`;
            link.classList.toggle('active', Boolean(isActive));
        });
    }

    window.addEventListener('scroll', updateScrollUI, { passive: true });
    updateScrollUI();

    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // ----------------------------------------------------------------------
    // 5. Mobile Navigation Toggle
    // ----------------------------------------------------------------------
    function closeMobileNav() {
        if (!navMenu || !navToggle) return;
        navMenu.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
    }

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            const isOpen = navMenu.classList.toggle('open');
            navToggle.setAttribute('aria-expanded', String(isOpen));
        });
    }

    navLinks.forEach((link) => {
        link.addEventListener('click', () => {
            closeMobileNav();
        });
    });
});
