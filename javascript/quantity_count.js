import {cart_adding, current_cart, cart_render, removeFromcart} from './product_cart.js';
import {notification} from './main.js'
document.body.addEventListener('click', (event) => {
    let dos = event.target;
    if(dos.className == 'iterators')
    {
        const card = dos.parentElement.parentElement.parentElement;
        const number_user_id = dos.dataset.userid;
        const ic = card.querySelector('.ic');
        const regExp = /Количество: (?<count>\-?\d+)/g;
        const quantity = card.querySelector('.stock').textContent;
        let max = 0;
        if(card.className == 'door-card'){
        for(const match of quantity.matchAll(regExp))
        {max = Number(match.groups.count);}}
        else if(card.className == 'cart-item')
        {
            max = Number(quantity);}
        if(dos.textContent =='+')
        {
            if(ic.value < max)
            {
                ic.value = Number(ic.value) + 1;
            }
        }
        else 
        {
            if(ic.value > 0)
            {
                ic.value = ic.value - 1;
            }
        }
    }
    else if(dos.id == 'checkoutBtn')
    {
        const webAppUrl = "https://script.google.com/macros/s/AKfycbyMgj2riULa6XA7ozSeLFZ2G6c6IIOGBoYc4SuMvgkjiFABodPeKGmMFTFgSOjJ8pgJHA/exec";
        current_cart.forEach(element => {
        const orderData = {
            info: element.info,
            quantity: element.value,
            id: element.number_user_id
        };
        console.log(JSON.stringify(orderData));
        fetch(webAppUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'text/plain'
            },
            body: JSON.stringify(orderData)
        })
        .then(() => {
            alert("Заявка")
        })
        .catch(err => {
            console.error("Ошибко отправки", err);
        })
        });
    }
    else if(dos.className == 'add-to-cart')
    {
        showNotification();
        console.log(1);
        const grand_father = dos.parentElement.parentElement;
        const number_user_id = grand_father.dataset.userid;
        const card = document.querySelector(`[data-userid="${number_user_id}"]`);
        const ic = card.querySelector('.ic');
        const regExp = /Количество: (?<count>\-?\d+)/g;
        const quantity = card.querySelector('.stock').textContent;
        let max = 0;
        for(const match of quantity.matchAll(regExp))
        {
            max = Number(match.groups.count);
        }
        const value = Number(ic.value);
        const info = grand_father.querySelector('.info_text').textContent.replace(/\s+/g, ' ').trim();
        cart_adding({info, value, number_user_id, max});
    }
    else if(dos.className == 'fas fa-trash')
    { 
     const number = dos.parentElement.dataset.id;
     removeFromcart(number);
    }
}
);

document.body.addEventListener('input', (event) => {
    let dos = event.target;
    if(dos.className == 'ic')
    {
        let card = [];
        console.log(dos.parentElement.className);
        const number_user_id = dos.dataset.userid;
        if(dos.parentElement.className === "cart-item-actions")
        {
            card = dos.parentElement;
        }
        else{
        card = document.querySelector(`[data-userid="${number_user_id}"]`);
        }
        const ic = card.querySelector('.ic');
        console.log(card);
        const regExp = /Количество: (?<count>\-?\d+)/g;
        const quantity = Number(card?.querySelector('.stock').textContent);
        let max = quantity;
        if(quantity){
        //parsing the max count
        if(card.className != "cart-item-actions"){
        for(const match of quantity.matchAll(regExp))
        {
            max = Number(match.groups.count);
        }
        }
        if(Number(ic.value) > max)
        {
            console.log(68);
            ic.value = max;
        }
    }
    }
})
function showNotification()
{
    console.log(1222);
    notification.classList.add('active');
    setTimeout(() => {
        notification.classList.remove('active');
    }, 3000);
}
/*
function plus_minus(counter, max, x)
{

}*/