document.addEventListener('DOMContentLoaded', () => {
    const mobileToggle = document.querySelector('.mobile-toggle');
    const nav = document.querySelector('.nav');

    if (mobileToggle) {
        mobileToggle.addEventListener('click', () => {
            nav.classList.toggle('active');
            const icon = mobileToggle.querySelector('i');
            if (nav.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-xmark');
            } else {
                icon.classList.remove('fa-xmark');
                icon.classList.add('fa-bars');
            }
        });
    }

    // Close menu when clicking a link
    document.querySelectorAll('.nav a').forEach(link => {
        link.addEventListener('click', () => {
            nav.classList.remove('active');
            const icon = mobileToggle ? mobileToggle.querySelector('i') : null;
            if (icon) {
                icon.classList.remove('fa-xmark');
                icon.classList.add('fa-bars');
            }
        });
    });

    // Magical Sparkle Effect
    const sparkleContainer = document.querySelector('.sparkle-container');
    if (sparkleContainer) {
        function createSparkle() {
            const sparkle = document.createElement('div');
            sparkle.classList.add('sparkle');

            // Random position inside the container
            const top = Math.random() * 100;
            const left = Math.random() * 100;

            // Random size variation - smaller as requested
            const size = Math.random() * 3 + 1.5;

            // Random animation duration and delay - faster/more active
            const duration = Math.random() * 1 + 0.5;
            const delay = Math.random() * 0.5;

            sparkle.style.top = `${top}%`;
            sparkle.style.left = `${left}%`;
            sparkle.style.width = `${size}px`;
            sparkle.style.height = `${size}px`;
            sparkle.style.animationDuration = `${duration}s`;
            sparkle.style.animationDelay = `${delay}s`;

            sparkleContainer.appendChild(sparkle);

            // Remove sparkle after animation to keep DOM clean
            setTimeout(() => {
                sparkle.remove();
            }, (duration + delay) * 1000);
        }

        // Create initial sparkles
        for (let i = 0; i < 40; i++) {
            createSparkle();
        }

        // Keep creating sparkles at a higher frequency
        setInterval(createSparkle, 80);
    }

    // FAQ Accordion
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');

            // Close all other items
            faqItems.forEach(otherItem => {
                otherItem.classList.remove('active');
            });

            // Toggle current item
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });

    // Form Submission Status
    const urlParams = new URLSearchParams(window.location.search);
    const status = urlParams.get('status');
    if (status === 'success') {
        alert('Thank you! Your message has been sent successfully. Marie will get back to you soon.');
    } else if (status === 'error') {
        alert('Oops! Something went wrong while sending your message. Please try again or contact Marie directly.');
    }
});
