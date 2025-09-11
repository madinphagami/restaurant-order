import { menuArray } from './data.js';

const menuContent = document.getElementById('menu-content')

function getFeedhtml (){
    let feedHtml = '';
    menuArray.forEach(function(item){
        feedHtml += `<article>
                <div class="menu-item-img">
                    <p class="logo">${item.emoji}<p>
                </div>
                <div class="menu-item-details">
                    <h3>${item.name}</h3>
                    <p>${item.ingredients.join(', ')}</p>
                    <p>$${item.price}</p>
                </div>
                <button class="menu-add-btn" data-item="${item.name}">+</button>
        </article>
        `
    })
    return feedHtml
}

function render(){
    menuContent.innerHTML = getFeedhtml()
}

render()