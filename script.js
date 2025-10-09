document.addEventListener('DOMContentLoaded', function() {

    // --- Navigation Menu Toggle for Mobile ---
    let menuIcon = document.querySelector('.menu-icon');
    let navbar = document.querySelector('.navbar');

    menuIcon.onclick = () => {
        menuIcon.classList.toggle('fa-times'); // Assuming you might want to change icon
        navbar.classList.toggle('active');
    };

    // --- Sticky Header and Active Nav Link on Scroll ---
    let sections = document.querySelectorAll('section');
    let navLinks = document.querySelectorAll('header nav a');
    
    window.onscroll = () => {
        let header = document.querySelector('.header');
        header.classList.toggle('sticky', window.scrollY > 100);

        sections.forEach(sec => {
            let top = window.scrollY;
            let offset = sec.offsetTop - 150;
            let height = sec.offsetHeight;
            let id = sec.getAttribute('id');

            if (top >= offset && top < offset + height) {
                navLinks.forEach(links => {
                    links.classList.remove('active');
                    document.querySelector('header nav a[href*=' + id + ']').classList.add('active');
                });
            }
        });
        
        // --- Close mobile nav on scroll ---
        menuIcon.classList.remove('fa-times');
        navbar.classList.remove('active');
    };

    // --- Typing Text Animation ---
    const typingText = document.querySelector('.typing-text');
    const words = ["MERN Stack Developer", "Frontend Developer", "Backend Developer"];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function type() {
        const currentWord = words[wordIndex];
        const currentChars = currentWord.substring(0, charIndex);
        typingText.textContent = currentChars;
        typingText.classList.add('stop-blinking');

        if (!isDeleting && charIndex < currentWord.length) {
            // Typing forward
            charIndex++;
            setTimeout(type, 100);
        } else if (isDeleting && charIndex > 0) {
            // Deleting
            charIndex--;
            setTimeout(type, 50);
        } else {
            // Switch to deleting or move to the next word
            isDeleting = !isDeleting;
            typingText.classList.remove('stop-blinking');
            if (!isDeleting) {
                wordIndex = (wordIndex + 1) % words.length;
            }
            setTimeout(type, 1200);
        }
    }

    type();

    // --- Scroll Reveal Animation (Optional - you would need to include the library) ---
    // This is a placeholder to show where you might add a library like ScrollReveal.js
    // To use this, you would need to add the following script to your HTML:
    // <script src="https://unpkg.com/scrollreveal"></script>
    /*
    if (typeof ScrollReveal !== 'undefined') {
        ScrollReveal({
            reset: true,
            distance: '80px',
            duration: 2000,
            delay: 200
        });

        ScrollReveal().reveal('.home-content, .heading', { origin: 'top' });
        ScrollReveal().reveal('.home-img, .skills-container, .projects-container, .contact form', { origin: 'bottom' });
        ScrollReveal().reveal('.home-content h1, .about-img', { origin: 'left' });
        ScrollReveal().reveal('.home-content p, .about-content', { origin: 'right' });
    } else {
        console.log("ScrollReveal library not found. Skipping animations.");
    }
    */
});
