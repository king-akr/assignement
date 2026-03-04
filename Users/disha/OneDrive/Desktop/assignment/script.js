//STICKY HEADER 
const header = document.getElementById('header');

function handleScroll() {
  if (window.scrollY > 80) {
    header.classList.add('sticky');
    document.body.classList.add('has-sticky');
  } else {
    header.classList.remove('sticky');
    document.body.classList.remove('has-sticky');
  }
}

window.addEventListener('scroll', handleScroll);


//  HAMBURGER MENU 
const hamburger = document.getElementById('hamburger');
const menu      = document.getElementById('menu');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  menu.classList.toggle('open');
});

// Close menu when a nav link is clicked
menu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    menu.classList.remove('open');
  });
});

// Close menu on outside click
document.addEventListener('click', (e) => {
  if (!header.contains(e.target)) {
    hamburger.classList.remove('active');
    menu.classList.remove('open');
  }
});


// CONTACT FORM 
const contactForm = document.getElementById('contactForm');

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const btn = contactForm.querySelector('button[type="submit"]');
    const original = btn.textContent;

    btn.textContent = 'Sending…';
    btn.disabled = true;

    setTimeout(() => {
      btn.textContent = '✓ Request Sent!';
      btn.style.background = '#28a745';
      contactForm.reset();

      setTimeout(() => {
        btn.textContent = original;
        btn.style.background = '';
        btn.disabled = false;
      }, 3000);
    }, 1200);
  });
}


// SCROLL REVEAL (fade-in on scroll)

const revealEls = document.querySelectorAll(
  '.feature-card, .portfolio-card, .resource-item, .contact-box'
);

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealEls.forEach(el => {
  el.classList.add('reveal');
  observer.observe(el);
});
