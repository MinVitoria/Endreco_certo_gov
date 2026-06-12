// Filtrar cards por tema/região
document.addEventListener('DOMContentLoaded', function() {
  const btnFiltrar = document.getElementById('btn-filtrar');
  const temaSel = document.getElementById('tema');
  const regiaoSel = document.getElementById('regiao');
  const cards = Array.from(document.querySelectorAll('.card'));

  function applyFilters() {
    const tema = (temaSel.value || '').toLowerCase();
    const regiao = (regiaoSel.value || '').toLowerCase();

    cards.forEach(card => {
      const cardTema = (card.dataset.tema || '').toLowerCase();
      const cardRegiao = (card.dataset.regiao || '').toLowerCase();

      const matchTema = !tema || cardTema === tema;
      const matchRegiao = !regiao || cardRegiao === regiao;

      if (matchTema && matchRegiao) {
        card.style.display = '';
      } else {
        card.style.display = 'none';
      }
    });
  }

  btnFiltrar.addEventListener('click', applyFilters);

  // Opcional: aplicar filtro automático ao carregar
  applyFilters();
});
