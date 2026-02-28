document.addEventListener('DOMContentLoaded', () => {
    /* --- 1. Dynamic Year --- */
    const yearSpan = document.getElementById('current-year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    /* --- 2. Scroll Progress Bar --- */
    const progressBar = document.getElementById('scroll-progress');
    window.addEventListener('scroll', () => {
        const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
        const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrollPercentage = (scrollTop / scrollHeight) * 100;
        progressBar.style.width = scrollPercentage + '%';
    });

    /* --- 3. Sticky Navbar Blur Effect --- */
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    /* --- 4. Scroll Reveal Animations (Intersection Observer) --- */
    const revealElements = document.querySelectorAll('.reveal-fade-up, .reveal-scale-up');

    const revealOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealObserver = new IntersectionObserver(function (entries, observer) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, revealOptions);

    revealElements.forEach(el => {
        revealObserver.observe(el);
    });

    /* --- 5. Staggered Letter Pop Animation --- */
    const titleElement = document.getElementById('stagger-title');
    const subtitleElement = document.getElementById('subtitle-fade');

    if (titleElement) {
        const text = titleElement.textContent;
        titleElement.textContent = ''; // clear original text

        // Settings
        const staggerDelay = 0.1; // 0.1s stagger per letter
        const startDelay = 0.2; // Delay before first letter starts
        let totalAnimationTime = 0;

        // Wrap each letter in a span
        for (let i = 0; i < text.length; i++) {
            const char = text[i];
            const span = document.createElement('span');
            span.textContent = char;

            // Standard space handling
            if (char === ' ') {
                span.innerHTML = '&nbsp;';
            }

            span.classList.add('letter');

            // Increment CSS transition delay for each letter
            const currentDelay = startDelay + (i * staggerDelay);
            span.style.animationDelay = `${currentDelay}s`;

            titleElement.appendChild(span);
            totalAnimationTime = currentDelay;
        }

        // Show subtitle after entire word finishes popping (plus 0.8s offset as requested)
        if (subtitleElement) {
            const subtitleDelay = (totalAnimationTime + 1.0 + 0.8) * 1000; // 1s is letter animation duration
            setTimeout(() => {
                subtitleElement.classList.add('show');
            }, subtitleDelay);
        }
    }

    /* --- 6. Word-by-Word Dance Animation (Vision Section) --- */
    const visionTextElement = document.getElementById('vision-dance-text');
    if (visionTextElement) {
        const words = visionTextElement.textContent.trim().split(/\s+/);
        visionTextElement.textContent = ''; // clear original text

        // Wrap each word in a span
        const wordStaggerDelay = 0.12; // 0.12s delay between words

        words.forEach((word, index) => {
            const span = document.createElement('span');
            span.textContent = word;
            span.classList.add('word');

            // Increment CSS transition delay for each word
            span.style.animationDelay = `${index * wordStaggerDelay}s`;

            visionTextElement.appendChild(span);
        });

        // Use Intersection Observer for scroll trigger
        const visionObserverOptions = {
            threshold: 0.5, // Trigger when 50% visible
            rootMargin: "0px 0px -50px 0px"
        };

        const visionObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    visionTextElement.classList.add('animate-dance');
                    observer.unobserve(entry.target); // Animate only once
                }
            });
        }, visionObserverOptions);

        // Observe the vision section container, not just the text to trigger cleanly
        const visionSection = document.querySelector('.vision-container');
        if (visionSection) {
            visionObserver.observe(visionSection);
        } else {
            visionObserver.observe(visionTextElement);
        }
    }


    /* --- 7. 3D Hover Tilt Effect & Mouse Spotlight for Cards --- */
    const tiltCards = document.querySelectorAll('.tilt-card');

    tiltCards.forEach(card => {
        card.addEventListener('mousemove', e => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left; // x position within the element.
            const y = e.clientY - rect.top;  // y position within the element.

            // Set mouse position variables for CSS spotlight
            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);

            // Apply 3D Tilt only on desktop
            if (window.innerWidth > 768) {
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;

                const rotateX = ((y - centerY) / centerY) * -8;
                const rotateY = ((x - centerX) / centerX) * 8;

                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
            }
        });

        card.addEventListener('mouseleave', () => {
            if (window.innerWidth > 768) {
                card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
            }
        });
    });

    /* --- 7. Animated Background Particles (Light & Subtle) --- */
    const canvas = document.getElementById('particles-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let particlesArray = [];

        // Set canvas size
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        window.addEventListener('resize', () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            initParticles();
        });

        class Particle {
            constructor() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.size = Math.random() * 2 + 0.5; // very small particles
                this.speedX = Math.random() * 0.5 - 0.25; // drift slowly
                this.speedY = Math.random() * 0.5 - 0.25;
                // Opacity subtle
                this.opacity = Math.random() * 0.3 + 0.1;
            }

            update() {
                this.x += this.speedX;
                this.y += this.speedY;

                // Wrap around edges
                if (this.x > canvas.width) this.x = 0;
                if (this.x < 0) this.x = canvas.width;
                if (this.y > canvas.height) this.y = 0;
                if (this.y < 0) this.y = canvas.height;
            }

            draw() {
                ctx.fillStyle = `rgba(0, 225, 255, ${this.opacity})`;
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();
            }
        }

        function initParticles() {
            particlesArray = [];
            // Amount of particles depending on screen size
            const numberOfParticles = (canvas.width * canvas.height) / 15000;

            for (let i = 0; i < numberOfParticles; i++) {
                particlesArray.push(new Particle());
            }
        }

        function animateParticles() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            for (let i = 0; i < particlesArray.length; i++) {
                particlesArray[i].update();
                particlesArray[i].draw();
            }

            requestAnimationFrame(animateParticles);
        }

        // Start particle system
        initParticles();
        animateParticles();
    }
});
