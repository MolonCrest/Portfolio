document.querySelectorAll('nav a[href^="#"]').forEach(function (link) {
  link.addEventListener('click', function (event) {
    var section = document.querySelector(this.getAttribute('href'));
    if (!section) {
      return;
    }
    event.preventDefault();
    section.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});
