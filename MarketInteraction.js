// =========================================================
// BENGUETBASKET
// PRODUCT DATA
// =========================================================

const products = [

    {
        id: 1,
        name: "Benguet Strawberries",
        description:
            "Fresh and sweet strawberries grown in Benguet.",
        price: 180,
        category: "Berries",
        vendor: "Keith's Farm",
        image: "PRODUCTS/strawberry.webp"
    },

    {
        id: 2,
        name: "Fresh Blueberries",
        description:
            "Sweet blueberries perfect for snacks and desserts.",
        price: 220,
        category: "Berries",
        vendor: "Ashly's Garden",
        image: "PRODUCTS/blueberry.webp"
    },

    {
        id: 3,
        name: "Fresh Oranges",
        description:
            "Juicy and refreshing oranges packed with vitamin C.",
        price: 120,
        category: "Citrus",
        vendor: "Reimn's Farm",
        image: "PRODUCTS/orange.webp"
    },

    {
        id: 4,
        name: "Fresh Lemons",
        description:
            "Fresh lemons ideal for drinks, cooking, and desserts.",
        price: 100,
        category: "Citrus",
        vendor: "Marlon's Orchard",
        image: "PRODUCTS/lemon.webp"
    },

    {
        id: 5,
        name: "Ripe Mangoes",
        description:
            "Sweet and juicy mangoes ready to eat.",
        price: 150,
        category: "Tropical",
        vendor: "Ashly's Garden",
        image: "PRODUCTS/mango.webp"
    },

    {
        id: 6,
        name: "Fresh Pineapple",
        description:
            "Sweet and refreshing locally sourced pineapple.",
        price: 130,
        category: "Tropical",
        vendor: "Keith's Farm",
        image: "PRODUCTS/pineapple.webp"
    },

    {
        id: 7,
        name: "Fresh Avocado",
        description:
            "Creamy and nutritious avocados from local growers.",
        price: 140,
        category: "Local",
        vendor: "Marlon's Orchard",
        image: "PRODUCTS/avocado.webp"
    },

    {
        id: 8,
        name: "Fresh Apples",
        description:
            "Crisp and delicious apples for everyday snacking.",
        price: 160,
        category: "Local",
        vendor: "Reimn's Farm",
        image: "PRODUCTS/apple.webp"
    },

    {
        id: 9,
        name: "Fresh Bananas",
        description:
            "Naturally sweet bananas perfect for everyday snacks.",
        price: 90,
        category: "Tropical",
        vendor: "Keith's Farm",
        image: "PRODUCTS/banana.webp"
    },

    {
        id: 10,
        name: "Fresh Watermelon",
        description:
            "Juicy and refreshing watermelon perfect for hot days.",
        price: 200,
        category: "Tropical",
        vendor: "Marlon's Orchard",
        image: "PRODUCTS/watermelon.webp"
    }

];


// =========================================================
// CART
// =========================================================

let cart =
    JSON.parse(
        localStorage.getItem(
            "benguetBasketCart"
        )
    ) || [];


// =========================================================
// DISPLAY PRODUCTS
// =========================================================

function displayProducts(productList) {

    const container =
        document.getElementById(
            "product-container"
        );


    container.innerHTML = "";


    if (productList.length === 0) {

        container.innerHTML = `

            <div class="no-products">

                <div class="no-products-icon">
                    🍃
                </div>

                <h3>
                    No fruits found
                </h3>

                <p>
                    Try searching for another fruit.
                </p>

            </div>

        `;

        return;
    }


    productList.forEach(product => {

        const card =
            document.createElement("div");


        card.className =
            "product-card";


        card.innerHTML = `
            
              <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
              </div>
          

            <div class="product-info">

                <h3>
                    ${product.name}
                </h3>


                <p>
                    ${product.description}
                </p>


                <div class="price">
                    ₱${product.price.toLocaleString()}
                </div>


                <div class="vendor">
                    🌱 ${product.vendor}
                </div>


                <button
                    class="add-button"
                    onclick="addToCart(${product.id})"
                >
                    🛒 Add to Cart
                </button>

            </div>
         
        `;


        container.appendChild(card);

    });

}


// =========================================================
// ADD TO CART
// =========================================================

function addToCart(productId) {

    const product =
        products.find(
            product =>
                product.id === productId
        );


    if (!product) {
        return;
    }


    const existing =
        cart.find(
            item =>
                item.id === productId
        );


    if (existing) {

        existing.quantity++;

    } else {

        cart.push({

            ...product,

            quantity: 1

        });

    }


    saveCart();

    updateCart();


    // Button feedback

    const buttons =
        document.querySelectorAll(
            ".add-button"
        );


    buttons.forEach(button => {

        if (
            button.getAttribute(
                "onclick"
            ) ===
            `addToCart(${productId})`
        ) {

            const original =
                button.innerHTML;


            button.innerHTML =
                "✓ Added!";


            button.disabled = true;


            setTimeout(() => {

                button.innerHTML =
                    original;

                button.disabled = false;

            }, 800);

        }

    });

}


// =========================================================
// SAVE CART
// =========================================================

function saveCart() {

    localStorage.setItem(

        "benguetBasketCart",

        JSON.stringify(cart)

    );

}


// =========================================================
// UPDATE CART
// =========================================================

function updateCart() {

    const cartItems =
        document.getElementById(
            "cart-items"
        );


    const cartCount =
        document.getElementById(
            "cart-count"
        );


    const cartTotal =
        document.getElementById(
            "cart-total"
        );


    cartItems.innerHTML = "";


    let total = 0;

    let itemCount = 0;


    cart.forEach(item => {

        total +=
            item.price *
            item.quantity;


        itemCount +=
            item.quantity;


        const div =
            document.createElement(
                "div"
            );


        div.className =
            "cart-item";


        div.innerHTML = `

            <div class="cart-item-info">

                <div class="cart-item-name">

                    ${item.image}
                    ${item.name}

                </div>

                <div class="cart-item-price">

                    ₱${item.price.toLocaleString()}
                    each

                </div>

            </div>


            <div class="quantity-controls">

                <button
                    onclick="changeQuantity(
                        ${item.id},
                        -1
                    )"
                >
                    −
                </button>


                <strong>
                    ${item.quantity}
                </strong>


                <button
                    onclick="changeQuantity(
                        ${item.id},
                        1
                    )"
                >
                    +
                </button>

            </div>

        `;


        cartItems.appendChild(div);

    });


    if (cart.length === 0) {

        cartItems.innerHTML = `

            <div class="empty-cart">

                <div class="empty-cart-icon">
                    🛒
                </div>

                <p>
                    Your cart is empty.
                </p>

                <small>
                    Add some fresh fruits!
                </small>

            </div>

        `;

    }


    cartCount.textContent =
        itemCount;


    cartTotal.textContent =
        total.toLocaleString();

}


// =========================================================
// CHANGE QUANTITY
// =========================================================

function changeQuantity(
    productId,
    amount
) {

    const item =
        cart.find(
            product =>
                product.id === productId
        );


    if (!item) {
        return;
    }


    item.quantity += amount;


    if (item.quantity <= 0) {

        cart =
            cart.filter(
                product =>
                    product.id !== productId
            );

    }


    saveCart();

    updateCart();

}


// =========================================================
// OPEN CART
// =========================================================

function openCart() {

    const modal =
        document.getElementById(
            "cart-modal"
        );


    modal.style.display =
        "flex";


    updateCart();

}


// =========================================================
// CLOSE CART
// =========================================================

function closeCart() {

    document.getElementById(
        "cart-modal"
    ).style.display =
        "none";

}


// =========================================================
// CLOSE CART BY CLICKING OUTSIDE
// =========================================================

document
    .getElementById("cart-modal")
    .addEventListener(
        "click",
        function(event) {

            if (
                event.target ===
                this
            ) {

                closeCart();

            }

        }
    );


// =========================================================
// CHECKOUT
// =========================================================

function checkout() {

    if (cart.length === 0) {

        alert(
            "Your cart is empty!"
        );

        return;
    }


    const total =
        cart.reduce(
            (sum, item) =>

                sum +
                item.price *
                item.quantity,

            0
        );


    alert(

        "Order confirmed!\n\n" +

        "Total: ₱" +
        total.toLocaleString() +

        "\n\n" +

        "Payment Method: " +
        "GCash (Simulation)" +

        "\n\n" +

        "Thank you for shopping at " +
        "BenguetBasket!"

    );


    cart = [];


    saveCart();

    updateCart();

    closeCart();

}


// =========================================================
// CATEGORY FILTER
// =========================================================

function filterProducts(category) {

    if (category === "All") {

        displayProducts(products);

        return;
    }


    const filtered =
        products.filter(
            product =>
                product.category ===
                category
        );


    displayProducts(filtered);

}


// =========================================================
// SEARCH
// =========================================================

function searchProducts() {

    const search =
        document
            .getElementById("search")
            .value
            .toLowerCase()
            .trim();


    const filtered =
        products.filter(
            product =>

                product.name
                    .toLowerCase()
                    .includes(search)

                ||

                product.description
                    .toLowerCase()
                    .includes(search)

                ||

                product.category
                    .toLowerCase()
                    .includes(search)

                ||

                product.vendor
                    .toLowerCase()
                    .includes(search)
        );


    displayProducts(filtered);

}


// =========================================================
// SCROLL TO PRODUCTS
// =========================================================

function scrollToProducts() {

    document
        .getElementById("products")
        .scrollIntoView({
            behavior: "smooth"
        });

}


// =========================================================
// CONTACT FORM
// =========================================================

document
    .getElementById("contact-form")
    .addEventListener(
        "submit",
        function(event) {

            event.preventDefault();


            alert(
                "Thank you! " +
                "Your message has been sent."
            );


            this.reset();

        }
    );


// =========================================================
// SEARCH EVENT
// =========================================================

document
    .getElementById("search")
    .addEventListener(
        "input",
        searchProducts
    );


// =========================================================
// INITIALIZE WEBSITE
// =========================================================

displayProducts(products);

updateCart();