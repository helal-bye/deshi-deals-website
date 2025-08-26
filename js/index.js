document.getElementById('product-box').addEventListener('click', function(event){
    if(event.target.className.includes('card-btn')){
        const productBtn = event.target;
        const productImg = productBtn.parentNode.childNodes[1].childNodes[1].src;
        const productTitle = productBtn.parentNode.childNodes[5].innerText;
        const productPrice = productBtn.parentNode.childNodes[7].childNodes[0].innerText;
        const currentTotalPrice = document.getElementById('current-total-price').innerText;
        const totalPrice = Number(productPrice) + Number(currentTotalPrice);
        document.getElementById('current-total-price').innerText = totalPrice;
        const quantity = document.getElementById('quantity').innerText;
        const quantityIncrement = Number(quantity) + 1;
        document.getElementById('quantity').innerText = quantityIncrement;

        const cardBoxContainer = document.getElementById('card-box-container');

        const div = document.createElement('div');
        div.innerHTML = `
        
        <div class="flex justify-between items-center mt-4 py-3 px-4 bg-[#F4F1F1] rounded-lg">
                            <img src="${productImg}" alt="">
                            <div>
                                <h3>${productTitle}</h3>
                                <p><span>${productPrice}</span>tk</p>
                            </div>
                        </div>

        `
        cardBoxContainer.appendChild(div);

    }
})

// const productBtns = document.getElementsByClassName('card-btn')
// for(const productBtn of productBtns){
//     productBtn.addEventListener('click', function(event){
//         event.preventDefault();
    //     const productImg = productBtn.parentNode.childNodes[1].childNodes[1].src;
    // const productTitle = productBtn.parentNode.childNodes[5].innerText;
    // const productPrice = productBtn.parentNode.childNodes[7].childNodes[0].innerText;
    // const currentTotalPrice = document.getElementById('current-total-price').innerText;
    
    // const totalPrice = Number(productPrice) + Number(currentTotalPrice);
    // console.log(totalPrice);
    // document.getElementById('current-total-price').innerText = totalPrice.toFixed(2);

    // const cardBoxContainer = document.getElementById('card-box-container');
    // const div = document.createElement('div');
    // div.innerHTML = `
    
    // <div class="flex justify-between items-center mt-4 py-3 px-4 bg-[#F4F1F1] rounded-lg">
    //                         <img src="${productImg}" alt="">
    //                         <div>
    //                             <h3>${productTitle}</h3>
    //                             <p><span>${productPrice}</span>tk</p>
    //                         </div>
    //                     </div>
    
    // `
    // cardBoxContainer.appendChild(div);
    // const quantity = document.getElementById('quantity').innerText;
    // const currentQuantity = Number(quantity) + 1;
    // document.getElementById('quantity').innerText = currentQuantity;


//     })
// }

// document.getElementById('btn-clear').addEventListener('click', function(event){
//     event.preventDefault();
//     const cardBoxContainer = document.getElementById('card-box-container');
//     cardBoxContainer.innerHTML ='';
//     document.getElementById('current-total-price').innerText = 0;
//     document.getElementById('quantity').innerText  = 0;


// })