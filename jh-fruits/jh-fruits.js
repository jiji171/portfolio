const hamburger= document.querySelector('.hamburger');
const GNB = document.querySelector('.GNB');

hamburger.addEventListener("click", () =>{
    GNB.classList.toggle("active");
})

const heroBtn = document.querySelector('.hero-btn');
const message = document.querySelector('.menu-message');

heroBtn.addEventListener("click", () =>{
    message.textContent = "이번 시즌, 가장 맛있는 과일을 만나보세요!";
    message.hidden =!message.hidden;
}
)

