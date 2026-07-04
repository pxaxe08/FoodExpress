let total = 0;
let items = [];

function addToCart(name, price){

    items.push(name);

    total += price;

    document.getElementById("cartItems").innerHTML = items.join("<br>");

    document.getElementById("total").innerHTML = total;

    alert(name + " Added Successfully!");
}

function checkout(){

    if(items.length==0){

        alert("Your Cart is Empty");

        return;
    }

    alert("Order Placed Successfully!\n\nTotal Amount : ₹" + total);

    items = [];
    total = 0;

    document.getElementById("cartItems").innerHTML = "No Items";

    document.getElementById("total").innerHTML = 0;

}

function showMenu(restaurant){

    alert("Opening Menu of " + restaurant);

}

function scrollToMenu(){

    document.getElementById("menu").scrollIntoView({
        behavior:"smooth"
    });

}