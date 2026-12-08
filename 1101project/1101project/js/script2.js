// function openCalories() {
//     //  (we dont take feedback) (nyan cat cafe is purrfect)
//     const calories = {
//     message: "I am so sorry.",
//     message2: "(We haven't quite perfected the recipe yet.)"
//     };

//         alert(calories.message);
//         alert(calories.message2);
// };

const button1 = document.getElementById('button1');
const button2 = document.getElementById('button2');
const button3 = document.getElementById('button3');
const button4 = document.getElementById('button4');

const catBurgerSection = document.getElementById('catBurger');
const catSandwichSection = document.getElementById('catSandwich');
const catCoffeSection = document.getElementById('catCoffe');
const catDonutSection = document.getElementById('catDonut');
     
let total;

if(button1){
 button1.addEventListener('click', () => {

    catBurgerSection.scrollIntoView({
        behavior: 'smooth'
    })

})
}

if(button2){
button2.addEventListener('click', () => {

    catSandwichSection.scrollIntoView({
        behavior: 'smooth'
    })

})
}
if(button3){
button3.addEventListener('click', () => {

    catCoffeSection.scrollIntoView({
        behavior: 'smooth'
    })

})
}
if(button4){
button4.addEventListener('click', () => {

    catDonutSection.scrollIntoView({
        behavior: 'smooth'
    })

})
}
 

// ==============================
// Getting The Items And Total
// ==============================

const products = [
      {name: "Burger1", price: 9.99},
      {name: "Burger2", price: 7.99},
      {name: "Sandwich1", price: 5.99},
      {name: "Sandwich2", price: 6.99},
      {name: "Coffe1", price: 4.99},
      {name: "Coffe2", price: 3.99},
      {name: "Donut1", price: 2.99},
      {name: "Donut2", price: 1.99},  
]

let quantities = [1, 1, 1, 1, 1, 1, 1, 1];
// let cart = [];
let cart = JSON.parse(localStorage.getItem("cart")) || [];

function changeQty(index, amount){

    quantities[index] += amount;
    if(quantities[index] < 1){
        quantities[index] = 1;
    }

    document.getElementById("qty" + index).textContent = quantities[index]
}

function addToCart(index){

    const product = products[index];
    const existing = cart.find(item => item.name === product.name)


    if(existing){
        existing.quantity += quantities[index];
    }else{
        cart.push(
            {name: product.name,
            price: product.price,
            quantity: quantities[index],
            itemId: index}
        );       
    }

    total = cart.reduce(
        (sum, item) => sum + item.quantity, 0
    );    
     
    quantities[index] = 1;
    
    document.getElementById("qty" + index).textContent = quantities[index];
     
    localStorage.setItem("cart", JSON.stringify(cart));
}


function displayCart(){


     let cartHTML = "";
     let total = 0;
     let taxPercent = 0.0825;

     cart.forEach(item => {

        let subtotal = item.price * item.quantity;

        total += subtotal;

        cartHTML += '<div><h3>' + item.name + '</h3><p>Price: ' + item.price + '</p><p>Quantity: ' + item.quantity + '</p></p><p>Subtotal: ' + subtotal + '</p></div><hr>';
         
     });
  
    let container = document.getElementById("cartContainer");
    if(container){
         container.innerHTML = cartHTML;
    }

    let tax = total * taxPercent;

    let taxContainer = document.getElementById("tax");
    if(taxContainer){
         taxContainer.innerHTML = 'Tax: $' + tax.toFixed(2);
    }
    
    let subtotalContainer = document.getElementById("subtotal");
    if(subtotalContainer){
         subtotalContainer.innerHTML = 'Subtotal: $' + total.toFixed(2);
    }


    let grandTotal = total + tax;

    let totalContainer = document.getElementById("total");
    if(totalContainer){
         totalContainer.innerHTML = 'Total: $' + grandTotal.toFixed(2);
    }

}


const clear = document.getElementById("clear");
if(clear){
   clear.addEventListener('click', () => {
    cart = [];
    localStorage.removeItem("cart");
    displayCart();
}) 
}

if(document.getElementById("cartContainer")){
   displayCart();
}





















