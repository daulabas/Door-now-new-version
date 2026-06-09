import {main_info} from './main.js';
import Fuse from './fuse.js'
let result = [];
let index_result = [];

export function filtering(str_value)
{
    const options = {
        keys: ['main_information', 'production', 'category'],
        threshold: 0.3,
        includeScore: true
    }
    let salam = new Fuse(main_info, options);
    result = salam.search(str_value);
    /*  const result = main_info.search(str_value);*/
    console.log(result);
    for(let i =0; i < result.length; i++)
    {index_result.push(result[i].refIndex);}
    class_changer();
    
}
function class_changer()
{
    const all_card = document.querySelectorAll('[data-userid]');
    all_card.forEach(card => {
    const cardId = card.getAttribute('data-userid');
    if(index_result.includes(Number((cardId - 1) + 1)) == true)
    {
        card.style.display = 'block';
    }
    else{card.style.display = 'none';}
    })
    console.log(result);
    result = [];
    index_result = [];
}
export function card_reset()
{
    const all_card = document.querySelectorAll('[data-userid]');
    all_card.forEach(card => {
        card.style.display = 'block';
    })
}    
export function filter_q(q)
{
    const all_card = document.querySelectorAll('.door-card');
    const regExp = /Количество: (?<count>\-?\d+)/g;
    all_card.forEach(card => {
       const quantity = card.querySelector('.stock').textContent;
       if(quantity)
       {
       for(const match of quantity.matchAll(regExp))
       {
        console.log(match.groups.count);
        if(Number(match.groups.count) < q)
        {
            card.style.display = 'none';
        }
       }
        }
    })
}