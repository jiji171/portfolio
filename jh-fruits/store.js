const GNB = document.querySelector('.GNB');
const hamburger = document.querySelector('.hamburger');

hamburger.addEventListener('click', ()=>{
    GNB.classList.toggle('active');
});