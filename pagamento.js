const pack = new URLSearchParams(location.search).get('pack');

if (Object.hasOwn(catalogo, pack)) {
  const produto = catalogo[pack];
  document.querySelector('#pack-nome').textContent = produto.nome;
  document.querySelector('#pack-total').textContent = moeda.format(produto.preco);
  preencherBeneficios(document.querySelector('.order .benefits'), produto.beneficios);
  document.querySelector('.order').hidden = false;

  if (URL.canParse(produto.checkout)) {
    const checkout = new URL(produto.checkout);
    if (checkout.protocol === 'https:' && !checkout.username && !checkout.password) {
      const link = document.querySelector('#ir-para-checkout');
      link.href = checkout.href;
      link.hidden = false;
      document.querySelector('.payment-status').hidden = true;
    }
  }
} else {
  document.querySelector('#pack-ausente').hidden = false;
}
