const find = selector => document.querySelector(selector);
const root = document.documentElement;
const swatches = document.querySelectorAll('.paper button');
function setPaper(name) {
  root.dataset.paper = name;
  swatches.forEach(button => button.setAttribute('aria-pressed', button.value === name));
}
setPaper(root.dataset.paper || 'beige');
find('.paper').hidden = false;
swatches.forEach(button => {
  button.onclick = () => {
    setPaper(button.value);
    try { localStorage.setItem('hj-paper', button.value); } catch {}
  };
});

const drawings = [
  ['field', 'Binaural waveforms', find('#figure').alt],
  ['waves', 'Wave interference', 'Two wave packets overlap on a surface of parallel curves.'],
  ['polar', 'Polar response', 'Nested contours form a four-lobed directional pattern.']
];
let index = 0;
function turn(step) {
  index = (index + step + drawings.length) % drawings.length;
  const [file, caption, description] = drawings[index];
  const image = find('#figure');
  image.src = './assets/' + file + '.svg';
  image.alt = description;
  find('#number').textContent = 'Fig. ' + (index + 1);
  find('#diagram-name').textContent = caption;
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    image.animate([{opacity: .25}, {opacity: 1}], {duration: 250});
  }
}
for (const [selector, step] of [['.previous', -1], ['.next', 1]]) {
  const button = find(selector);
  button.hidden = false;
  button.onclick = () => turn(step);
}

const copy = find('.copy');
if (navigator.clipboard) {
  copy.hidden = false;
  copy.onclick = async () => {
    try {
      await navigator.clipboard.writeText(find('code').textContent);
      copy.textContent = 'Copied';
    } catch {
      const selection = window.getSelection();
      selection.selectAllChildren(find('code'));
      copy.textContent = 'Selected';
    }
    setTimeout(() => { copy.textContent = 'Copy'; }, 2200);
  };
}

const links = Array.from(document.querySelectorAll('nav a'));
function highlight() {
  const end = window.innerHeight + scrollY >= root.scrollHeight - 2;
  const anchor = location.hash;
  let active = links[0];
  for (const link of links) {
    if (find(link.hash).getBoundingClientRect().top <= innerHeight * .32) active = link;
  }
  if (end) active = anchor === '#publications' ? links[2] : links[3];
  for (const link of links) {
    if (link === active) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}
window.addEventListener('scroll', highlight, {passive: true});
window.addEventListener('hashchange', highlight);
highlight();
