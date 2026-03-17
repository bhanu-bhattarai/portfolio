// Toggle Full Resume Section
function toggleFullResume(buttonElement) {
    const resumeContainer = document.getElementById('resumeContainer');

    resumeContainer
        .classList
        .toggle('collapsed');
    buttonElement
        .classList
        .toggle('collapsed');
}

// Toggle Resume Sections
function toggleSection(headerElement) {
    const contentElement = headerElement.nextElementSibling;
    const icon = headerElement.querySelector('.toggle-icon');

    contentElement
        .classList
        .toggle('collapsed');
    icon
        .classList
        .toggle('collapsed');
}

// Mobile Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navMenu
            .classList
            .toggle('active');
    });
}

// Close menu when a link is clicked
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu
            .classList
            .remove('active');
    });
});

// Smooth scroll for navigation links
document
    .querySelectorAll('a[href^="#"]')
    .forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            }
        });
    });

// Active navigation link highlighting
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link
            .classList
            .remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link
                .classList
                .add('active');
        }
    });
});

// Intersection Observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function (entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe project cards and skill categories
document
    .querySelectorAll('.project-card, .skill-category, .stat')
    .forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

// Form handling for contact section (placeholder)
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Thank you for your message! I will get back to you soon.');
        contactForm.reset();
    });
}

// Add some interactivity to project cards
document
    .querySelectorAll('.project-card')
    .forEach(card => {
        card.addEventListener('mouseenter', function () {
            this.style.transform = 'translateY(-8px) scale(1.02)';
        });

        card.addEventListener('mouseleave', function () {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

// Scroll to top button functionality
window.addEventListener('scroll', () => {
    const scrollPercent = window.scrollY / (
        document.documentElement.scrollHeight - window.innerHeight
    );
    // You can use this to show a scroll-to-top button or progress indicator
});

function downloadResumePDF() {
    fetch('./Bhanu_Bhattarai_Resume.pdf')
        .then(response => response.blob())
        .then(blob => {
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = 'Bhanu_Bhattarai_Resume.pdf';
            link.style.display = 'none';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            window.URL.revokeObjectURL(url);
        })
        .catch(error => console.error('Error downloading resume:', error));
}

function printResume() {
    const pdfModal = document.getElementById('pdfModal');
    pdfModal.style.display = 'flex';
}

function closePDFModal() {
    const pdfModal = document.getElementById('pdfModal');
    pdfModal.style.display = 'none';
}

function printPDFModal() {
    window.print();
}

// Close modal when clicking outside of it
document.addEventListener('DOMContentLoaded', function () {
    const pdfModal = document.getElementById('pdfModal');
    if (pdfModal) {
        pdfModal.addEventListener('click', function (event) {
            if (event.target === pdfModal) {
                closePDFModal();
            }
        });
    }
});

// Close modal with Escape key
document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
        closePDFModal();
    }
});

console.log('Portfolio website loaded successfully!');
