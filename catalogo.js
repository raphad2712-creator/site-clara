const catalogo = {
  essencial: {
    nome: 'Pack Essencial',
    preco: 9.90,
    beneficios: ['5 vídeos', '5 fotos'],
    checkout: '',
  },
  premium: {
    nome: 'Pack Premium',
    preco: 19.90,
    beneficios: ['20 vídeos', '20 fotos'],
    checkout: '',
  },
  vip: {
    nome: 'Pack VIP',
    preco: 29.90,
    beneficios: [
      '20 vídeos',
      '20 fotos',
      'Acesso ao grupo do Telegram com conteúdo diário',
      '1 chamada de vídeo',
    ],
    checkout: '',
  },
};

const moeda = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
});

function preencherBeneficios(lista, beneficios) {
  for (const beneficio of beneficios) {
    const item = document.createElement('li');
    item.textContent = beneficio;
    lista.append(item);
  }
}
