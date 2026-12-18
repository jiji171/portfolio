const navbtn = document.querySelectorAll('.nav-btn');
const orbitpage = document.querySelectorAll('.work-page');

navbtn.forEach((btn) => {
    btn.addEventListener('click', ()=> {
        navbtn.forEach((item) => item.classList.remove('active'));
    btn.classList.add('active');

orbitpage.forEach((page)=> page.classList.remove('active'));

const targetId = btn.dataset.target;
document.getElementById(targetId).classList.add('active');
    });
});

const hamburger = document.querySelector('.hamburger');
const gnb = document.querySelector('.gnb')

hamburger.addEventListener('click', ()=>{
    gnb.classList.toggle('active');
});

const mbtn = document.querySelectorAll('.btn-add');
const modal = document.querySelectorAll('.modal-wrap');
const closebtn = document.querySelectorAll('.modal-close-btn');

mbtn.forEach((btn) => {
    btn.addEventListener('click', () =>{
        const modalId = btn.dataset.target;

        if(modalId){
            modal.forEach((newpage) => newpage.classList.remove('active'));
            document.getElementById(modalId).classList.add('active');
        }
    });
});

closebtn.forEach((btn) => {
    btn.addEventListener('click', () => {
        btn.closest('.modal-wrap').classList.remove('active');
    });
});

modal.forEach((newpage) => {
    newpage.addEventListener('click', (e) =>{
    if(e.target === newpage){
        newpage.classList.remove('active');
    }
    });
});