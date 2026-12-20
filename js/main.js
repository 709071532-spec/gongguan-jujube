const reveal = new IntersectionObserver(entries => {
  for (const entry of entries) if (entry.isIntersecting) {
    entry.target.classList.add('enter');
    reveal.unobserve(entry.target);
  }
});
document.querySelectorAll('section .wrap').forEach(el => reveal.observe(el));
