import { cartSidebar, cartIcon, overlay,notification, closecart, cartItems,emptyCartMessage } from "./main.js";
export let current_cart = [];
export function cart_adding(card){
    let happen = false;
    current_cart.forEach(element =>{
        if(element.info == card.info)
            {element.value = card.value;
            happen = true;}
    });
    if(happen == false){ 
    const c_count = document.querySelector('.cart-count');       
    c_count.textContent = Number(c_count.textContent) + 1;current_cart.push(card);}
    console.log(current_cart);
};
export function cart_render()
{
    cartItems.innerHTML = '';
    const total = document.querySelector('.cart-total-amount');
    total.textContent = current_cart.length;
    console.log(current_cart);
    if(current_cart.length === 0)
    {
        emptyCartMessage.style.display = 'block';
        return;
    }
    emptyCartMessage.style.display = 'none';
    current_cart.forEach(element => {
    console.log(element.value, element.title, element.number_user_id);
    const cartItem = document.createElement('div');
    cartItem.className = 'cart-item';
                
    cartItem.innerHTML = `
        <div class="cart-item-details">
        <div class="cart-item-title">${element.info}</div>
        <div class="cart-item-actions">
        <button class="iterators" data-id="${element.number_user_id}">-</button>
        <input class="ic" value = ${element.value}></input>
        <button class="iterators" data-id="${element.number_user_id}">+</button>
        <p class = "stock" style = "color:white;">${element.max}</p>
        <button class="remove-item" data-id="${element.number_user_id}">
        <i class="fas fa-trash"></i>
        </button>
        </div>
        </div>
                `;
    cartItems.appendChild(cartItem);
    });
}
cartIcon.addEventListener('click', () => {
        cart_render();
         console.log(cartItems);
        cartSidebar.classList.add('active');
        overlay.classList.add('active');
        document.body.style.overflow = 'hidden';
        cart_render();
    });
closecart.addEventListener('click', () => {
    console.log(1211);
    cartSidebar.classList.remove('active');
    overlay.classList.remove('active');
    document.body.style.overflow = 'auto';
   /* mobileNav.classList.remove('active');*/
})
export function removeFromcart(productid)
{
    const c_count = document.querySelector('.cart-count');       
    c_count.textContent = Number(c_count.textContent) - 1;
    current_cart = current_cart.filter(element => 
    (element.number_user_id !== productid));
    cart_render();
};
