// Navigation toggle (hamburger opens compact dropdown)
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navDropdown = document.querySelector('.nav-dropdown');

if (hamburger) {
    hamburger.addEventListener('click', (e) => {
        // toggle legacy nav-menu if present, otherwise toggle nav-dropdown
        if (navMenu) {
            navMenu.classList.toggle('show');
        }
        if (navDropdown) {
            navDropdown.classList.toggle('show');
            // update aria state
            navDropdown.setAttribute('aria-hidden', navDropdown.classList.contains('show') ? 'false' : 'true');
        }
        hamburger.classList.toggle('active');
        e.stopPropagation();
    });

    // close dropdown when clicking outside
    document.addEventListener('click', (e) => {
        if (navDropdown && navDropdown.classList.contains('show')) {
            const target = e.target;
            if (!navDropdown.contains(target) && !hamburger.contains(target)) {
                navDropdown.classList.remove('show');
                navDropdown.setAttribute('aria-hidden', 'true');
                hamburger.classList.remove('active');
            }
        }
    });
}

// Smooth scroll for navigation links
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        if (navMenu && navMenu.classList.contains('show')) {
            navMenu.classList.remove('show');
        }
        if (navDropdown && navDropdown.classList.contains('show')) {
            navDropdown.classList.remove('show');
            navDropdown.setAttribute('aria-hidden', 'true');
        }
        if (hamburger && hamburger.classList.contains('active')) {
            hamburger.classList.remove('active');
        }
        link.classList.add('active');
        navLinks.forEach(otherLink => {
            if (otherLink !== link) {
                otherLink.classList.remove('active');
            }
        });
    });
});

// Update active nav link on scroll
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// Form submission with animation
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = contactForm.querySelector('.btn-primary');
        const originalText = btn.textContent;
        
        btn.textContent = '✓ Message Sent!';
        btn.style.animation = 'pulse 0.6s ease';
        
        setTimeout(() => {
            btn.textContent = originalText;
            btn.style.animation = 'none';
        }, 2000);
        
        contactForm.reset();
    });
}

// Enhanced scroll animation for elements
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
const animateElements = document.querySelectorAll('.project-card, .cert-card, .skill-category, .timeline-content');
animateElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Smooth scroll behavior
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Mobile responsiveness for navigation
window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
        if (navMenu) {
            navMenu.classList.remove('show');
        }
        if (hamburger) {
            hamburger.classList.remove('active');
        }
    }
});

// Add scroll effect to navbar with animation
let lastScrollTop = 0;
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.1)';
        navbar.style.animation = 'slideDown 0.3s ease';
    } else {
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.05)';
    }
    lastScrollTop = window.scrollY;
});

// Add hover animation to skill bars
const skillBars = document.querySelectorAll('.skill-bar');
skillBars.forEach(bar => {
    bar.addEventListener('mouseenter', () => {
        const progress = bar.querySelector('.skill-progress');
        progress.style.animation = 'pulse 0.5s ease';
    });
});

// Add animation to buttons on hover
const buttons = document.querySelectorAll('.btn');
buttons.forEach(btn => {
    btn.addEventListener('mouseenter', () => {
        btn.style.animation = 'bounce 0.4s ease';
    });
    btn.addEventListener('animationend', () => {
        btn.style.animation = 'none';
    });
});

// Animate numbers in skills section
function animateSkillProgress() {
    const progressBars = document.querySelectorAll('.skill-progress');
    progressBars.forEach(bar => {
        const width = bar.style.width;
        bar.style.width = '0';
        setTimeout(() => {
            bar.style.animation = 'progressFill 1.5s ease-out forwards';
            bar.style.width = width;
        }, 100);
    });
}

// Trigger skill animation when section is visible
const skillsSection = document.getElementById('skills');
if (skillsSection) {
    const skillsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateSkillProgress();
                skillsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    skillsObserver.observe(skillsSection);
}


const slider = document.getElementById("certSlider");

function slideLeft() {
    slider.scrollBy({
        left: -350,
        behavior: "smooth"
    });
}

function slideRight() {
    slider.scrollBy({
        left: 350,
        behavior: "smooth"
    });
}

/* Auto Slide */
setInterval(() => {
    slider.scrollBy({
        left: 350,
        behavior: "smooth"
    });

    if (
        slider.scrollLeft + slider.clientWidth >=
        slider.scrollWidth - 10
    ) {
        slider.scrollTo({
            left: 0,
            behavior: "smooth"
        });
    }
}, 4000);




const projectSlider = document.getElementById("projectSlider");

function projectSlideLeft() {
    projectSlider.scrollBy({
        left: -400,
        behavior: "smooth"
    });
}

function projectSlideRight() {
    projectSlider.scrollBy({
        left: 400,
        behavior: "smooth"
    });
}

/* Auto Slide */

setInterval(() => {

    projectSlider.scrollBy({
        left: 400,
        behavior: "smooth"
    });

    if (
        projectSlider.scrollLeft +
        projectSlider.clientWidth >=
        projectSlider.scrollWidth - 10
    ) {
        projectSlider.scrollTo({
            left: 0,
            behavior: "smooth"
        });
    }

}, 5000);







const slider = document.getElementById("slider");

function slide(direction) {
    const card = document.querySelector(".achievement-card");
    const cardWidth = card.offsetWidth + 20; // card + gap

    slider.scrollLeft += direction * cardWidth;
}

/* Auto slide (fixed loop) */
setInterval(() => {
    const card = document.querySelector(".achievement-card");
    const cardWidth = card.offsetWidth + 20;

    if (slider.scrollLeft + slider.clientWidth >= slider.scrollWidth) {
        slider.scrollTo({ left: 0, behavior: "smooth" });
    } else {
        slider.scrollBy({ left: cardWidth, behavior: "smooth" });
    }
}, 3000);

/* Modal */
function openModal(card) {
    document.getElementById("modal").style.display = "flex";
    document.getElementById("modalImg").src = card.querySelector("img").src;
    document.getElementById("modalTitle").innerText = card.querySelector("h3").innerText;
    document.getElementById("modalText").innerText = card.querySelector("p").innerText;
}

function closeModal() {
    document.getElementById("modal").style.display = "none";
}







const hamburger = document.querySelector(".hamburger");
const navDropdown = document.querySelector(".nav-dropdown");

hamburger.addEventListener("click", () => {
    navDropdown.classList.toggle("active");
});




const menuToggle = document.getElementById("menuToggle");
const navMenu = document.querySelector(".nav-menu");

menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("active");
});

/* Close menu after clicking a link */

document.querySelectorAll(".nav-menu a").forEach(link => {
    link.addEventListener("click", () => {
        navMenu.classList.remove("active");
    });
});



