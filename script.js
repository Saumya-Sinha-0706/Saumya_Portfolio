
(function () {
  const links = document.querySelectorAll('.main-nav a');
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';

  links.forEach(link => {
    if (link.getAttribute('href') === currentPage) {
      link.classList.add('current');
    }
  });
})();


document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const msg = document.getElementById('form-msg');

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    if (name.length < 2) {
      msg.textContent = "Please enter your name.";
      msg.style.color = "red";
      return;
    }

    if (!email.includes("@")) {
      msg.textContent = "Enter a valid email.";
      msg.style.color = "red";
      return;
    }

    if (message.length < 5) {
      msg.textContent = "Message is too short.";
      msg.style.color = "red";
      return;
    }

    msg.textContent = "Your message looks good! (Form doesn't actually send)";
    msg.style.color = "green";

    form.reset();
  });
});
