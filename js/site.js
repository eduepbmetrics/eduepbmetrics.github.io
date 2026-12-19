// No celular, fecha o menu depois de escolher uma seção.
const menu = document.getElementById('menu');
menu.addEventListener('click', (e) => {
  if (e.target.closest('a') && menu.classList.contains('show')) {
    bootstrap.Collapse.getOrCreateInstance(menu).hide();
  }
});

// Índice da documentação: aberto no computador, recolhido no celular.
const indice = document.querySelector('.indice');
if (indice) {
  const largo = window.matchMedia('(min-width: 992px)');
  const ajustar = () => { indice.open = largo.matches; };
  ajustar();
  largo.addEventListener('change', ajustar);
  indice.addEventListener('click', (e) => {
    if (e.target.closest('a') && !largo.matches) indice.open = false;
  });
}
