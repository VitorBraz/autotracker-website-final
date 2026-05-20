document.addEventListener('DOMContentLoaded', () => {
    
    // Navbar Scroll Effect
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Scroll Reveal Animation
    const reveals = document.querySelectorAll('.reveal');

    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        const elementVisible = 100;

        reveals.forEach((reveal) => {
            const elementTop = reveal.getBoundingClientRect().top;
            if (elementTop < windowHeight - elementVisible) {
                reveal.classList.add('active');
            }
        });
    };

    // Parallax Effect on Hero Background
    const heroBgImg = document.querySelector('.hero-bg img');
    
    window.addEventListener('scroll', () => {
        const scrollPosition = window.pageYOffset;
        if(heroBgImg && scrollPosition < window.innerHeight) {
            heroBgImg.style.transform = `scale(1.1) translateY(${scrollPosition * 0.3}px)`;
        }
    });

    // Mouse Parallax on Hero Text for Cinematic Immersion
    const hero = document.querySelector('.hero');
    const heroContent = document.querySelector('.hero-content');
    
    if (hero && heroContent) {
        hero.addEventListener('mousemove', (e) => {
            const x = (e.clientX / window.innerWidth - 0.5) * 30;
            const y = (e.clientY / window.innerHeight - 0.5) * 30;
            heroContent.style.transform = `translate(${-x}px, ${-y}px)`;
        });
        
        hero.addEventListener('mouseleave', () => {
            heroContent.style.transform = `translate(0, 0)`;
            heroContent.style.transition = `transform 0.5s ease-out`;
        });
        
        hero.addEventListener('mouseenter', () => {
            heroContent.style.transition = `none`;
        });
    }

    // Lightbox for Feature Images (Click to Zoom)
    const modal = document.getElementById("imageModal");
    const modalImg = document.getElementById("modalImg");
    const featureImages = document.querySelectorAll(".feature-image img");
    const closeModal = document.querySelector(".close-modal");

    if (modal && featureImages.length > 0) {
        featureImages.forEach(img => {
            img.addEventListener("click", function() {
                modal.style.display = "flex";
                // Trigger reflow for animation
                setTimeout(() => {
                    modal.classList.add("show");
                }, 10);
                modalImg.src = this.src;
            });
        });

        // Close on X click
        if(closeModal) {
            closeModal.addEventListener("click", function() {
                modal.classList.remove("show");
                setTimeout(() => {
                    modal.style.display = "none";
                }, 300);
            });
        }

        // Close on background click
        modal.addEventListener("click", function(e) {
            if(e.target === modal) {
                modal.classList.remove("show");
                setTimeout(() => {
                    modal.style.display = "none";
                }, 300);
            }
        });
    }

    // Typewriter Effect
    const typewriterText = document.querySelector('.typewriter-text');
    if (typewriterText) {
        const words = ['100% seguro', 'monitorado 24h', 'sob controle', 'sempre visível'];
        let wordIndex = 0;
        let charIndex = words[0].length; // Começa com a primeira palavra já escrita
        let isDeleting = true;

        function type() {
            const currentWord = words[wordIndex];
            
            if (isDeleting) {
                typewriterText.textContent = currentWord.substring(0, charIndex - 1);
                charIndex--;
            } else {
                typewriterText.textContent = currentWord.substring(0, charIndex + 1);
                charIndex++;
            }

            let typeSpeed = isDeleting ? 40 : 80;

            if (!isDeleting && charIndex === currentWord.length) {
                typeSpeed = 2500; // Pausa longa no final da palavra para leitura
                isDeleting = true;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                wordIndex = (wordIndex + 1) % words.length;
                typeSpeed = 400; // Pausa antes de digitar a próxima
            }

            setTimeout(type, typeSpeed);
        }

        // Aguarda 2.5s antes de começar a apagar a primeira palavra
        setTimeout(type, 2500);
    }

    // Initial check for reveals on page load
    revealOnScroll();
    
    // Check reveals on scroll
    window.addEventListener('scroll', revealOnScroll);

    // Smooth Scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if(targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            
            if(targetElement) {
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
  
                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });
            }
        });
    });

});
