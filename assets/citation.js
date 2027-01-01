const copy = document.querySelector('.citation button');
const entry = document.querySelector('.citation code');
if (navigator.clipboard) {
  copy.hidden = false;
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(entry.textContent);
      copy.textContent = 'Copied!';
    } catch {
      window.getSelection().selectAllChildren(entry);
      copy.textContent = 'Selected';
    }
    setTimeout(() => { copy.textContent = 'Copy'; }, 2200);
  });
}
