var age = prompt("Сколько вам лет?")
if (age <= 15) {
    var promoWrapper = document.getElementById('promoWrapper');
    promoWrapper.classList.remove('promo_wrapper');
    promoWrapper.classList.add('promo_wrapper', 'aquapark');
    blogLink.style.backgroundImage = '../images/promo-aquapark.jpg';
}
else if (age >= 16 && age <= 35) {
    var promoWrapper = document.getElementById('promoWrapper');
    promoWrapper.classList.remove('promo_wrapper');
    promoWrapper.classList.add('promo_wrapper', 'club');
}
var titleText = 'Привет, мой друг! Добро пожаловать на сайт группы отелей Selly Hotels!';
var promoTitle = document.getElementById('promoTitle'); // получаем заголовок страницы
promoTitle.innerText = titleText; // заменяем текст в заголовке