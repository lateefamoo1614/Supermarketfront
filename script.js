
/* ============================================
   JOBAAN ESSENTIALS STORE
   Shopping Website Functionality
============================================ */

/* WHATSAPP NUMBERS */
const WHATSAPP_NUMBERS = [
    {
        name: "WhatsApp 1",
        number: "2347073807725"
    },
    {
        name: "WhatsApp 2",
        number: "2347053877434"
    }
];

/* PRODUCT INVENTORY */
const products = [
    {
        id: 1,
        name: "Fresh Tomatoes",
        category: "Fruits & Vegetables",
        price: 2500,
        image: "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=600",
        description: "Fresh quality tomatoes"
    },
    {
        id: 2,
        name: "Fresh Apples",
        category: "Fruits & Vegetables",
        price: 4500,
        image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=600",
        description: "Fresh and delicious apples"
    },
    {
        id: 3,
        name: "Fresh Bananas",
        category: "Fruits & Vegetables",
        price: 2000,
        image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=600",
        description: "Fresh ripe bananas"
    },
    {
        id: 4,
        name: "Fresh Carrots",
        category: "Fruits & Vegetables",
        price: 1800,
        image: "https://images.unsplash.com/photo-1445282768818-728615cc910a?w=600",
        description: "Fresh carrots"
    },
    {
        id: 5,
        name: "Milk",
        category: "Dairy & Eggs",
        price: 3500,
        image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=600",
        description: "Quality dairy milk"
    },
    {
        id: 6,
        name: "Fresh Eggs",
        category: "Dairy & Eggs",
        price: 5000,
        image: "https://images.unsplash.com/photo-1506976785307-8732e854ad03?w=600",
        description: "Fresh eggs"
    },
    {
        id: 7,
        name: "Bread",
        category: "Bakery",
        price: 1800,
        image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600",
        description: "Fresh bakery bread"
    },
    {
        id: 8,
        name: "Rice",
        category: "Food & Groceries",
        price: 6500,
        image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=600",
        description: "Quality rice"
    },
    {
        id: 9,
        name: "Cooking Oil",
        category: "Food & Groceries",
        price: 7500,
        image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=600",
        description: "Cooking oil"
    },
    {
        id: 10,
        name: "Orange Juice",
        category: "Beverages",
        price: 2500,
        image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=600",
        description: "Refreshing orange juice"
    },
    {
        id: 11,
        name: "Soft Drink",
        category: "Beverages",
        price: 1000,
        image: "https://images.unsplash.com/photo-1629203851122-3726ecdf080e?w=600",
        description: "Refreshing soft drink"
    },
    {
        id: 12,
        name: "Potato Chips",
        category: "Snacks & Confectionery",
        price: 1200,
        image: "https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=600",
        description: "Crispy potato chips"
    },
    {
        id: 13,
        name: "Chocolate",
        category: "Snacks & Confectionery",
        price: 1800,
        image: "https://images.unsplash.com/photo-1548907040-4d42bfc9e44c?w=600",
        description: "Chocolate snack"
    },
    {
        id: 14,
        name: "Laundry Detergent",
        category: "Household Essentials",
        price: 3000,
        image: "https://images.unsplash.com/photo-1585421514738-01798e348b17?w=600",
        description: "Household cleaning essential"
    },
    {
        id: 15,
        name: "Bath Soap",
        category: "Toiletries & Personal Care",
        price: 1500,
        image: "https://images.unsplash.com/photo-1600857544200-b2f666a9a2ec?w=600",
        description: "Personal care soap"
    },
    {
        id: 16,
        name: "Body Lotion",
        category: "Beauty & Cosmetics",
        price: 4500,
        image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600",
        description: "Body care lotion"
    }
];

/* CATEGORY INVENTORY */
const categories = [
    {
        name: "Food & Groceries",
        icon: "🛒"
    },
    {
        name: "Beverages",
        icon: "🥤"
    },
    {
        name: "Snacks & Confectionery",
        icon: "🍫"
    },
    {
        name: "Dairy & Eggs",
        icon: "🥛"
    },
    {
        name: "Bakery",
        icon: "🍞"
    },
    {
        name: "Frozen Foods",
        icon: "🧊"
    },
    {
        name: "Fruits & Vegetables",
        icon: "🥦"
    },
    {
        name: "Meat & Seafood",
        icon: "🍗"
    },
    {
        name: "Toiletries & Personal Care",
        icon: "🧴"
    },
    {
        name: "Beauty & Cosmetics",
        icon: "💄"
    },
    {
        name: "Household Essentials",
        icon: "🏠"
    }
];

/* APPLICATION STATE */
let cart = [];

try {
    const savedCart = JSON.parse(
        localStorage.getItem("jobaanCart") || "[]"
    );

    if (Array.isArray(savedCart)) {
        cart = savedCart.filter(item =>
            products.some(product => product.id === item.id) &&
            Number.isInteger(item.quantity) &&
            item.quantity > 0
        );
    }
} catch (error) {
    cart = [];
}

let activeCategory = "all";

/* ELEMENT REFERENCES */
const productGrid = document.getElementById("productGrid");
const categoryGrid = document.getElementById("categoryGrid");
const categoryFilter = document.getElementById("categoryFilter");
const searchInput = document.getElementById("searchInput");

const cartDrawer = document.getElementById("cartDrawer");
const cartOverlay = document.getElementById("cartOverlay");
const cartItems = document.getElementById("cartItems");

const cartCount = document.getElementById("cartCount");
const cartItemCount = document.getElementById("cartItemCount");
const cartTotal = document.getElementById("cartTotal");

const emptyProducts = document.getElementById("emptyProducts");
const toastMessage = document.getElementById("toastMessage");

/* FORMAT NIGERIAN CURRENCY */
function formatCurrency(amount) {
    return new Intl.NumberFormat("en-NG", {
        style: "currency",
        currency: "NGN",
        maximumFractionDigits: 0
    }).format(amount);
}

/* SAVE CART */
function saveCart() {
    try {
        localStorage.setItem(
            "jobaanCart",
            JSON.stringify(cart)
        );
    } catch (error) {
        console.error("Unable to save shopping cart:", error);
    }
}

/* SHOW NOTIFICATION */
let toastTimeout;

function showToast(message) {
    toastMessage.textContent = message;
    toastMessage.classList.add("show");

    clearTimeout(toastTimeout);

    toastTimeout = setTimeout(() => {
        toastMessage.classList.remove("show");
    }, 2500);
}

/* DISPLAY CATEGORIES */
function renderCategories() {
    categoryGrid.innerHTML = "";

    categories.forEach(category => {
        const card = document.createElement("button");

        card.type = "button";
        card.className = "category-card";

        card.innerHTML = `
            <span class="category-icon">${category.icon}</span>
            <h3>${category.name}</h3>
        `;

        card.classList.toggle(
            "active",
            activeCategory === category.name
        );

        card.addEventListener("click", () => {
            activeCategory =
                activeCategory === category.name
                    ? "all"
                    : category.name;

            categoryFilter.value = activeCategory;

            renderCategories();
            renderProducts();

            document.getElementById("products").scrollIntoView({
                behavior: "smooth"
            });
        });

        categoryGrid.appendChild(card);
    });

    const existingOptions = new Set(
        Array.from(categoryFilter.options).map(option => option.value)
    );

    categories.forEach(category => {
        if (!existingOptions.has(category.name)) {
            const option = document.createElement("option");

            option.value = category.name;
            option.textContent = category.name;

            categoryFilter.appendChild(option);
        }
    });
}

/* DISPLAY PRODUCTS */
function renderProducts() {
    const searchTerm = searchInput.value.trim().toLowerCase();

    const filteredProducts = products.filter(product => {
        const matchesSearch =
            product.name.toLowerCase().includes(searchTerm) ||
            product.category.toLowerCase().includes(searchTerm);

        const matchesCategory =
            activeCategory === "all" ||
            product.category === activeCategory;

        return matchesSearch && matchesCategory;
    });

    productGrid.innerHTML = "";

    emptyProducts.hidden = filteredProducts.length !== 0;

    filteredProducts.forEach(product => {
        const card = document.createElement("article");

        card.className = "product-card";

        card.innerHTML = `
            <div class="product-image">
                <img
                    src="${product.image}"
                    alt="${product.name}"
                    loading="lazy"
                >
            </div>

            <div class="product-info">
                <span class="product-category">
                    ${product.category}
                </span>

                <h3>${product.name}</h3>

                <p class="product-price">
                    ${formatCurrency(product.price)}
                </p>

                <button
                    class="add-to-cart"
                    type="button"
                    data-product-id="${product.id}"
                >
                    Add to Cart
                </button>
            </div>
        `;

        card.querySelector(".add-to-cart").addEventListener(
            "click",
            () => addToCart(product.id)
        );

        productGrid.appendChild(card);
    });
}

/* ADD PRODUCT TO CART */
function addToCart(productId) {
    const product = products.find(
        item => item.id === productId
    );

    if (!product) return;

    const existingItem = cart.find(
        item => item.id === productId
    );

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            id: productId,
            quantity: 1
        });
    }

    saveCart();
    renderCart();

    showToast(`${product.name} added to cart`);
}

/* INCREASE PRODUCT QUANTITY */
function increaseQuantity(productId) {
    const item = cart.find(
        product => product.id === productId
    );

    if (!item) return;

    item.quantity++;

    saveCart();
    renderCart();
}

/* DECREASE PRODUCT QUANTITY */
function decreaseQuantity(productId) {
    const item = cart.find(
        product => product.id === productId
    );

    if (!item) return;

    item.quantity--;

    if (item.quantity <= 0) {
        cart = cart.filter(
            product => product.id !== productId
        );
    }

    saveCart();
    renderCart();
}

/* REMOVE PRODUCT */
function removeFromCart(productId) {
    cart = cart.filter(
        item => item.id !== productId
    );

    saveCart();
    renderCart();

    showToast("Product removed from cart");
}

/* CALCULATE CART TOTAL */
function calculateCartTotal() {
    return cart.reduce((total, item) => {
        const product = products.find(
            product => product.id === item.id
        );

        return total + (
            product ? product.price * item.quantity : 0
        );
    }, 0);
}

/* DISPLAY SHOPPING CART */
function renderCart() {
    const totalQuantity = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    cartCount.textContent = totalQuantity;
    cartItemCount.textContent =
        `${totalQuantity} ${totalQuantity === 1 ? "item" : "items"}`;

    cartTotal.textContent = formatCurrency(
        calculateCartTotal()
    );

    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <span>🛒</span>
                <h3>Your cart is empty</h3>
                <p>Add products to get started.</p>
            </div>
        `;

        return;
    }

    cart.forEach(item => {
        const product = products.find(
            product => product.id === item.id
        );

        if (!product) return;

        const cartItem = document.createElement("div");

        cartItem.className = "cart-item";

        cartItem.innerHTML = `
            <img src="${product.image}" alt="${product.name}">

            <div class="cart-item-details">

                <h4>${product.name}</h4>

                <p>
                    ${formatCurrency(product.price * item.quantity)}
                </p>

                <div class="quantity-controls">

                    <button
                        type="button"
                        data-action="decrease"
                        aria-label="Decrease quantity"
                    >−</button>

                    <span>${item.quantity}</span>

                    <button
                        type="button"
                        data-action="increase"
                        aria-label="Increase quantity"
                    >+</button>

                </div>

                <button
                    class="remove-item"
                    type="button"
                    data-action="remove"
                >
                    Remove
                </button>

            </div>
        `;

        cartItem.querySelector(
            '[data-action="decrease"]'
        ).addEventListener("click", () => {
            decreaseQuantity(product.id);
        });

        cartItem.querySelector(
            '[data-action="increase"]'
        ).addEventListener("click", () => {
            increaseQuantity(product.id);
        });

        cartItem.querySelector(
            '[data-action="remove"]'
        ).addEventListener("click", () => {
            removeFromCart(product.id);
        });

        cartItems.appendChild(cartItem);
    });
}

/* OPEN CART */
function openCart() {
    cartDrawer.classList.add("active");
    cartOverlay.classList.add("active");

    document.body.style.overflow = "hidden";
}

/* CLOSE CART */
function closeCart() {
    cartDrawer.classList.remove("active");
    cartOverlay.classList.remove("active");

    document.body.style.overflow = "";
}

/* WHATSAPP CHECKOUT */
function checkoutWithWhatsApp() {
    if (cart.length === 0) {
        showToast("Your shopping cart is empty");
        return;
    }

    const orderTotal = calculateCartTotal();

    let message = "Hello JOBAAN Essentials Store!\n\n";
    message += "I would like to place an order:\n\n";

    cart.forEach(item => {
        const product = products.find(
            product => product.id === item.id
        );

        if (!product) return;

        message += `${product.name}\n`;
        message += `Quantity: ${item.quantity}\n`;
        message += `Price: ${formatCurrency(product.price * item.quantity)}\n\n`;
    });

    message += "--------------------------\n";
    message += `TOTAL: ${formatCurrency(orderTotal)}\n`;
    message += "--------------------------\n\n";
    message += "Please confirm my order. Thank you!";

    const encodedMessage = encodeURIComponent(message);

    const selectedNumber = WHATSAPP_NUMBERS[0].number;

    const whatsappURL =
        `https://wa.me/${selectedNumber}?text=${encodedMessage}`;

    window.open(whatsappURL, "_blank", "noopener,noreferrer");
}

/* CHOOSE WHATSAPP NUMBER */
function chooseWhatsAppNumber() {
    if (cart.length === 0) {
        showToast("Add products before placing an order");
        return;
    }

    const choice = window.prompt(
        "Choose your WhatsApp number:\n\n" +
        "1 - 07073807725\n" +
        "2 - 07053877434\n\n" +
        "Enter 1 or 2:"
    );

    if (choice !== "1" && choice !== "2") {
        return;
    }

    const selectedNumber = WHATSAPP_NUMBERS[
        Number(choice) - 1
    ].number;

    const orderTotal = calculateCartTotal();

    let message = "Hello JOBAAN Essentials Store!\n\n";
    message += "I would like to place an order:\n\n";

    cart.forEach(item => {
        const product = products.find(
            product => product.id === item.id
        );

        if (!product) return;

        message += `${product.name} x ${item.quantity}\n`;
        message += `${formatCurrency(product.price * item.quantity)}\n\n`;
    });

    message += `TOTAL: ${formatCurrency(orderTotal)}\n\n`;
    message += "Please confirm my order. Thank you!";

    const url =
        `https://wa.me/${selectedNumber}?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank", "noopener,noreferrer");
}

/* MOBILE NAVIGATION */
function setupNavigation() {
    const menuButton = document.getElementById("menuButton");
    const mainNavigation = document.getElementById("mainNavigation");

    menuButton.addEventListener("click", () => {
        mainNavigation.classList.toggle("active");
    });

    mainNavigation.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            mainNavigation.classList.remove("active");
        });
    });
}

/* SEARCH */
searchInput.addEventListener("input", renderProducts);

/* CATEGORY FILTER */
categoryFilter.addEventListener("change", () => {
    activeCategory = categoryFilter.value;

    renderCategories();
    renderProducts();
});

/* CART BUTTONS */
document.getElementById("openCart").addEventListener(
    "click",
    openCart
);

document.getElementById("closeCart").addEventListener(
    "click",
    closeCart
);

document.getElementById("continueShopping").addEventListener(
    "click",
    closeCart
);

cartOverlay.addEventListener("click", closeCart);

/* CHECKOUT BUTTON */
document.getElementById("checkoutButton").addEventListener(
    "click",
    chooseWhatsAppNumber
);

/* KEYBOARD ACCESSIBILITY */
document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        closeCart();

        document.getElementById("mainNavigation")
            .classList.remove("active");
    }
});

/* INITIALIZE WEBSITE */
function initializeStore() {
    renderCategories();
    renderProducts();
    renderCart();
    setupNavigation();

    document.getElementById("currentYear").textContent =
        new Date().getFullYear();
}

initializeStore();

