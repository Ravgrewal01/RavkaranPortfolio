const cursor = document.getElementById('cursor');
document.addEventListener('mousemove', e => { cursor.style.left=e.clientX+'px'; cursor.style.top=e.clientY+'px'; });
document.querySelectorAll('a,button').forEach(el => {
  el.addEventListener('mouseenter', () => cursor.classList.add('grow'));
  el.addEventListener('mouseleave', () => cursor.classList.remove('grow'));
});
const obs = new IntersectionObserver(entries => {
  entries.forEach(e => { if(e.isIntersecting) e.target.classList.add('visible'); });
}, {threshold:0.1});
document.querySelectorAll('.fade-up').forEach(el => obs.observe(el));
setTimeout(() => document.querySelector('.hero').classList.add('visible'), 100);

function switchImg(imgId, thumbEl, src) {
  document.getElementById(imgId).src = src;
  thumbEl.closest('.screenshot-gallery').querySelectorAll('.screenshot-thumb').forEach(t => t.classList.remove('active'));
  thumbEl.classList.add('active');
}
