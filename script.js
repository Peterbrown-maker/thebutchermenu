// Magazine Navigation System
document.addEventListener('DOMContentLoaded', function() {
    // Initialize table of contents navigation
    const tocItems = document.querySelectorAll('.toc-item');
    const menuSections = document.querySelectorAll('.menu-section');

    tocItems.forEach(item => {
        item.addEventListener('click', function() {
            const sectionId = this.getAttribute('data-section');
            const targetSection = document.getElementById(sectionId);
            
            if (targetSection) {
                // Smooth scroll to section with offset for header
                const headerOffset = 80;
                const targetPosition = targetSection.getBoundingClientRect().top + window.scrollY - headerOffset;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });

                // Add highlight effect
                targetSection.style.animation = 'none';
                setTimeout(() => {
                    targetSection.style.animation = 'highlightPulse 0.6s ease-out';
                }, 10);
            }
        });

        // Hover effect
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px)';
        });

        item.addEventListener('mouseleave', function() {
            this.style.transform = '';
        });
    });

    // Smooth scroll behavior for all anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // Scroll animations for menu cards
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe menu cards for animation on scroll
    document.querySelectorAll('.menu-card, .combo-card, .sharing-card, .toc-item').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });

    // Scroll indicator click
    const scrollIndicator = document.querySelector('.scroll-indicator');
    if (scrollIndicator) {
        scrollIndicator.addEventListener('click', function() {
            const tocSection = document.querySelector('.table-of-contents');
            if (tocSection) {
                tocSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }

    // Print functionality
    document.addEventListener('keydown', function(e) {
        if ((e.ctrlKey || e.metaKey) && e.key === 'p') {
            window.print();
        }
    });

    // Keyboard navigation for TOC items
    document.addEventListener('keydown', function(e) {
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
            const tocItems = Array.from(document.querySelectorAll('.toc-item'));
            if (tocItems.length > 1) {
                const currentIndex = tocItems.findIndex(item => {
                    return item.getBoundingClientRect().top < window.innerHeight &&
                           item.getBoundingClientRect().top > 0;
                });
                
                let nextIndex = currentIndex;
                if (e.key === 'ArrowRight') {
                    nextIndex = Math.min(currentIndex + 1, tocItems.length - 1);
                } else {
                    nextIndex = Math.max(currentIndex - 1, 0);
                }
                
                tocItems[nextIndex].click();
            }
        }
    });

    // Add hover effects to interactive elements
    document.querySelectorAll('.menu-card, .combo-card, .sharing-card').forEach(item => {
        item.addEventListener('click', function() {
            this.style.transform = 'scale(0.98)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
        });
    });

    // Active section tracking
    const sections = document.querySelectorAll('.menu-section');
    window.addEventListener('scroll', function() {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        tocItems.forEach(item => {
            item.style.borderColor = '';
            if (item.getAttribute('data-section') === current) {
                item.style.borderColor = 'var(--primary)';
            }
        });
    });
});

// Add CSS animation keyframe for highlight pulse
const style = document.createElement('style');
style.textContent = `
    @keyframes highlightPulse {
        0% { background-color: rgba(232, 149, 79, 0.3); }
        100% { background-color: transparent; }
    }
`;
document.head.appendChild(style);
