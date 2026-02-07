// Reset scroll position on reload
window.history.scrollRestoration = "manual";
window.scrollTo(0, 0);

/*Show menu*/
const navMenu = document.getElementById('nav-menu'),
      navToggle = document.getElementById('nav-toggle'),
      navClose = document.getElementById('nav-close')

if (navToggle){
    navToggle.addEventListener('click' , () =>{
        navMenu.classList.add('show-menu')
    })
}

if(navClose){
    navClose.addEventListener('click', () =>{
        navMenu.classList.remove('show-menu')

    })
}

const navLink = document.querySelectorAll('.nav_link')

function linkAction(){
const navMenu = document.getElementById('nav-menu')
// When we click on each nav_link, we remove the show-menu clas
navMenu.classList.remove('show-menu')

navLink.forEach(n => n.addEventListener('click', linkAction))
}

// typing effect
  const roles = [
    "Software Engineer",
    "Full Stack Developer",
    "Web Designer"
  ];

  let roleIndex = 0;
  let charIndex = 0;
  const typingSpeed = 100;
  const erasingSpeed = 60;
  const delayBetween = 1500;

  const typedTextSpan = document.getElementById("typed-text");

  function type() {
    if (charIndex < roles[roleIndex].length) {
      typedTextSpan.textContent += roles[roleIndex].charAt(charIndex);
      charIndex++;
      setTimeout(type, typingSpeed);
    } else {
      setTimeout(erase, delayBetween);
    }
  }

  function erase() {
    if (charIndex > 0) {
      typedTextSpan.textContent = roles[roleIndex].substring(0, charIndex - 1);
      charIndex--;
      setTimeout(erase, erasingSpeed);
    } else {
      roleIndex = (roleIndex + 1) % roles.length;
      setTimeout(type, 500);
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    if (roles.length) setTimeout(type, 500);
  });



//About section
document.addEventListener("DOMContentLoaded", () => {
  const about = document.getElementById("about");

  const observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        about.classList.add("show-divider");
        observer.unobserve(about);
      }
    },
    { threshold: 0.15 }
  );

  observer.observe(about);
});

/* Animate skill bars on scroll */
const skillsSection = document.getElementById("skills");
const skillBars = document.querySelectorAll(".skill_bar span");

const skillsObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        skillBars.forEach((bar) => {
          const level = bar.getAttribute("data-level");
          bar.style.width = level;
        });
        skillsObserver.unobserve(skillsSection);
      }
    });
  },
  {
    threshold: 0.3,
  }
);

skillsObserver.observe(skillsSection);


// Select all sections and nav links
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav_link');

window.addEventListener('scroll', () => {
  let scrollY = window.pageYOffset;

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100; // adjust offset
    const sectionHeight = section.offsetHeight;
    const sectionId = section.getAttribute('id');

    if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + sectionId) {
          link.classList.add('active');
        }
      });
    }
  });
});


/* ======================
   DARK / LIGHT THEME
====================== */
const themeButton = document.getElementById('theme-button');
const darkTheme = 'dark-theme';
const iconTheme = 'uil-sun';

// Previously selected theme (if user selected)
const selectedTheme = localStorage.getItem('selected-theme');
const selectedIcon = localStorage.getItem('selected-icon');

// Get current theme
const getCurrentTheme = () =>
  document.body.classList.contains(darkTheme) ? 'dark' : 'light';

const getCurrentIcon = () =>
  themeButton.classList.contains(iconTheme) ? 'uil-moon' : 'uil-sun';

// Apply previous selection
if (selectedTheme) {
  document.body.classList[selectedTheme === 'dark' ? 'add' : 'remove'](darkTheme);
  themeButton.classList[selectedIcon === 'uil-moon' ? 'add' : 'remove'](iconTheme);
}

// Toggle theme
themeButton.addEventListener('click', () => {
  document.body.classList.toggle(darkTheme);
  themeButton.classList.toggle(iconTheme);

  // Save preference
  localStorage.setItem('selected-theme', getCurrentTheme());
  localStorage.setItem('selected-icon', getCurrentIcon());
});

const reveals = document.querySelectorAll('.reveal');

function revealOnScroll() {
  const windowHeight = window.innerHeight;
  const revealPoint = 120;

  reveals.forEach(el => {
    const elementTop = el.getBoundingClientRect().top;

    if (elementTop < windowHeight - revealPoint) {
      el.classList.add('show');
    } else {
      el.classList.remove('show'); // 👈 THIS is what makes it re-animate
    }
  });
}

window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);

//Email Function
document.addEventListener("DOMContentLoaded", function () {

  emailjs.init('QFQ6ivp864cZcr462');

  const contactForm = document.querySelector('.contact_form');

  contactForm.addEventListener('submit', function(e) {
    e.preventDefault(); // Stop normal form submit

    emailjs.sendForm('service_qyd7y2n', 'template_2b16j9b', this)
      .then(() => {
        alert('✅ Message sent successfully!');
        contactForm.reset();
      })
      .catch((error) => {
        alert('❌ Failed to send message.');
        console.error('EmailJS error:', error);
      });
  });

});

