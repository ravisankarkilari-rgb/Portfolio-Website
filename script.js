document.addEventListener('DOMContentLoaded', () => {
  // --- Auto Typing Effect ---
  const words = ["AI/ML Developer", "Computer Vision Enthusiast", "Full Stack Builder"];
  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  const subtitleEl = document.querySelector('.hero-subtitle span.typed-text');
  
  function typeEffect() {
    if (!subtitleEl) return;
    const currentWord = words[wordIndex];
    
    if (isDeleting) {
      charIndex--;
    } else {
      charIndex++;
    }
    
    subtitleEl.textContent = currentWord.substring(0, charIndex);
    
    let speed = isDeleting ? 40 : 80;
    
    if (!isDeleting && charIndex === currentWord.length) {
      speed = 1500; // Pause at end of word
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      speed = 400; // Pause before starting next word
    }
    
    setTimeout(typeEffect, speed);
  }
  
  typeEffect();

  // --- Scroll Effects & Navbar Active Highlight ---
  const nav = document.querySelector('nav');
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-links a');
  
  window.addEventListener('scroll', () => {
    // Navbar glass dynamic styling
    if (window.scrollY > 50) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
    
    // Highlight Active Link
    let currentSectionId = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      if (window.scrollY >= sectionTop) {
        currentSectionId = section.getAttribute('id');
      }
    });
    
    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSectionId}`) {
        link.classList.add('active');
      }
    });
  });

  // --- Projects Filtering ---
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');
  
  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      // Toggle active button class
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      const filterValue = btn.getAttribute('data-filter');
      
      projectCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filterValue === 'all' || category === filterValue) {
          card.style.display = 'flex';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'scale(1)';
          }, 50);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'scale(0.95)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 300);
        }
      });
    });
  });

  // --- Mobile Navigation Menu ---
  const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
  const navLinksList = document.querySelector('.nav-links');
  
  if (mobileMenuBtn && navLinksList) {
    mobileMenuBtn.addEventListener('click', () => {
      const isVisible = navLinksList.style.display === 'flex';
      navLinksList.style.display = isVisible ? 'none' : 'flex';
      if (!isVisible) {
        navLinksList.style.flexDirection = 'column';
        navLinksList.style.position = 'absolute';
        navLinksList.style.top = '100%';
        navLinksList.style.left = '0';
        navLinksList.style.width = '100%';
        navLinksList.style.background = 'rgba(7, 7, 12, 0.95)';
        navLinksList.style.padding = '1.5rem';
        navLinksList.style.borderBottom = '1px solid var(--border-color)';
        navLinksList.style.gap = '1.25rem';
      }
    });

    // Close menu when link is clicked
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        if (window.innerWidth <= 768) {
          navLinksList.style.display = 'none';
        }
      });
    });
  }

  // --- Contact Form Submission using Web3Forms (AJAX) ---
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      const button = contactForm.querySelector('button[type="submit"]');
      const originalText = button.innerHTML;
      button.innerHTML = 'Sending... <i class="fa-solid fa-spinner fa-spin"></i>';
      button.disabled = true;
      
      const formData = new FormData(contactForm);
      const object = Object.fromEntries(formData);
      const json = JSON.stringify(object);
      
      fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: json
      })
      .then(async (response) => {
        let json = await response.json();
        if (response.status == 200) {
          alert('Thank you! Your message has been sent successfully.');
          contactForm.reset();
        } else {
          console.log(response);
          alert(json.message || 'Something went wrong. Please try again.');
        }
      })
      .catch(error => {
        console.log(error);
        alert('Form submission failed. Please try again.');
      })
      .then(() => {
        button.innerHTML = originalText;
        button.disabled = false;
      });
    });
  }
});
