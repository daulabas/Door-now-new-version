import {filtering, card_reset, filter_q} from './filter.js';
const SHEET_ID = "1bmWP4o8toF1bbPv-gTrroM51RtShq6TF2rg3_Kz8Nug";
const url = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:json`;
/*export */let carde = [];
let length;
let current_index = 0;
export let main_info = [];
let production_name = "";

let zamok_id = ["замок", "lock"]
let door_id = ["дверь", "str"];
let arrow = true;

let mo_clicked = false;
let mo_clicked_two = false;
let mo_clicked_three = false;

let row_i = 7;

const mo_one = document.getElementById('badge-tag-1');
mo_one?.addEventListener('click', () =>{
    if(( mo_clicked_three || mo_clicked_two) == false)
        {
        if(mo_clicked == false){
        mo_clicked = true;
        mo_one.className = 'badge-tag-clicked';
        filter_q(100);
        }
        else{
        mo_clicked = false;
        mo_one.className = 'badge-tag';
        card_reset();
        }
        } 
});
const mo_two = document.getElementById('badge-tag-2');
mo_two?.addEventListener('click', () =>{
    if((mo_clicked || mo_clicked_three) == false)
        {
        if(mo_clicked_two == false){
        mo_clicked_two = true; 
        mo_two.className = 'badge-tag-clicked';
        filter_q(50);
        }
        else{
        mo_clicked_two = false;
        mo_two.className = 'badge-tag';
        card_reset();
        }
    }});
const mo_three = document.getElementById('badge-tag-3');
mo_three?.addEventListener('click', () =>{
    if((mo_clicked || mo_clicked_two) == false)
    {
        if(mo_clicked_three == false){
        mo_clicked_three = true; 
        mo_three.className = 'badge-tag-clicked';
        filter_q(10);
        } 
        else{
        mo_clicked_three = false;
        mo_three.className = 'badge-tag';
        card_reset();
        }
    }
}
);

let search_value;
const home_button = document.querySelector('.homeButton');

home_button?.addEventListener('click', () =>{ 
   mo_clicked = false;
   mo_one.className = 'badge-tag';
   mo_clicked_two = false;
   mo_two.className = 'badge-tag';
   mo_clicked_three = false;
   mo_three.className = 'badge-tag';
   card_reset();
   document.querySelector(".searchTerm").value = "";
}) 

const button3 = document.getElementById("searchButton");
if(button3){
button3.addEventListener(
    'click', () => {
    search_value = document.querySelector(".searchTerm").value;
    mo_clicked = false;
    mo_one.className = 'badge-tag';
    mo_clicked_two = false;
    mo_two.className = 'badge-tag';
    mo_clicked_three = false;
    mo_three.className = 'badge-tag';
    filtering(search_value);
});
}

export const cartIcon = document.getElementById('cartIcon');
export const cartSidebar = document.getElementById('cartSidebar');
export const closecart = document.getElementById('closeCart');
export const overlay = document.getElementById('overlay');
export const cartItems = document.getElementById('cartItems');
export const emptyCartMessage = document.getElementById('emptyCartMessage');
export const cartTotalElement = document.getElementById('cartTotal');
export const checkoutBtn = document.getElementById('checkoutBtn');
export const notification = document.getElementById('notification');
fetch(url)
    .then(res =>{
        return res.text();
    })
    .then(data => {
        console.log(data);
        console.log(typeof data);
        const json = JSON.parse(data.substring(47, data.length - 2));
        const rows = json.table.rows;
        rows.forEach((row,index) =>
        { 
            console.log(index);
            const articule = row.c[0]?.v || "Неизвестно";
            const code = row.c[1]?.v || "Неизвестно";
            let mainf = row.c[2]?.v || "Неизвестно";
            const unit = row.c[4]?.v || "Неизвестно";
            if(articule != "Неизвестно" && mainf== "Неизвестно")
            {production_name = articule}
            const production = production_name;
            const in_stock = row.c[5]?.v ||  "Неизвестно";
            let category = "Прочее";
            row_i++;
            if(mainf == "Неизвестно"){return;}

            let lower_mainf = mainf.toLowerCase();
            let text = lower_mainf.split(/[ \-\s]+/)
            const door =  door_id.some(x => lower_mainf.includes(x));
            const lock = zamok_id.some(x => lower_mainf.includes(x));
            let num = -1;
            num = text.findIndex(x => (((x.includes('*') || x.includes('х') ||x.includes('x'))&& x[0] < 9)));
            const sizes = text[num] != undefined ? text[num] : "Неизвестно";

            if(door == true){category = "Дверь";}
            if(lock == true){category = "Умный замок";}

            const deck = document.getElementById("deck-container")
            const card = document.createElement('div');
            const name = document.createElement('p');

            const bottom_buttons = document.createElement('div');
            const quantity_of_products = document.createElement('div');
            const input_count = document.createElement('input');
            const increamenter = document.createElement('button');
            const decreamenter = document.createElement('button');
            const bron = document.createElement('button');

            bron.className = 'add-to-cart';
            bron.textContent = "Добавить в корзину:"

            increamenter.textContent = '+';
            decreamenter.textContent= '-';

            input_count.type = 'text';
            input_count.className = 'ic';
            bottom_buttons.className = 'bb';
            input_count.value = 0;
            
        
            increamenter.className = 'iterators';
            decreamenter.className = 'iterators';
            quantity_of_products.className = 'q_p';


            quantity_of_products.append(decreamenter, input_count, increamenter);
            bottom_buttons.append(quantity_of_products, bron);

            let emoji_category = {
                "Дверь" : "🚪",
                "Умный замок": "🔒",
                "Прочее": "🔋"
            };

            name.textContent = `${emoji_category[category]} | ${category} | ${code}`;
            name.className = "text_s1";
            const description = document.createElement('p');
            description.textContent = mainf;
            description.className = "info_text";
            
            const second_info = document.createElement('p');
            second_info.textContent = `Высота & Ширина: ${sizes} | Склад: ${production}`;
            second_info.className = "info_who";

            const sklad_q = document.createElement('p');
            sklad_q.textContent = `Количество: ${in_stock}`;
            sklad_q.className = "stock";

            card.className = "door-card";
            card.appendChild(name);
            card.appendChild(description);
            card.appendChild(second_info);
            card.appendChild(sklad_q);
            card.appendChild(bottom_buttons);
            carde.push(card);
            deck.appendChild(card);

            
            /*const height = row.c[4]?.v || "Неизвестно";*/

            if(index == 0)
            {card.id = "active";}
            if(in_stock > 0){sklad_q.style.color = "rgb(150, 255, 141)"; }
            else{sklad_q.style.color = "rgb(255, 149, 149)"; }
            
            const prod = {
                articule: articule, 
                code: code, 
                main_information: mainf, 
                width_and_height: sizes, 
                category:category,
                production, 
                in_stock,
                unit
            };
            main_info[row_i] = prod;
            card.dataset.userid = row_i;
            increamenter.dataset.userid = row_i;
            decreamenter.dataset.userid = row_i;
            input_count.dataset.userid = row_i;
            length = main_info.length;
        })

        console.table(main_info);
        return main_info;
        })       
    
    /*str_checker(str, array)
    {

    }*/
 /*      card.style.zIndex = 100 - index;
        card.style.transform = `translateX(${index}%)translateY(${index}%)`;*/
        /*function update_slider()
{
    let counter = (arrow == true) ? 1 : -1;
    const deck = document.getElementById("deck-container");
    let l_value = current_index;
    current_index += counter;
    current_index %= length;
    current_index = current_index == -1 ? length - 1 : current_index;
    deck.style.transform = `translateX(${((deck.parentElement.offsetWidth/2)-(carde[current_index].offsetWidth / 2) - (current_index*carde[current_index]?.offsetWidth))}px)`;
    carde[l_value].id = "";
    carde[current_index].id ="active";
}
const button1 = document.querySelector('.arrow_right');
const button2 = document.querySelector('.arrow_left');
                    
button1.addEventListener('click', () => {arrow = true; update_slider()}); 
button2.addEventListener('click', () => {arrow = false;update_slider()});   
*/