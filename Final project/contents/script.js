
let cart = JSON.parse(localStorage.getItem("cart")) || [];



function toggleCart() {

    const cartDrawer = document.getElementById("cartDrawer");

    if (cartDrawer) {
        cartDrawer.classList.toggle("open");
    }

    updateCartUI();
}



function addToCart(name, price) {

    const product = {
        name: name,
        price: price
    };

    cart.push(product);

    // Save cart
    localStorage.setItem("cart", JSON.stringify(cart));

    updateCartUI();

    alert(name + " has been added to your cart!");
}



function removeFromCart(index) {

    cart.splice(index, 1);

    // Save updated cart
    localStorage.setItem("cart", JSON.stringify(cart));

    updateCartUI();
}



function updateCartUI() {

    // Cart counter
    const cartCount = document.getElementById("cart-count");

    if (cartCount) {
        cartCount.innerText = cart.length;
    }

    // Cart list
    const cartItems = document.getElementById("cartItems");

    // Total price
    const cartTotal = document.getElementById("cartTotal");

    if (cartItems) {

        cartItems.innerHTML = "";

        let total = 0;

        for (let i = 0; i < cart.length; i++) {

            total += cart[i].price;

            cartItems.innerHTML += `
                <li class="cart-item">

                    <div>
                        <strong>${cart[i].name}</strong><br>
                        ₱${cart[i].price.toFixed(2)}
                    </div>

                    <button
                        onclick="removeFromCart(${i})"
                        style="
                            background:#933B5B;
                            color:white;
                            border:none;
                            padding:5px 10px;
                            border-radius:5px;
                            cursor:pointer;
                        ">
                        Remove
                    </button>

                </li>
            `;
        }

        if (cartTotal) {
            cartTotal.innerText = total.toFixed(2);
        }
    }
}



function getParam(name) {

    const params = new URLSearchParams(window.location.search);

    return params.get(name);

}



function buildProductCard(product) {

    return `
        <div class="product-card">

            <img src="${product.img}" alt="${product.name}">

            <span class="brand-badge">${product.brand}</span>

            <h3>${product.name}</h3>

            <p>₱${product.price.toFixed(2)}</p>

            <button
                class="add-to-cart-btn"
                onclick="addToCart('${product.name.replace(/'/g, "\\'")}', ${product.price})">

                Add to Cart

            </button>

        </div>
    `;

}


// ===============================
// Display Products
// ===============================
function displayProducts() {

    // Only run on products.html
    if (typeof productsList === "undefined") {
        return;
    }

    const chosenBrand = getParam("brand");

    const contentContainer = document.getElementById("catalog-content");

    const title = document.getElementById("catalog-title");

    const resetButton = document.getElementById("reset-filter-btn");

    if (!contentContainer) {
        return;
    }


    // ----------------------------
    // Show One Brand
    // ----------------------------
    if (chosenBrand) {

        title.innerText = chosenBrand + " Collection";

        resetButton.style.display = "inline-block";

        let html = '<div class="product-grid">';

        for (let i = 0; i < productsList.length; i++) {

            if (productsList[i].brand.toLowerCase() === chosenBrand.toLowerCase()) {

                html += buildProductCard(productsList[i]);

            }

        }

        html += "</div>";

        contentContainer.innerHTML = html;

    }

    // ----------------------------
    // Show All Categories
    // ----------------------------
    else {

        title.innerText = "Our Makeup Collection";

        resetButton.style.display = "none";

        const categories = [

            "Face Essentials",

            "Cheeks Couture",

            "Lip Favorites",

            "Eye & Brow Artistry",

            "Skincare & Hybrids"

        ];

        let html = "";

        for (let i = 0; i < categories.length; i++) {

            let icon = "";

            if (categories[i] === "Face Essentials") {
                icon = "✨";
            }

            else if (categories[i] === "Cheeks Couture") {
                icon = "🌸";
            }

            else if (categories[i] === "Lip Favorites") {
                icon = "💄";
            }

            else if (categories[i] === "Eye & Brow Artistry") {
                icon = "👁️";
            }

            else {
                icon = "🌿";
            }

            html += `
                <h3 style="
                    color:#933B5B;
                    border-bottom:2px solid #9F9679;
                    margin:2.5rem 0 1rem 0;
                    padding-bottom:0.5rem;
                ">
                    ${icon} ${categories[i]}
                </h3>

                <div class="product-grid">
            `;

            for (let j = 0; j < productsList.length; j++) {

                if (productsList[j].category === categories[i]) {

                    html += buildProductCard(productsList[j]);

                }

            }

            html += "</div>";

        }

        contentContainer.innerHTML = html;

    }

}


// ===============================
// Run When Page Loads
// ===============================
window.onload = function () {

    updateCartUI();

    displayProducts();

};