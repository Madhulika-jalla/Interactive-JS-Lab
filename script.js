// GLOBAL VARIABLES
const canteenName = "RGUKT Canteen";
const gstRate = 5;

let cart = [];


// MODULE 1: VARIABLES AND SCOPE
document.getElementById("scopeBtn").addEventListener("click", function () {
    console.clear();

    console.log("--- VARIABLES ---");

    var foodItem = "Biryani";
    foodItem = "Fried Rice";
    console.log("var:", foodItem);

    let quantity = 2;
    quantity = 5;
    console.log("let:", quantity);

    console.log("const:", gstRate);

    console.log("--- GLOBAL SCOPE ---");
    function displayCanteen() {
        console.log(canteenName);
    }
    displayCanteen();

    console.log("--- FUNCTION SCOPE ---");
    function calculateBill() {
        let total = 500;
        console.log("Bill amount:", total);
    }
    calculateBill();

    console.log("--- BLOCK SCOPE ---");
    if (true) {
        let discount = 50;
        const gst = 5;
        console.log("Discount:", discount);
        console.log("GST:", gst);
    }

    console.log("--- LEXICAL SCOPE ---");
    function cartExample() {
        let total = 500;

        function displayTotal() {
            console.log("Cart total:", total);
        }
        displayTotal();
    }
    cartExample();
    console.log("--- DEMONSTRATION COMPLETE ---");
});


// MODULE 2: FUNCTIONS
function showFunctionOutput(message) {
    document.getElementById("functionOutput").textContent = message;
}

document.getElementById("fn").addEventListener("click", function () {
    function calculateTotal(price, quantity) {
        return price * quantity;
    }

    let total = calculateTotal(100, 2);
    showFunctionOutput("Function Declaration\n100 x 2 = ₹" + total);
    console.log("Function Declaration:", total);
});

document.getElementById("fn2").addEventListener("click", function () {
    const calculateGST = function(amount) {
        return amount * 0.05;
    };

    let gst = calculateGST(500);
    showFunctionOutput("Function Expression\nGST on ₹500 = ₹" + gst);
    console.log("Function Expression:", gst);
});

document.getElementById("fn3").addEventListener("click", function () {
    const calculateDiscount = (amount) => {
        return amount * 0.10;
    };

    let discount = calculateDiscount(500);
    showFunctionOutput("Arrow Function\n10% discount on ₹500 = ₹" + discount);
    console.log("Arrow Function:", discount);
});

document.getElementById("fn4").addEventListener("click", function () {
    // This anonymous function runs when this button is clicked.
    showFunctionOutput("Anonymous Function\nThe button click callback was executed.");
    console.log("Anonymous function executed.");
});

document.getElementById("fn5").addEventListener("click", function () {
    (function() {
        showFunctionOutput("IIFE\nCanteen Application Initialized.");
        console.log("Canteen Application Initialized");
    })();
});

document.getElementById("fn6").addEventListener("click", function () {
    function welcome() {
        return "Welcome to " + canteenName;
    }

    function bill(price, quantity) {
        return price * quantity;
    }

    showFunctionOutput("Function without parameters: " + welcome() +
        "\nFunction with parameters and return value: ₹" + bill(100, 3) +
        "\nThe welcome function returns a message. The bill function returns a number.");
});


// MODULE 3: EVENTS
const mouseButton = document.getElementById("mouse_event");
const mouseArea = document.getElementById("area");

mouseButton.addEventListener("click", function () {
    console.log("Mouse button clicked.");
    document.getElementById("eventOutput").textContent = "Click event detected.";
});

mouseButton.addEventListener("dblclick", function () {
    console.log("Mouse button double-clicked.");
    document.getElementById("eventOutput").textContent = "Double-click event detected.";
});

mouseArea.addEventListener("mouseover", function () {
    mouseArea.classList.add("active");
    document.getElementById("eventOutput").textContent = "Mouse pointer entered the area.";
});

mouseArea.addEventListener("mouseout", function () {
    mouseArea.classList.remove("active");
    document.getElementById("eventOutput").textContent = "Mouse pointer left the area.";
});

mouseArea.addEventListener("mousedown", function () {
    console.log("Mouse button is pressed.");
});

mouseArea.addEventListener("mouseup", function () {
    console.log("Mouse button is released.");
});

const keyboardBox = document.getElementById("keyboardBox");

keyboardBox.addEventListener("keydown", function(event) {
    document.getElementById("keyOutput").textContent = "Key pressed: " + event.key;
    document.getElementById("eventOutput").textContent = "keydown event: " + event.key;
});

keyboardBox.addEventListener("keyup", function(event) {
    console.log("Key released:", event.key);
});

const eventName = document.getElementById("eventName");
const mealSelect = document.getElementById("mealSelect");

eventName.addEventListener("focus", function () {
    document.getElementById("formOutput").textContent = "Name field is active.";
});

eventName.addEventListener("blur", function () {
    document.getElementById("formOutput").textContent = "You left the name field.";
});

eventName.addEventListener("input", function () {
    document.getElementById("formOutput").textContent = "Name entered: " + eventName.value;
});

mealSelect.addEventListener("change", function () {
    document.getElementById("formOutput").textContent = "Selected meal: " + mealSelect.value;
});

document.getElementById("eventForm").addEventListener("submit", function(event) {
    event.preventDefault();
});


// MODULE 4: EVENT TRIGGERS AND HANDLING
function showTriggerOutput(message) {
    document.getElementById("triggerOutput").textContent = message;
}

// Inline event handler function
function inlineMessage() {
    showTriggerOutput("Inline event handler executed.");
    console.log("Inline event handler executed.");
}

document.getElementById("domPropertyBtn").onclick = function() {
    showTriggerOutput("DOM event property executed.");
    console.log("DOM event property executed.");
};

const listenerButton = document.getElementById("listenerBtn");

function listenerMessage() {
    showTriggerOutput("addEventListener() handler executed.");
    console.log("Event listener executed.");
}

listenerButton.addEventListener("click", listenerMessage);

document.getElementById("removeListenerBtn").addEventListener("click", function() {
    listenerButton.removeEventListener("click", listenerMessage);
    showTriggerOutput("The event listener was removed. Click 'Run Event Listener' to test it.");
    console.log("Event listener removed.");
});

// The Add to Cart button is also used to demonstrate click().
document.getElementById("autoAddBtn").addEventListener("click", function() {
    document.getElementById("juiceAddButton").click();
    showTriggerOutput("click() was used to automatically click Add Fresh Juice.");
});

document.getElementById("cart").addEventListener("cartUpdated", function(event) {
    showTriggerOutput("dispatchEvent() triggered cartUpdated.\nItem: " + event.detail.item);
});

document.getElementById("dispatchBtn").addEventListener("click", function() {
    const cartEvent = new CustomEvent("cartUpdated", {
        detail: {
            item: "Test item"
        }
    });

    document.getElementById("cart").dispatchEvent(cartEvent);
});

document.addEventListener("orderPlaced", function(event) {
    showTriggerOutput("Custom event received.\nOrder ID: " + event.detail.orderId +
        "\nCustomer: " + event.detail.customer);
});

document.getElementById("customEventBtn").addEventListener("click", function() {
    const orderEvent = new CustomEvent("orderPlaced", {
        detail: {
            orderId: 101,
            customer: "Canteen Customer"
        }
    });

    document.dispatchEvent(orderEvent);
});


// MODULE 5: POPUP BOXES
document.getElementById("alertBtn").addEventListener("click", function() {
    alert("Welcome to RGUKT Canteen!");
});

document.getElementById("confirmBtn").addEventListener("click", function() {
    let result = confirm("Do you want to place a sample order?");

    if (result) {
        alert("Your sample order is confirmed.");
    } else {
        alert("Your sample order was cancelled.");
    }
});

document.getElementById("promptBtn").addEventListener("click", function() {
    let customerName = prompt("Enter your name:");

    if (customerName !== null && customerName.trim() !== "") {
        document.getElementById("customerOutput").textContent = "Welcome, " + customerName + "!";
    } else {
        document.getElementById("customerOutput").textContent = "No name was entered.";
    }
});


// MODULE 6: FOOD MENU AND SHOPPING CART
const foodItems = [
    { name: "Veg Fried Rice", price: 80 },
    { name: "Chicken Biryani", price: 150 },
    { name: "Masala Dosa", price: 60 },
    { name: "Sandwich", price: 50 },
    { name: "Fresh Juice", price: 40 }
];

const calculateDiscount = (amount) => {
    return amount * 0.10;
};

function findFoodItem(itemName) {
    for (let i = 0; i < foodItems.length; i++) {
        if (foodItems[i].name === itemName) {
            return foodItems[i];
        }
    }
    return null;
}

function addToCart(itemName) {
    let selectedItem = findFoodItem(itemName);

    if (selectedItem === null) {
        return;
    }

    let foundItem = false;

    for (let i = 0; i < cart.length; i++) {
        if (cart[i].name === itemName) {
            cart[i].quantity = cart[i].quantity + 1;
            foundItem = true;
        }
    }

    if (foundItem === false) {
        cart.push({
            name: selectedItem.name,
            price: selectedItem.price,
            quantity: 1
        });
    }

    displayCart();

    const updateEvent = new Event("cartUpdated");
    document.getElementById("cart").dispatchEvent(updateEvent);
}

function changeQuantity(itemName, amount) {
    for (let i = 0; i < cart.length; i++) {
        if (cart[i].name === itemName) {
            cart[i].quantity = cart[i].quantity + amount;

            if (cart[i].quantity <= 0) {
                cart.splice(i, 1);
            }
            break;
        }
    }

    displayCart();
}

function removeItem(itemName) {
    for (let i = 0; i < cart.length; i++) {
        if (cart[i].name === itemName) {
            cart.splice(i, 1);
            break;
        }
    }

    displayCart();
}

function displayCart() {
    const cartItems = document.getElementById("cartItems");
    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty.</p>";
    }

    let subtotal = 0;

    for (let i = 0; i < cart.length; i++) {
        let itemTotal = cart[i].price * cart[i].quantity;
        subtotal = subtotal + itemTotal;

        let row = document.createElement("div");
        row.className = "cart-row";

        let itemName = document.createElement("span");
        itemName.textContent = cart[i].name;

        let itemPrice = document.createElement("span");
        itemPrice.textContent = "₹" + cart[i].price;

        let itemQuantity = document.createElement("span");
        itemQuantity.textContent = "Qty: " + cart[i].quantity;

        let itemSubtotal = document.createElement("span");
        itemSubtotal.textContent = "₹" + itemTotal;

        let actions = document.createElement("span");

        let increaseButton = document.createElement("button");
        increaseButton.textContent = "+";
        increaseButton.addEventListener("click", function() {
            changeQuantity(cart[i].name, 1);
        });

        let decreaseButton = document.createElement("button");
        decreaseButton.textContent = "-";
        decreaseButton.addEventListener("click", function() {
            changeQuantity(cart[i].name, -1);
        });

        let removeButton = document.createElement("button");
        removeButton.textContent = "Remove";
        removeButton.addEventListener("click", function() {
            removeItem(cart[i].name);
        });

        actions.appendChild(increaseButton);
        actions.appendChild(decreaseButton);
        actions.appendChild(removeButton);

        row.appendChild(itemName);
        row.appendChild(itemPrice);
        row.appendChild(itemQuantity);
        row.appendChild(itemSubtotal);
        row.appendChild(actions);

        cartItems.appendChild(row);
    }

    let discount = calculateDiscount(subtotal);
    let gst = subtotal * (gstRate / 100);
    let finalTotal = subtotal - discount + gst;

    document.getElementById("subtotal").textContent = subtotal.toFixed(2);
    document.getElementById("discount").textContent = discount.toFixed(2);
    document.getElementById("gst").textContent = gst.toFixed(2);
    document.getElementById("finalTotal").textContent = finalTotal.toFixed(2);
}

// Add-to-cart buttons use click events.
const addButtons = document.getElementsByClassName("add-food");

for (let i = 0; i < addButtons.length; i++) {
    addButtons[i].addEventListener("click", function() {
        addToCart(addButtons[i].getAttribute("data-name"));
    });
}

// Search uses the input event.
document.getElementById("foodSearch").addEventListener("input", function() {
    let searchText = document.getElementById("foodSearch").value.toLowerCase();
    const foodCards = document.getElementsByClassName("food-card");

    for (let i = 0; i < foodCards.length; i++) {
        let foodName = foodCards[i].getAttribute("data-name").toLowerCase();

        if (foodName.includes(searchText)) {
            foodCards[i].style.display = "block";
        } else {
            foodCards[i].style.display = "none";
        }
    }
});

// Place order: prompt, confirm and alert popup boxes.
document.getElementById("placeOrderBtn").addEventListener("click", function() {
    if (cart.length === 0) {
        alert("Your cart is empty. Please add food items.");
        return;
    }

    let customerName = prompt("Enter your name:");

    if (customerName === null || customerName.trim() === "") {
        alert("Please enter your name to continue.");
        return;
    }

    let finalTotal = document.getElementById("finalTotal").textContent;
    let result = confirm("Hello " + customerName +
        ", your total bill is ₹" + finalTotal + ". Place this order?");

    if (result) {
        let orderEvent = new CustomEvent("orderPlaced", {
            detail: {
                orderId: Math.floor(Math.random() * 9000) + 1000,
                customer: customerName
            }
        });

        document.dispatchEvent(orderEvent);
        alert("Order placed successfully! Thank you, " + customerName + ".");
        document.getElementById("orderOutput").textContent =
            "Order placed successfully for " + customerName + ". Total: ₹" + finalTotal;

        cart = [];
        displayCart();
    } else {
        document.getElementById("orderOutput").textContent = "Order cancelled.";
    }
});


// IIFE: INITIALIZE THE APPLICATION
(function() {
    console.log(canteenName + " application initialized.");
    displayCart();
})();
