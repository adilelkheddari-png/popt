/* PRODUCTS */

const products = [

    {
        id: 1,
        name: "HP Pavilion 15",
        brand: "HP",
        price: 5500,
        description: "Core i5 - RAM 8GB - SSD 512GB",
        image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=600"
    },

    {
        id: 2,
        name: "Lenovo IdeaPad 3",
        brand: "Lenovo",
        price: 4800,
        description: "Core i5 - RAM 16GB - SSD 512GB",
        image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600"
    },

    {
        id: 3,
        name: "Dell Inspiron 15",
        brand: "Dell",
        price: 6200,
        description: "Core i7 - RAM 16GB - SSD 512GB",
        image: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=600"
    },

    {
        id: 4,
        name: "MacBook Air M2",
        brand: "Apple",
        price: 11500,
        description: "Apple M2 - RAM 8GB - SSD 256GB",
        image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600"
    },

    {
        id: 5,
        name: "HP EliteBook",
        brand: "HP",
        price: 7500,
        description: "Core i7 - RAM 16GB - SSD 512GB",
        image: "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=600"
    },

    {
        id: 6,
        name: "Lenovo ThinkPad",
        brand: "Lenovo",
        price: 6900,
        description: "Core i5 - RAM 16GB - SSD 512GB",
        image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=600"
    }

];


/* VARIABLES */

const productsGrid = document.getElementById("productsGrid");

const searchInput = document.getElementById("searchInput");

const brandFilter = document.getElementById("brandFilter");

const cartBtn = document.getElementById("cartBtn");

const cartPanel = document.getElementById("cartPanel");

const closeCart = document.getElementById("closeCart");

const cartItems = document.getElementById("cartItems");

const cartCount = document.getElementById("cartCount");

const cartTotal = document.getElementById("cartTotal");

const whatsappBtn = document.getElementById("whatsappBtn");


/* WHATSAPP NUMBER */

const whatsappNumber = "212695779657";


/* CART */

let cart = [];


/* DISPLAY PRODUCTS */

function displayProducts(list) {

    productsGrid.innerHTML = "";

    if (list.length === 0) {

        productsGrid.innerHTML =
            '<p class="no-products">لم يتم العثور على أي حاسوب.</p>';

        return;
    }

    list.forEach(function(product) {

        productsGrid.innerHTML += `

            <div class="product-card">

                <img src="${product.image}" alt="${product.name}">

                <div class="product-info">

                    <h3>${product.name}</h3>

                    <p>${product.description}</p>

                    <span class="price">
                        ${product.price.toLocaleString("en-US")} DH
                    </span>

                    <button class="add-btn" data-id="${product.id}">
                        أضف إلى السلة 🛒
                    </button>

                </div>

            </div>

        `;

    });

}


/* SEARCH AND FILTER */

function filterProducts() {

    const searchValue = searchInput.value.toLowerCase();

    const selectedBrand = brandFilter.value;

    const filtered = products.filter(function(product) {

        const matchesName =
            product.name.toLowerCase().includes(searchValue);

        const matchesBrand =
            selectedBrand === "all" ||
            product.brand === selectedBrand;

        return matchesName && matchesBrand;

    });

    displayProducts(filtered);

}

searchInput.addEventListener("input", filterProducts);

brandFilter.addEventListener("change", filterProducts);


/* ADD TO CART */

function addToCart(id) {

    const product = products.find(function(item) {

        return item.id === id;

    });

    const existingItem = cart.find(function(item) {

        return item.id === id;

    });

    if (existingItem) {

        existingItem.quantity++;

    } else {

        cart.push({
            ...product,
            quantity: 1
        });

    }

    updateCart();

}


/* PRODUCT BUTTONS */

productsGrid.addEventListener("click", function(event) {

    const button = event.target.closest(".add-btn");

    if (!button) {
        return;
    }

    addToCart(Number(button.dataset.id));

});


/* UPDATE CART */

function updateCart() {

    cartItems.innerHTML = "";

    let total = 0;

    let count = 0;

    cart.forEach(function(item) {

        total += item.price * item.quantity;

        count += item.quantity;

        cartItems.innerHTML += `

            <div class="cart-item">

                <h4>${item.name}</h4>

                <p>
                    ${item.price.toLocaleString("en-US")} DH
                    × ${item.quantity}
                </p>

                <button data-remove="${item.id}">
                    حذف المنتج ✕
                </button>

            </div>

        `;

    });

    cartCount.textContent = count;

    cartTotal.textContent =
        total.toLocaleString("en-US") + " DH";

}


/* REMOVE PRODUCT */

cartItems.addEventListener("click", function(event) {

    const button = event.target.closest("[data-remove]");

    if (!button) {
        return;
    }

    const id = Number(button.dataset.remove);

    cart = cart.filter(function(item) {

        return item.id !== id;

    });

    updateCart();

});


/* OPEN CART */

cartBtn.addEventListener("click", function() {

    cartPanel.classList.add("active");

});


/* CLOSE CART */

closeCart.addEventListener("click", function() {

    cartPanel.classList.remove("active");

});


/* WHATSAPP ORDER */

whatsappBtn.addEventListener("click", function() {

    if (cart.length === 0) {

        alert("السلة فارغة! أضف حاسوباً أولاً.");

        return;

    }

    let message =

        "السلام عليكم، بغيت نطلب من LAPTOP PLANET:\n\n";

    cart.forEach(function(item) {

        message +=

            "💻 " + item.name + "\n" +

            "الكمية: " + item.quantity + "\n" +

            "الثمن: " +

            (item.price * item.quantity).toLocaleString("en-US") +

            " DH\n\n";

    });

    const total = cart.reduce(function(sum, item) {

        return sum + (item.price * item.quantity);

    }, 0);

    message +=

        "المجموع: " +

        total.toLocaleString("en-US") +

        " DH\n\n";

    message +=

        "المرجو تأكيد الطلب ومعلومات التوصيل. شكراً!";


    const whatsappURL =

        "https://wa.me/" +

        whatsappNumber +

        "?text=" +

        encodeURIComponent(message);


    window.open(whatsappURL, "_blank");

});


/* START WEBSITE */

displayProducts(products);

updateCart();