const stage = document.querySelector('.stage');
const captions = { real: 'Реализация: стенд в день конференции', concept: 'Концепция: визуализация стенда' };
document.querySelectorAll('.switch button').forEach(b => b.onclick = () => {
  stage.dataset.view = b.dataset.view;
  stage.querySelector('figcaption').textContent = captions[b.dataset.view];
  b.parentNode.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b));
});

const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}), { rootMargin: '0px 0px -10% 0px' });
document.querySelectorAll('.sheet h2, .tasks article, .lab, .gallery .panel, .press li, #film > *').forEach(el => {
  el.classList.add('reveal'); io.observe(el);
});

const top_ = document.querySelector('.top');
let last = 0;
addEventListener('scroll', () => {
  top_.classList.toggle('hide', scrollY > last && scrollY > 300);
  last = scrollY;
}, { passive: true });
