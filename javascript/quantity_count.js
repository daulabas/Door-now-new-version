document.body.addEventListener('click', (event) => {
    dos = event.target;
    if(dos.className == 'iterators')
    {
        console.log(1);
        const number_user_id = dos.dataset.userid;
        const card = document.querySelector(`[data-userid="${number_user_id}"]`);
        const ic = card.querySelector('.ic');
        const regExp = /Количество: (?<count>\-?\d+)/g;
        const quantity = card.querySelector('.stock').textContent;
        let max = 0;
        //parsing the max count
        for(const match of quantity.matchAll(regExp))
        {
            max = Number(match.groups.count);
        }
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
    else if(dos.className == 'bron_button')
    {
        console.log(1222);
        const grand_father = dos.parentElement.parentElement;
        const number_user_id = grand_father.dataset.userid;
        const card = document.querySelector(`[data-userid="${number_user_id}"]`);
        const ic = card.querySelector('.ic');
        const regExp = /Количество: (?<count>\-?\d+)/g;
        const quantity = card.querySelector('.stock').textContent;
        const value = ic.value;
        const info = grand_father.querySelector('.info_text').textContent.replace(/\s+/g, ' ').trim();
        console.log(info, value);
        const webAppUrl = "https://script.google.com/macros/s/AKfycbyMgj2riULa6XA7ozSeLFZ2G6c6IIOGBoYc4SuMvgkjiFABodPeKGmMFTFgSOjJ8pgJHA/exec";
        const orderData = {
            id: info,
            quantity: value
        };
        console.log(JSON.stringify(orderData));
        console.log(card);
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
       /* fetch(webAppUrl, {

        })*/
    }
}
);

document.body.addEventListener('input', (event) => {
    dos = event.target;
    if(dos.className == 'ic')
    {
        const number_user_id = dos.dataset.userid;
        const card = document.querySelector(`[data-userid="${number_user_id}"]`);
        const ic = card.querySelector('.ic');
        console.log(card);
        const regExp = /Количество: (?<count>\-?\d+)/g;
        const quantity = card?.querySelector('.stock').textContent;
        let max = 0;
        if(quantity){
        //parsing the max count
        for(const match of quantity.matchAll(regExp))
        {
            max = Number(match.groups.count);
        }
        if(Number(ic.value) > max)
        {
            ic.value = max;
        }
    }
    }
})
/*
function plus_minus(counter, max, x)
{

}*/