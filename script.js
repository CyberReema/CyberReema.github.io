/*
  JavaScript for Reema's aesthetic portfolio

  Handles scroll reveal animations for sections and the
  contact form submission behaviour. Uses the
  IntersectionObserver API to animate sections when they
  come into view.
*/

document.addEventListener('DOMContentLoaded', function () {
  // Reveal sections on scroll
  const observerOptions = {
    threshold: 0.15
  };
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);
  document.querySelectorAll('.section').forEach(section => {
    revealObserver.observe(section);
  });

  // Contact form
  const form = document.getElementById('contact-form');
  const feedback = document.getElementById('form-feedback');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const message = document.getElementById('message').value.trim();
      if (name && email && message) {
        const subject = encodeURIComponent('Portfolio Inquiry');
        const body = encodeURIComponent(`Hello Reema,%0D%0A%0D%0A${message}%0D%0A%0D%0ARegards,%0D%0A${name}`);
        const mailtoLink = `mailto:${email}?subject=${subject}&body=${body}`;
        window.location.href = mailtoLink;
        feedback.textContent = 'Thank you! Your email client should open soon.';
        form.reset();
      } else {
        feedback.textContent = 'Please fill in all fields.';
      }
    });
  }
});