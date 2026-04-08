const tg = window.Telegram.WebApp;

tg.expand();

const btn = document.getElementById('orderBtn');

btn.addEventListener('click', () => {
    tg.MainButton.text = "Подтвердить заказ кофе";
    tg.MainButton.show();
    
    btn.innerText = "Добавлено в корзину!";
});

tg.onEvent('mainButtonClicked', function(){
    tg.sendData("Пользователь заказал 1 кофе"); 
});