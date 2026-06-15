gsap.registerPlugin(ScrollTrigger);

const cursor = document.getElementById('cursor');
const cursorFollower = document.getElementById('cursorFollower');
let mouseX = 0, mouseY = 0;
let followerX = 0, followerY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  gsap.to(cursor, { x: mouseX, y: mouseY, duration: 0.1 });
});

function animateFollower() {
  followerX += (mouseX - followerX) * 0.12;
  followerY += (mouseY - followerY) * 0.12;
  gsap.set(cursorFollower, { x: followerX, y: followerY });
  requestAnimationFrame(animateFollower);
}
animateFollower();

document.querySelectorAll('a, button, input, textarea, .project-card, .soft-skill-card').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.classList.add('active');
    cursorFollower.classList.add('active');
  });
  el.addEventListener('mouseleave', () => {
    cursor.classList.remove('active');
    cursorFollower.classList.remove('active');
  });
});

const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileMenu.classList.toggle('open');
});

document.querySelectorAll('.mob-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
  });
});

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      const offset = 72;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

const heroTl = gsap.timeline({ delay: 0.2 });

heroTl
  .from('#heroEyebrow', { opacity: 0, y: 20, duration: 0.6, ease: 'power3.out' })
  .from('#heroName', { opacity: 0, y: 40, duration: 0.8, ease: 'power3.out' }, '-=0.3')
  .from('.hero-role', { opacity: 0, y: 20, duration: 0.6, ease: 'power3.out' }, '-=0.4')
  .from('#heroTagline', { opacity: 0, y: 16, duration: 0.5, ease: 'power3.out' }, '-=0.3')
  .from('#heroCta', { opacity: 0, y: 16, duration: 0.5, ease: 'power3.out' }, '-=0.3')
  .from('#heroSocials', { opacity: 0, y: 12, duration: 0.5, ease: 'power3.out' }, '-=0.3')
  .from('#heroImage', { opacity: 0, x: 60, duration: 0.9, ease: 'power3.out' }, '-=0.8')
  .from('.scroll-hint', { opacity: 0, duration: 0.6, ease: 'power2.out' }, '-=0.2');

new Typed('#typed-target', {
  strings: [
    'Full-Stack Developer',
    'Python Enthusiast',
    'ML Explorer',
    'Problem Solver',
    'MCA Student'
  ],
  typeSpeed: 55,
  backSpeed: 30,
  backDelay: 1800,
  startDelay: 1000,
  loop: true,
  cursorChar: '|'
});

const revealEls = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, 80);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealEls.forEach(el => observer.observe(el));

const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const fills = entry.target.querySelectorAll('.skill-fill');
      fills.forEach((fill, i) => {
        setTimeout(() => {
          fill.style.width = fill.dataset.width + '%';
        }, i * 120);
      });
      skillObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });

const skillsSection = document.getElementById('skills');
if (skillsSection) skillObserver.observe(skillsSection);

gsap.to('.orb-1', {
  x: 40,
  y: -40,
  duration: 8,
  repeat: -1,
  yoyo: true,
  ease: 'sine.inOut'
});

gsap.to('.orb-2', {
  x: -30,
  y: 30,
  duration: 10,
  repeat: -1,
  yoyo: true,
  ease: 'sine.inOut',
  delay: 2
});

gsap.utils.toArray('.timeline-item').forEach((item, i) => {
  gsap.from(item, {
    scrollTrigger: {
      trigger: item,
      start: 'top 85%',
      toggleActions: 'play none none none'
    },
    opacity: 0,
    x: -30,
    duration: 0.6,
    delay: i * 0.12,
    ease: 'power3.out'
  });
});

gsap.utils.toArray('.project-card').forEach((card, i) => {
  card.classList.add('reveal');
  ScrollTrigger.create({
    trigger: card,
    start: 'top 88%',
    onEnter: () => {
      setTimeout(() => card.classList.add('visible'), i * 100);
    }
  });
});

gsap.utils.toArray('.soft-skill-card').forEach((card, i) => {
  gsap.from(card, {
    scrollTrigger: {
      trigger: card,
      start: 'top 90%',
      toggleActions: 'play none none none'
    },
    opacity: 0,
    scale: 0.85,
    duration: 0.5,
    delay: i * 0.08,
    ease: 'back.out(1.4)'
  });
});

const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const btn = this.querySelector('button[type="submit"]');
    const originalHTML = btn.innerHTML;

    btn.innerHTML = '<span>Sending...</span>';
    btn.style.opacity = '0.7';
    btn.disabled = true;

    setTimeout(() => {
      btn.innerHTML = '<span>Message Sent ✓</span>';
      btn.style.opacity = '1';
      btn.style.background = 'linear-gradient(135deg, #16a34a, #15803d)';
      contactForm.reset();

      setTimeout(() => {
        btn.innerHTML = originalHTML;
        btn.style.background = '';
        btn.disabled = false;
      }, 3000);
    }, 1400);
  });
}

gsap.utils.toArray('.contact-card').forEach((card, i) => {
  gsap.from(card, {
    scrollTrigger: {
      trigger: card,
      start: 'top 88%',
      toggleActions: 'play none none none'
    },
    opacity: 0,
    x: -24,
    duration: 0.55,
    delay: i * 0.1,
    ease: 'power3.out'
  });
});

const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.style.color = '';
    if (link.getAttribute('href') === '#' + current) {
      link.style.color = 'var(--purple-light)';
    }
  });
});

const tlDots = document.querySelectorAll('.tl-dot');
tlDots.forEach(dot => {
  gsap.to(dot, {
    boxShadow: '0 0 20px var(--purple), 0 0 40px rgba(168,85,247,0.4)',
    duration: 1.5,
    repeat: -1,
    yoyo: true,
    ease: 'sine.inOut',
    delay: Math.random() * 2
  });
});

gsap.from('footer', {
  scrollTrigger: {
    trigger: 'footer',
    start: 'top 95%',
    toggleActions: 'play none none none'
  },
  opacity: 0,
  y: 30,
  duration: 0.8,
  ease: 'power3.out'
});



window.addEventListener('load', (event) => {
  const currentYear = new Date().getFullYear();
  const footerP = document.querySelector('.footer-bottom p');
  if (footerP) {
    footerP.innerHTML = `&copy; ${currentYear} Pranusha Jitta. Crafted with passion.`;
  }
});
