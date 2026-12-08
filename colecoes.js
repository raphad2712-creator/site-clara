for (const card of document.querySelectorAll('[data-product]')) {
  const produto = catalogo[card.dataset.product];
  const preco = card.querySelector('.price');
  preco.textContent = moeda.format(produto.preco);
  preco.hidden = false;
  preencherBeneficios(card.querySelector('.benefits'), produto.beneficios);
}

const lightbox = document.querySelector('.lightbox');
const fotoAmpliada = lightbox.querySelector('img');

for (const link of document.querySelectorAll('.gallery a')) {
  link.addEventListener('click', (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    fotoAmpliada.src = link.href;
    fotoAmpliada.alt = link.querySelector('img').alt;
    lightbox.showModal();
  });
}

lightbox.addEventListener('click', (event) => {
  if (event.target === lightbox) lightbox.close();
});
