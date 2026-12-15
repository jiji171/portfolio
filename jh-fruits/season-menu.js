const hamburger = document.querySelector('.hamburger');
const GNB = document.querySelector('.GNB');

hamburger.addEventListener('click', ()=>{
    GNB.classList.toggle('active');
});

const menubtn = document.querySelectorAll('.tab-btn');
const menuimg = document.querySelectorAll('.menu-pic');

menubtn.forEach((btn) =>{
    btn.addEventListener('click',()=>{
        menubtn.forEach((item) => item.classList.remove('active'));
    btn.classList.add('active');

menuimg.forEach((pic) => pic.classList.remove('active'));

const targetId = btn.dataset.target;
document.getElementById(targetId).classList.add('active');
    });
});