// script.js — interactions & contact form handling
document.addEventListener('DOMContentLoaded', function () {
    // footer year
    document.getElementById('year').textContent = new Date().getFullYear();
  
    // mobile menu toggle (simple)
    const menuToggle = document.getElementById('menuToggle');
    const nav = document.querySelector('.nav');
    menuToggle && menuToggle.addEventListener('click', () => {
      if (!nav) return;
      nav.style.display = nav.style.display === 'flex' ? 'none' : 'flex';
      nav.style.flexDirection = 'column';
      nav.style.gap = '10px';
      nav.style.padding = '12px';
      nav.style.background = 'rgba(255,255,255,0.02)';
      nav.style.borderRadius = '10px';
    });
  
    // Contact form validation & simulation of sending
    const form = document.getElementById('contactForm');
    const feedback = document.getElementById('formFeedback');
    const resetBtn = document.getElementById('resetBtn');
  
    function validateEmail(email) {
      // simple email regex
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }
  
    form && form.addEventListener('submit', function (e) {
      e.preventDefault();
      feedback.textContent = '';
  
      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const message = form.message.value.trim();
  
      if (!name || !email || !message) {
        feedback.textContent = 'Merci de remplir tous les champs.';
        feedback.style.color = '#ffcccb';
        return;
      }
      if (!validateEmail(email)) {
        feedback.textContent = 'Adresse email invalide.';
        feedback.style.color = '#ffcccb';
        return;
      }
  
      // Simulate sending (client-side). In production, replace by an API endpoint.
      feedback.style.color = '';
      feedback.textContent = 'Envoi en cours…';
  
      // Fake delay to show feedback
      setTimeout(() => {
        feedback.style.color = '';
        feedback.textContent = 'Merci — ton message a bien été envoyé (simulation).';
        form.reset();
      }, 900);
    });
  
    resetBtn && resetBtn.addEventListener('click', function () {
      form.reset();
      feedback.textContent = '';
    });
  });
  