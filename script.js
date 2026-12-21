/* GLOBAL VARIABLES */

const canteenName = "RGUKT Campus Canteen";
const gstRate = 0.05;

let cart = [];


/* MODULE 1: VARIABLES AND SCOPE */

function exploreScope() {

    var foodItem = "Chicken Biryani";
    let quantity = 2;
    const price = 150;

    function calculateBill() {
        let total = price * quantity;
        return total;
    }

    if (true) {
        let discount = 30;
        const gst = 5;
        console.log(discount, gst);
    }

    function cartDetails() {
        let amount = 500;

        function displayAmount() {
            console.log("Cart Amount:", amount);
        }

        displayAmount();
    }

    cartDetails();

    document.getElementById("scopeResult").innerHTML =
        "Canteen: " + canteenName +
        "<br>Food: " + foodItem +
        "<br>Quantity: " + quantity +
        "<br>Price: ₹" + price +
        "<br>Total Bill: ₹" + calculateBill();

    console.log("Variables and Scope Demonstrated");
}


/* MODULE 2: JAVASCRIPT FUNCTIONS */

// Function Declaration

function calculateTotal(price, quantity) {
    return price * quantity;
}

function functionDeclaration() {

    let result = calculateTotal(100, 2);

    document.getElementById("functionResult").innerHTML =
        "Function Declaration: Total = ₹" + result;
}


// Function Expression

const calculateGST = function(amount) {
    return amount * 0.05;
};

function functionExpression() {

    let result = calculateGST(500);

    document.getElementById("functionResult").innerHTML =
        "Function Expression: GST = ₹" + result;
}


// Arrow Function

const calculateDiscount = (amount) => amount * 0.10;

function arrowFunction() {

    let result = calculateDiscount(500);

    document.getElementById("functionResult").innerHTML =
        "Arrow Function: Discount = ₹" + result;
}


// Anonymous Function

function anonymousFunction() {

    document.getElementById("functionResult").innerHTML =
        "Anonymous Function Executed!";

    console.log("Anonymous Function Executed");
}


// IIFE

function iifeFunction() {

    (function() {
        console.log("Canteen Application Initialized");
    })();

    document.getElementById("functionResult").innerHTML =
        "IIFE Executed Successfully!";
}


/* MODULE 3: JAVASCRIPT EVENTS */

// Mouse Events

const mouseBtn = document.getElementById("mouseBtn");

mouseBtn.addEventListener("click", function() {

    document.getElementById("mouseResult").innerHTML =
        "Mouse Click Event Triggered!";
});

mouseBtn.addEventListener("mouseover", function() {
    mouseBtn.style.background = "orange";
});

mouseBtn.addEventListener("mouseout", function() {
    mouseBtn.style.background = "#8A354D";
});

mouseBtn.addEventListener("dblclick", function() {

    document.getElementById("mouseResult").innerHTML =
        "Double Click Event Triggered!";
});


// Keyboard Events

document.getElementById("searchInput")
.addEventListener("keyup", function(event) {

    document.getElementById("keyboardResult").innerHTML =
        "You Pressed: " + event.key;
});


// Form Events

const studentInput = document.getElementById("studentName");

studentInput.addEventListener("focus", function() {
    studentInput.style.background = "#fff2cc";
});

studentInput.addEventListener("blur", function() {
    studentInput.style.background = "white";
});

document.getElementById("testForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    document.getElementById("formResult").innerHTML =
        "Welcome " + studentInput.value;
});


/* MODULE 4: EVENT HANDLING */

// Inline Event

function inlineEvent() {
    alert("Inline Event Executed!");
}


// DOM Event Property

document.getElementById("domBtn").onclick = function() {

    document.getElementById("triggerResult").innerHTML =
        "DOM Event Property Executed!";
};


// addEventListener

const cartBtn = document.getElementById("cartBtn");

function sampleCartEvent() {

    document.getElementById("triggerResult").innerHTML =
        "Sample Item Added Successfully!";
}

cartBtn.addEventListener("click", sampleCartEvent);


// removeEventListener

function removeEvent() {

    cartBtn.removeEventListener("click", sampleCartEvent);

    document.getElementById("triggerResult").innerHTML =
        "Event Listener Removed!";
}


// click() Method

function autoAdd() {
    cartBtn.click();
}


// Custom Event

const cartElement = document.getElementById("cartItems");

cartElement.addEventListener("itemAdded", function() {

    document.getElementById("triggerResult").innerHTML =
        "Custom Cart Update Event Triggered!";
});

function generateCustomEvent() {

    const event = new Event("itemAdded");

    cartElement.dispatchEvent(event);
}


// Order Custom Event

document.addEventListener("orderPlaced", function(event) {

    console.log("Order ID:", event.detail.orderId);
    console.log("Status:", event.detail.status);
});


/* MODULE 5: POPUP BOXES */

// Alert Box

function showAlert() {
    alert("Welcome to RGUKT Campus Canteen!");
}


// Confirm Box

function confirmOrder() {

    let result = confirm("Do you want to place the order?");

    if (result) {
        alert("Order Confirmed!");
    } else {
        alert("Order Cancelled!");
    }
}


// Prompt Box

function getCustomerName() {

    let customerName = prompt("Enter your name:");

    if (customerName !== null &&
        customerName.trim() !== "") {

        document.getElementById("popupResult").innerHTML =
            "Welcome, " + customerName + "!";

    } else {

        document.getElementById("popupResult").innerHTML =
            "Name was not entered.";
    }
}


/* MODULE 6: FOOD MENU AND SHOPPING CART */

// Updated Food Menu - 10 Items

const foods = [

    { name: "Chicken Dum Biryani", price: 150 },
    { name: "Chicken Fried Rice", price: 80 },
    { name: "Egg Fried Rice", price: 60 },
    { name: "Paneer Biryani", price: 100 },
    { name: "Veg Pulao", price: 70 },
    { name: "Masala Dosa", price: 40 },
    { name: "Onion Dosa", price: 50 },
    { name: "Idli (4 Pieces)", price: 30 },
    { name: "Poori (4 Pieces)", price: 40 },
    { name: "Chicken Curry with Rice", price: 120 }

];


// Display Food Menu

function displayFoods(items) {

    const container =
        document.getElementById("foodContainer");

    container.innerHTML = "";

    items.forEach(function(food) {

        const card = document.createElement("div");

        card.className = "food-card";

        card.innerHTML = `
            <h3>${food.name}</h3>
            <p>Price: ₹${food.price}</p>
            <button>Add to Cart</button>
        `;

        card.querySelector("button")
        .addEventListener("click", function() {

            addToCart(food);

        });

        container.appendChild(card);
    });
}


// Add to Cart

function addToCart(food) {

    let existingItem =
        cart.find(item => item.name === food.name);

    if (existingItem) {

        existingItem.quantity++;

    } else {

        cart.push({
            name: food.name,
            price: food.price,
            quantity: 1
        });
    }

    displayCart();

    document.getElementById("cartItems")
    .dispatchEvent(new Event("itemAdded"));
}


// Display Shopping Cart

function displayCart() {

    const container =
        document.getElementById("cartItems");

    container.innerHTML = "";

    cart.forEach(function(item, index) {

        let subtotal = item.price * item.quantity;

        const div = document.createElement("div");

        div.className = "cart-item";

        div.innerHTML = `
            <div>
                <strong>${item.name}</strong><br>
                Price: ₹${item.price}<br>
                Quantity: ${item.quantity}<br>
                Subtotal: ₹${subtotal}
            </div>

            <div>
                <button class="decrease">-</button>
                <button class="increase">+</button>
                <button class="remove">Remove</button>
            </div>
        `;

        div.querySelector(".decrease")
        .addEventListener("click", function() {
            changeQuantity(index, -1);
        });

        div.querySelector(".increase")
        .addEventListener("click", function() {
            changeQuantity(index, 1);
        });

        div.querySelector(".remove")
        .addEventListener("click", function() {
            removeItem(index);
        });

        container.appendChild(div);
    });

    calculateBill();
}


// Change Quantity

function changeQuantity(index, amount) {

    cart[index].quantity += amount;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    displayCart();
}


// Remove Item

function removeItem(index) {

    cart.splice(index, 1);

    displayCart();
}


// Calculate Bill

function calculateBill() {

    let subtotal = 0;

    cart.forEach(function(item) {

        subtotal += item.price * item.quantity;

    });

    let gst = subtotal * gstRate;

    let discount = calculateDiscount(subtotal);

    let finalTotal = subtotal + gst - discount;

    document.getElementById("subtotal").innerText =
        subtotal.toFixed(2);

    document.getElementById("gst").innerText =
        gst.toFixed(2);

    document.getElementById("discount").innerText =
        discount.toFixed(2);

    document.getElementById("total").innerText =
        finalTotal.toFixed(2);
}


// Place Order

function placeOrder() {

    if (cart.length === 0) {

        alert("Your cart is empty!");

        return;
    }

    let confirmResult =
        confirm("Do you want to place this order?");

    if (confirmResult) {

        let customerName = prompt("Enter your name:");

        if (customerName === null ||
            customerName.trim() === "") {

            alert("Please enter your name. Order not placed.");

            return;
        }

        const orderEvent = new CustomEvent("orderPlaced", {

            detail: {
                orderId: Date.now(),
                status: "Success"
            }

        });

        document.dispatchEvent(orderEvent);

        alert("Thank you " + customerName +
              "! Your order placed successfully.");

        cart = [];

        displayCart();
    }
}


// Clear Cart

function clearCart() {

    cart = [];

    displayCart();
}


// Search Food Items

document.getElementById("foodSearch")
.addEventListener("input", function() {

    let searchValue = this.value.toLowerCase();

    let filteredFoods = foods.filter(function(food) {

        return food.name.toLowerCase()
        .includes(searchValue);

    });

    displayFoods(filteredFoods);
});


// IIFE - Initialize Application

(function() {

    console.log(canteenName + " Initialized");

    displayFoods(foods);

    displayCart();

})();