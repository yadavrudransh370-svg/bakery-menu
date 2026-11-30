
// ======================================
// ROYAL BITES CAFE - FOOD ORDERING SYSTEM
// ======================================

// FOOD DATABASE

const foods = [
    {
        id: 1,
        name: "Paneer Butter Masala",
        category: "Veg",
        price: 220,
        image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=600",
        description: "Creamy paneer in rich Indian gravy."
    },
    {
        id: 2,
        name: "Veg Cheese Pizza",
        category: "Veg",
        price: 180,
        image: "https://images.unsplash.com/photo-1579751626657-72bc17010498?w=600",
        description: "Cheesy pizza with fresh vegetables."
    },
    {
        id: 3,
        name: "Veg Biryani",
        category: "Veg",
        price: 160,
        image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=600",
        description: "Aromatic rice with delicious spices."
    },
    {
        id: 4,
        name: "French Fries",
        category: "Veg",
        price: 100,
        image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600",
        description: "Golden and crispy potato fries."
    },
    {
        id: 5,
        name: "Veg Burger",
        category: "Veg",
        price: 130,
        image: "https://images.unsplash.com/photo-1520072959219-c595dc870360?w=600",
        description: "Fresh burger with crispy veg patty."
    },
    {
        id: 6,
        name: "White Sauce Pasta",
        category: "Veg",
        price: 190,
        image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=600",
        description: "Creamy pasta with herbs and cheese."
    },
    {
        id: 7,
        name: "Chicken Biryani",
        category: "Non-Veg",
        price: 250,
        image: "https://images.unsplash.com/photo-1563379091339-03246963d51a?w=600",
        description: "Spicy chicken biryani with rich flavour."
    },
    {
        id: 8,
        name: "Chicken Tikka",
        category: "Non-Veg",
        price: 280,
        image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=600",
        description: "Smoky grilled chicken with spices."
    },
    {
        id: 9,
        name: "Chicken Burger",
        category: "Non-Veg",
        price: 150,
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600",
        description: "Juicy chicken patty with fresh salad."
    },
    {
        id: 10,
        name: "Chicken Momos",
        category: "Non-Veg",
        price: 130,
        image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=600",
        description: "Delicious dumplings with spicy chutney."
    },
    {
        id: 11,
        name: "Cold Coffee",
        category: "Cafe",
        price: 100,
        image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600",
        description: "Chilled creamy coffee delight."
    },
    {
        id: 12,
        name: "Chocolate Brownie",
        category: "Cafe",
        price: 120,
        image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600",
        description: "Rich chocolate dessert for sweet cravings."
    }
];

// ======================================
// VARIABLES
// ======================================

let cart = [];

let currentCategory = "All";

const foodGrid = document.getElementById("foodGrid");
const searchInput = document.getElementById("searchInput");

const cartSidebar = document.getElementById("cartSidebar");
const cartOverlay = document.getElementById("cartOverlay");

const cartItems = document.getElementById("cartItems");

const cartCount = document.getElementById("cartCount");

const subtotalText = document.getElementById("subtotal");
const deliveryFeeText = document.getElementById("deliveryFee");
const totalAmountText = document.getElementById("totalAmount");

const checkoutBtn = document.getElementById("checkoutBtn");


// ======================================
// DISPLAY FOOD ITEMS
// ======================================

function displayFoods(items) {

    foodGrid.innerHTML = "";

    if (items.length === 0) {

        foodGrid.innerHTML = `
            <div class="no-results">
                <h2>Food Not Found!</h2>
                <p>Try searching another food item.</p>
            </div>
        `;

        return;
    }

    items.forEach(food => {

        const card = document.createElement("article");

        card.className = "food-card";

        card.innerHTML = `
            <div class="food-image">

                <img
                    src="${food.image}"
                    alt="${food.name}"
                    loading="lazy"
                >

                <span class="food-tag">
                    ${food.category === "Veg" ? "🟢 Veg" :
                      food.category === "Non-Veg" ? "🔴 Non-Veg" :
                      "☕ Cafe"}
                </span>

            </div>

            <div class="food-info">

                <h3>${food.name}</h3>

                <p>${food.description}</p>

                <div class="food-bottom">

                    <span class="food-price">
                        ₹${food.price}
                    </span>

                    <button
                        class="add-btn"
                        data-id="${food.id}"
                    >
                        + Add
                    </button>

                </div>

            </div>
        `;

        foodGrid.appendChild(card);

    });

}


// ======================================
// CATEGORY FILTER
// ======================================

const categoryButtons =
    document.querySelectorAll(".category-btn");

categoryButtons.forEach(button => {

    button.addEventListener("click", () => {

        categoryButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        currentCategory = button.dataset.category;

        filterFoods();

    });

});


// ======================================
// SEARCH FOOD
// ======================================

searchInput.addEventListener("input", filterFoods);


function filterFoods() {

    const searchValue =
        searchInput.value.toLowerCase().trim();

    const filteredFoods = foods.filter(food => {

        const matchesCategory =
            currentCategory === "All" ||
            food.category === currentCategory;

        const matchesSearch =
            food.name.toLowerCase().includes(searchValue);

        return matchesCategory && matchesSearch;

    });

    displayFoods(filteredFoods);

}


// ======================================
// ADD FOOD TO CART
// ======================================

foodGrid.addEventListener("click", event => {

    const button = event.target.closest(".add-btn");

    if (!button) return;

    const foodId = Number(button.dataset.id);

    const selectedFood =
        foods.find(food => food.id === foodId);

    if (!selectedFood) return;

    const existingItem =
        cart.find(item => item.id === foodId);

    if (existingItem) {

        existingItem.quantity++;

    } else {

        cart.push({
            ...selectedFood,
            quantity: 1
        });

    }

    updateCart();

    button.textContent = "✓ Added";

    setTimeout(() => {
        button.textContent = "+ Add";
    }, 700);

});


// ======================================
// UPDATE CART
// ======================================

function updateCart() {

    cartItems.innerHTML = "";

    if (cart.length === 0) {

        cartItems.innerHTML = `
            <p class="empty-cart">
                Your cart is empty!
            </p>
        `;

    }

    cart.forEach(item => {

        const cartItem = document.createElement("div");

        cartItem.className = "cart-item";

        cartItem.innerHTML = `

            <img src="${item.image}" alt="${item.name}">

            <div class="cart-item-info">

                <h4>${item.name}</h4>

                <p>₹${item.price * item.quantity}</p>

                <div class="quantity">

                    <button
                        data-action="decrease"
                        data-id="${item.id}"
                        aria-label="Decrease quantity"
                    >−</button>

                    <span>${item.quantity}</span>

                    <button
                        data-action="increase"
                        data-id="${item.id}"
                        aria-label="Increase quantity"
                    >+</button>

                </div>

            </div>

            <button
                class="remove-btn"
                data-action="remove"
                data-id="${item.id}"
                aria-label="Remove item"
            >✕</button>

        `;

        cartItems.appendChild(cartItem);

    });


    // Calculate total quantity

    const totalQuantity = cart.reduce(
        (sum, item) => sum + item.quantity,
        0
    );

    cartCount.textContent = totalQuantity;


    // Calculate subtotal

    const subtotal = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );


    // Delivery charges

    const deliveryFee = cart.length > 0 ? 40 : 0;

    const total = subtotal + deliveryFee;


    // Update bill

    subtotalText.textContent = "₹" + subtotal;

    deliveryFeeText.textContent = "₹" + deliveryFee;

    totalAmountText.textContent = "₹" + total;


    // Disable checkout if cart is empty

    checkoutBtn.disabled = cart.length === 0;

}


// ======================================
// CART QUANTITY & REMOVE
// ======================================

cartItems.addEventListener("click", event => {

    const button = event.target.closest("[data-action]");

    if (!button) return;

    const id = Number(button.dataset.id);

    const action = button.dataset.action;

    const item = cart.find(food => food.id === id);

    if (!item) return;

    if (action === "increase") {

        item.quantity++;

    }

    else if (action === "decrease") {

        item.quantity--;

        if (item.quantity <= 0) {

            cart = cart.filter(food => food.id !== id);

        }

    }

    else if (action === "remove") {

        cart = cart.filter(food => food.id !== id);

    }

    updateCart();

});


// ======================================
// OPEN & CLOSE CART
// ======================================

function openCart() {

    cartSidebar.classList.add("open");

    cartOverlay.classList.add("show");

}

function closeCart() {

    cartSidebar.classList.remove("open");

    cartOverlay.classList.remove("show");

}

document.getElementById("cartToggle")
    .addEventListener("click", openCart);

document.getElementById("closeCart")
    .addEventListener("click", closeCart);

cartOverlay.addEventListener("click", closeCart);


// ======================================
// PLAY ORDER / CHECKOUT
// ======================================

const successModal =
    document.getElementById("successModal");

checkoutBtn.addEventListener("click", () => {

    if (cart.length === 0) return;

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    ) + 40;

    document.getElementById("orderMessage").textContent =
        `Your demo order total is ₹${total}. Thank you for choosing Royal Bites Café!`;

    successModal.classList.add("show");

    cart = [];

    updateCart();

    closeCart();

});


// ======================================
// CONTINUE SHOPPING
// ======================================

document.getElementById("continueBtn")
    .addEventListener("click", () => {

        successModal.classList.remove("show");

    });


// ======================================
// INITIALIZE WEBSITE
// ======================================

displayFoods(foods);

updateCart();
