document.addEventListener('DOMContentLoaded', () => {
    // ----------------------------------------------------
    // 1. Sticky Header Scroll Effect
    // ----------------------------------------------------
    const header = document.querySelector('.header');
    
    const checkScroll = () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };
    
    window.addEventListener('scroll', checkScroll);
    checkScroll(); // Run once in case user loads page scrolled down

    // ----------------------------------------------------
    // 2. Mobile Menu Drawer Toggle
    // ----------------------------------------------------
    const mobileNavToggle = document.querySelector('.mobile-nav-toggle');
    const mobileMenuOverlay = document.querySelector('.mobile-menu-overlay');
    const mobileMenuClose = document.querySelector('.mobile-menu-close');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link, .mobile-btn');

    const openMobileMenu = () => {
        mobileMenuOverlay.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent background scrolling
    };

    const closeMobileMenu = () => {
        mobileMenuOverlay.classList.remove('active');
        document.body.style.overflow = '';
    };

    mobileNavToggle.addEventListener('click', openMobileMenu);
    mobileMenuClose.addEventListener('click', closeMobileMenu);

    // Close mobile menu when a link is clicked
    mobileNavLinks.forEach(link => {
        link.addEventListener('click', closeMobileMenu);
    });

    // ----------------------------------------------------
    // 3. Instagram Trigger - Custom Toast Behavior
    // ----------------------------------------------------
    const instagramButtons = document.querySelectorAll('.instagram-trigger');
    const toastContainer = document.getElementById('toast-container');

    const showInstagramToast = (e) => {
        // Prevent default action if it's an anchor tag or submit button
        e.preventDefault();

        // Create a new toast element
        const toast = document.createElement('div');
        toast.className = 'toast';
        
        toast.innerHTML = `
            <div class="toast-icon">
                <i data-lucide="instagram"></i>
            </div>
            <div class="toast-body">
                <div class="toast-title">Instagram Coming Soon!</div>
                <div class="toast-desc">Our spices are cooking and our feed is simmering. Stay tuned!</div>
            </div>
            <button class="toast-close" aria-label="Close notification">
                <i data-lucide="x"></i>
            </button>
        `;

        // Append to container
        toastContainer.appendChild(toast);
        
        // Re-run Lucide icon initialization for the new toast content
        if (window.lucide) {
            window.lucide.createIcons();
        }

        // Trigger slide-in animation
        setTimeout(() => {
            toast.classList.add('show');
        }, 50);

        // Auto-dismiss handler
        const dismissTimeout = setTimeout(() => {
            dismissToast(toast);
        }, 4500);

        // Manual close handler
        const closeBtn = toast.querySelector('.toast-close');
        closeBtn.addEventListener('click', () => {
            clearTimeout(dismissTimeout);
            dismissToast(toast);
        });
    };

    const dismissToast = (toast) => {
        toast.classList.remove('show');
        
        // Wait for CSS transition to complete before removing element from DOM
        toast.addEventListener('transitionend', function handler() {
            toast.removeEventListener('transitionend', handler);
            toast.remove();
        });
    };

    // Attach listener to all Instagram triggers
    instagramButtons.forEach(btn => {
        btn.addEventListener('click', showInstagramToast);
    });

    // ----------------------------------------------------
    // 4. Scroll Reveal Animations (IntersectionObserver)
    // ----------------------------------------------------
    // Add "fade-in" class to sections we want to animate
    const animatedSections = document.querySelectorAll('.menu-section, .philosophy-section, .cta-banner');
    animatedSections.forEach(section => section.classList.add('fade-in'));

    const scrollObserverOptions = {
        root: null,
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };

    const scrollObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Stop observing once visible
            }
        });
    }, scrollObserverOptions);

    animatedSections.forEach(section => {
        scrollObserver.observe(section);
    });
});
