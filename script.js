const cards = document.querySelectorAll('.card');
const modal = document.getElementById('modal');
const modalImg = document.getElementById('modalImg');
const modalClose = document.getElementById('modalClose');

function openModal(src){
  modalImg.src = src;
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeModal(){
  modal.classList.remove('open');
  document.body.style.overflow = '';
  modalImg.src = '';
}

cards.forEach(card=>{
  card.addEventListener('click', ()=> openModal(card.dataset.src));
  card.addEventListener('keydown', (e)=>{ 
    if(e.key === 'Enter' || e.key === ' ') openModal(card.dataset.src);
  });
});

modalClose.addEventListener('click', closeModal);
modal.addEventListener('click', (e)=>{ if(e.target === modal) closeModal(); });
window.addEventListener('keydown', (e)=>{ if(e.key === 'Escape') closeModal(); });
