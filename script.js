
// =====================================
// VARIABLES AND SCOPE
// =====================================

// Global variable
let websiteName = "CampusBite";

function showVariables() {

    var food = "Biryani";
    let price = 150;
    const tax = 5;

    document.getElementById("variableOutput").innerText =
        "var: " + food +
        " | let: " + price +
        " | const: " + tax;
}

function showGlobalScope() {

    document.getElementById("globalOutput").innerText =
        "Global variable value: " + websiteName;
}

function showLocalScope() {

    function localExample() {
        let message = "This is a local variable.";
        return message;
    }

    document.getElementById("localOutput").innerText =
        localExample();
}

function showBlockScope() {

    let result = "";

    if (true) {
        let item = "Biryani";
        const cost = 150;

        result = "let: " + item + " | const: " + cost;
    }

    document.getElementById("blockOutput").innerText = result;
}


// =====================================
// FUNCTIONS
// =====================================

// Function Declaration
function normalFunction() {

    document.getElementById("functionOutput").innerText =
        "Welcome to CampusBite!";
}

// Function with Parameters
function greetUser(name) {

    document.getElementById("parameterOutput").innerText =
        "Hello " + name + "! Enjoy your food.";
}

// Function Expression
let expressionFunction = function() {
    return "This is a function expression.";
};

function runExpression() {

    document.getElementById("expressionOutput").innerText =
        expressionFunction();
}

// Arrow Function
let arrowFunction = () => {
    return "This is an arrow function.";
};

function runArrowFunction() {

    document.getElementById("arrowOutput").innerText =
        arrowFunction();
}

// Anonymous Function
function runAnonymousFunction() {

    let anonymous = function() {
        return "This is an anonymous function.";
    };

    document.getElementById("anonymousOutput").innerText =
        anonymous();
}

// IIFE Function
function runIIFE() {

    let message = (function() {
        return "IIFE executed successfully!";
    })();

    document.getElementById("iifeOutput").innerText = message;
}

// Function with Return Value
function addNumbers(a, b) {
    return a + b;
}

function runReturnFunction() {

    let answer = addNumbers(20, 30);

    document.getElementById("returnOutput").innerText =
        "Result: " + answer;
}

// Function without Parameters
function functionWithoutParameters() {

    document.getElementById("noParameterOutput").innerText =
        "This function does not need any parameters.";
}


// =====================================
// JAVASCRIPT EVENTS
// =====================================

// Click Event
document.getElementById("clickButton").addEventListener("click", function() {

    document.getElementById("clickOutput").innerText =
        "You clicked the button!";
});

// Double Click Event
document.getElementById("doubleClickButton").addEventListener("dblclick", function() {

    document.getElementById("doubleClickOutput").innerText =
        "You double-clicked the button!";
});

// Mouse Over Event
document.getElementById("mouseOverBox").addEventListener("mouseover", function() {

    document.getElementById("mouseOverOutput").innerText =
        "Mouse is over the box!";

});

// Mouse Out Event
document.getElementById("mouseOutBox").addEventListener("mouseout", function() {

    document.getElementById("mouseOutOutput").innerText =
        "Mouse moved out of the box!";

});

// Mouse Down Event
document.getElementById("mouseDownButton").addEventListener("mousedown", function() {

    document.getElementById("mouseButtonOutput").innerText =
        "Mouse button pressed down.";

});

// Mouse Up Event
document.getElementById("mouseDownButton").addEventListener("mouseup", function() {

    document.getElementById("mouseButtonOutput").innerText =
        "Mouse button released.";

});

// Mouse Move Event
document.getElementById("mouseMoveBox").addEventListener("mousemove", function(event) {

    document.getElementById("mouseMoveOutput").innerText =
        "X: " + event.offsetX + " | Y: " + event.offsetY;

});

// Keyboard Events
let keyboardInput = document.getElementById("keyboardInput");

keyboardInput.addEventListener("keydown", function(event) {

    document.getElementById("keyboardOutput").innerText =
        "Key pressed: " + event.key;

});

keyboardInput.addEventListener("keyup", function(event) {

    document.getElementById("keyboardOutput").innerText =
        "Key released: " + event.key;

});

// Input Event
document.getElementById("inputEvent").addEventListener("input", function() {

    document.getElementById("inputOutput").innerText =
        "You entered: " + this.value;

});

// Change Event
document.getElementById("foodChoice").addEventListener("change", function() {

    document.getElementById("changeOutput").innerText =
        "You selected: " + this.value;

});

// Focus Event
document.getElementById("focusInput").addEventListener("focus", function() {

    document.getElementById("focusOutput").innerText =
        "Input box is focused.";

});

// Blur Event
document.getElementById("focusInput").addEventListener("blur", function() {

    document.getElementById("focusOutput").innerText =
        "Input box lost focus.";

});

// Form Submit Event
document.getElementById("sampleForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("formName").value;

    document.getElementById("formOutput").innerText =
        "Hello " + name + "! Form submitted successfully.";

});


// =====================================
// EVENT TRIGGERS
// =====================================

// Inline Event
function inlineEvent() {

    document.getElementById("inlineOutput").innerText =
        "Inline event executed!";
}

// DOM Event Property
document.getElementById("domButton").onclick = function() {

    document.getElementById("domOutput").innerText =
        "DOM event property executed!";
};

// Add Event Listener
document.getElementById("listenerButton").addEventListener("click", function() {

    document.getElementById("listenerOutput").innerText =
        "Event listener is working!";

});

// Remove and Add Event Listener
let removeButton = document.getElementById("removeListenerButton");
let addButton = document.getElementById("addListenerButton");

function listenerMessage() {

    document.getElementById("removeOutput").innerText =
        "The event listener is active again!";

}

removeButton.addEventListener("click", function() {

    addButton.removeAttribute("disabled");

    document.getElementById("removeOutput").innerText =
        "Event listener removed. Click Add Listener Again to restore it.";

    removeButton.disabled = true;

    document.getElementById("addListenerButton").disabled = false;

    document.getElementById("removeListenerButton").removeEventListener("click", listenerMessage);

});

addButton.addEventListener("click", function() {

    removeButton.disabled = false;

    removeButton.addEventListener("click", listenerMessage);

    document.getElementById("removeOutput").innerText =
        "Event listener added again.";

    addButton.disabled = true;

});

// Programmatic Click
document.getElementById("actualClickButton").addEventListener("click", function() {

    document.getElementById("programOutput").innerText =
        "The actual button was clicked!";

});

function triggerClick() {

    document.getElementById("actualClickButton").click();

}

// Custom Event
document.addEventListener("foodMessage", function() {

    document.getElementById("customOutput").innerText =
        "Custom event triggered successfully!";

});

function triggerCustomEvent() {

    let customEvent = new Event("foodMessage");

    document.dispatchEvent(customEvent);

}


// =====================================
// POP-UP BOXES
// =====================================

// Alert Box
function showAlert() {

    alert("Welcome to CampusBite! Enjoy your food.");

}

// Confirm Box
function showConfirm() {

    let answer = confirm("Do you want to continue?");

    if (answer) {

        document.getElementById("confirmOutput").innerText =
            "You selected OK.";

    } else {

        document.getElementById("confirmOutput").innerText =
            "You selected Cancel.";

    }

}

// Prompt Box
function showPrompt() {

    let name = prompt("Please enter your name:");

    if (name === null) {

        document.getElementById("promptOutput").innerText =
            "You cancelled the prompt.";

    } else if (name.trim() === "") {

        document.getElementById("promptOutput").innerText =
            "Please enter a valid name.";

    } else {

        document.getElementById("promptOutput").innerText =
            "Welcome, " + name + "!";

    }

}


// =====================================
// FOOD MENU SEARCH
// =====================================

function searchFood() {

    let searchValue = document.getElementById("searchInput").value.toLowerCase();

    let foodCards = document.getElementsByClassName("food-card");

    let found = false;

    for (let i = 0; i < foodCards.length; i++) {

        let foodName = foodCards[i].getAttribute("data-name").toLowerCase();

        if (foodName.includes(searchValue)) {

            foodCards[i].style.display = "block";
            found = true;

        } else {

            foodCards[i].style.display = "none";

        }

    }

    if (found) {

        document.getElementById("noResults").innerText = "";

    } else {

        document.getElementById("noResults").innerText =
            "No food items found.";

    }

}

function resetSearch() {

    document.getElementById("searchInput").value = "";

    let foodCards = document.getElementsByClassName("food-card");

    for (let i = 0; i < foodCards.length; i++) {

        foodCards[i].style.display = "block";

    }

    document.getElementById("noResults").innerText = "";

}


// =====================================
// FOOD CART
// =====================================

let cart = [];

// Add Food to Cart
function addToCart(name, price) {

    let existingItem = cart.find(function(item) {

        return item.name === name;

    });

    if (existingItem) {

        existingItem.quantity++;

    } else {

        cart.push({

            name: name,
            price: price,
            quantity: 1

        });

    }

    updateCart();

    alert(name + " added to your cart!");

}


// Display Cart
function updateCart() {

    let cartItems = document.getElementById("cartItems");

    cartItems.innerHTML = "";

    let subtotal = 0;

    if (cart.length === 0) {

        cartItems.innerHTML =
            '<p class="empty-message">Your cart is empty.</p>';

    }

    for (let i = 0; i < cart.length; i++) {

        let item = cart[i];

        let itemTotal = item.price * item.quantity;

        subtotal = subtotal + itemTotal;

        let cartRow = document.createElement("div");

        cartRow.className = "cart-item";

        let itemDetails = document.createElement("div");

        let itemName = document.createElement("h4");

        itemName.innerText = item.name;

        let itemPrice = document.createElement("p");

        itemPrice.innerText =
            "₹" + item.price + " each | Total: ₹" + itemTotal;

        itemDetails.appendChild(itemName);

        itemDetails.appendChild(itemPrice);

        let quantityButtons = document.createElement("div");

        quantityButtons.className = "quantity-buttons";

        let minusButton = document.createElement("button");

        minusButton.innerText = "-";

        minusButton.onclick = function() {

            changeQuantity(i, -1);

        };

        let quantityText = document.createElement("span");

        quantityText.innerText = item.quantity;

        let plusButton = document.createElement("button");

        plusButton.innerText = "+";

        plusButton.onclick = function() {

            changeQuantity(i, 1);

        };

        let removeButton = document.createElement("button");

        removeButton.innerText = "Remove";

        removeButton.className = "remove-button";

        removeButton.onclick = function() {

            removeItem(i);

        };

        quantityButtons.appendChild(minusButton);

        quantityButtons.appendChild(quantityText);

        quantityButtons.appendChild(plusButton);

        quantityButtons.appendChild(removeButton);

        cartRow.appendChild(itemDetails);

        cartRow.appendChild(quantityButtons);

        cartItems.appendChild(cartRow);

    }

    // Bill Calculation

    let gst = subtotal * 0.05;

    let discount = subtotal * 0.10;

    let total = subtotal + gst - discount;

    document.getElementById("subtotal").innerText =
        "₹" + subtotal.toFixed(2);

    document.getElementById("gst").innerText =
        "₹" + gst.toFixed(2);

    document.getElementById("discount").innerText =
        "₹" + discount.toFixed(2);

    document.getElementById("total").innerText =
        "₹" + total.toFixed(2);

}


// Change Quantity
function changeQuantity(index, amount) {

    cart[index].quantity = cart[index].quantity + amount;

    if (cart[index].quantity <= 0) {

        cart.splice(index, 1);

    }

    updateCart();

}


// Remove Item
function removeItem(index) {

    let answer = confirm("Do you want to remove this item?");

    if (answer) {

        cart.splice(index, 1);

        updateCart();

    }

}


// Clear Cart
function clearCart() {

    if (cart.length === 0) {

        alert("Your cart is already empty.");

        return;

    }

    let answer = confirm("Are you sure you want to clear your cart?");

    if (answer) {

        cart = [];

        updateCart();

        alert("Your cart has been cleared.");

    }

}


// Place Order
function placeOrder() {

    if (cart.length === 0) {

        alert("Please add some food items to your cart.");

        return;

    }

    let customerName = prompt("Please enter your name:");

    if (customerName === null || customerName.trim() === "") {

        alert("Please enter a valid name.");

        return;

    }

    let subtotal = 0;

    for (let i = 0; i < cart.length; i++) {

        subtotal = subtotal + cart[i].price * cart[i].quantity;

    }

    let gst = subtotal * 0.05;

    let discount = subtotal * 0.10;

    let total = subtotal + gst - discount;

    let answer = confirm(
        "Hello " + customerName +
        "! Your total bill is ₹" + total.toFixed(2) +
        ". Do you want to confirm your order?"
    );

    if (answer) {

        alert(
            "Thank you, " + customerName +
            "! Your order has been placed successfully."
        );

        cart = [];

        updateCart();

    } else {

        alert("Your order was not placed.");

    }

}


// =====================================
// PAGE EVENTS
// =====================================

// Page Loaded Event
window.addEventListener("load", function() {

    console.log("CampusBite website loaded successfully.");

});

// Window Resize Event
window.addEventListener("resize", function() {

    console.log("Window size changed.");

});

// Scroll Event
window.addEventListener("scroll", function() {

    console.log("Page is scrolling.");

});

// =====================================
// VANILLA TILT.JS - 3D EFFECT FOR ALL BOXES
// =====================================

VanillaTilt.init(document.querySelectorAll(
    ".food-card, .demo-card, .event-box, .hero-content, .bill, .cart-item, .empty-message, .output"
), {
    max: 25,
    speed: 400,
    glare: true,
    "max-glare": 0.25,
    scale: 1.03,
    transition: true
});

// Initialize AOS animations
AOS.init({
    duration: 1000,
    offset: 120,
    easing: 'ease-in-out',
    once: false,
    mirror: true
});
// Typewriter Effect
const typewriter = new Typewriter('#typewriter', {
    loop: true,
    delay: 60,
    deleteSpeed: 30
});

typewriter
    .typeString('College Canteen')
    .pauseFor(2000)
    .deleteAll()
    
    .start();
// Typewriter effect for Welcome CampusBite
const welcomeTypewriter = new Typewriter('#welcome-typewriter', {
    loop: true,
    delay: 60,
    deleteSpeed: 30
});

welcomeTypewriter
    .typeString('Welcome to CampusBite!')
    .pauseFor(2000)
    .deleteAll()
    .typeString('Good food, happy moments!')
    .pauseFor(2000)
    .deleteAll()
    .typeString('Your favourite food is just a click away!')
    .pauseFor(2000)
    .deleteAll()
    .start();