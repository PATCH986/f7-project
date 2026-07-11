document.addEventListener("DOMContentLoaded", function () {

   
    console.log("Welcome to Beautique!");

    
    let links = document.querySelectorAll("nav a");

    
    for (let i = 0; i < links.length; i++) {

        links[i].addEventListener("click", function () {

            console.log("Opening: " + links[i].textContent);

        });

    }

    
    let products = document.querySelectorAll(".product-card");

    
    for (let i = 0; i < products.length; i++) {

        products[i].addEventListener("click", function () {

            let productName = products[i].querySelector("h3").textContent;

            alert("You selected: " + productName);

        });

    }

});