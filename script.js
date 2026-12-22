// GLOBAL SCOPE
const canteenName = "RGUKT Canteen";

// Button reference
const scopeBtn = document.getElementById("scopeBtn");

// Function executes when button is clicked
scopeBtn.addEventListener("click", function () {

    console.clear();

    console.log("---VARIABLES----");

    // var demonstration
    var foodItem = "Biryani";
    foodItem = "Fried Rice";
    console.log("var:", foodItem);

    // let demonstration
    let quantity = 2;
    quantity = 5;
    console.log("let:", quantity);

    // const demonstration
    const gstRate = 5;
    console.log("const:", gstRate);


    console.log("---GLOBAL SCOPE ---");

    function displayCanteen() {
        console.log(canteenName);
    }

    displayCanteen();


    console.log("----FUNCTION SCOPE ----");

    function calculateBill() {
        let total = 500;
        console.log("Bill amount:", total);
    }

    calculateBill();


    console.log("---- BLOCK SCOPE ---");

    if (true) {
        let discount = 50;
        const gst = 5;

        console.log("Discount:", discount);
        console.log("GST:", gst);
    }


    console.log("---- LEXICAL SCOPE ----");

    function cart() {
        let total = 500;

        function displayTotal() {
            console.log("Cart total:", total);
        }

        displayTotal();
    }

    cart();

    console.log("---- DEMONSTRATION COMPLETE ----");
});


const fnbtn=document.getElementById("fn")

fnbtn.addEventListener("click", function () {
    

    function calculateTotal(price, quantity) {
        console.log(price * quantity);
    }
    console.log("Total price:");
    calculateTotal(100, 2);
});


const fnbtn2=document.getElementById("fn2")

fnbtn2.addEventListener("click", function () {
    

    const calculateGST = function(amount) {
        return amount * 0.05;
    };
    console.log("gstRate:",calculateGST(500));
});

const fnbtn3=document.getElementById("fn3")

fnbtn3.addEventListener("click", function () {
    

    const calculateDiscount = (amount) => amount * 0.10;
    console.log(calculateDiscount(500));
});

const fnbtn4=document.getElementById("fn4")

fnbtn4.addEventListener("click", function () {
    

    document.getElementById("orderBtn").addEventListener("click", function() {
        console.log("Order button clicked");
    });
});


const fnbtn5=document.getElementById("fn5")

fnbtn5.addEventListener("click", function () {
    

    (function() {
        console.log("Canteen Application Initialized");
    })();
});

const fnbtn6=document.getElementById("fn6")

fnbtn5.addEventListener("click", function () {
    

    function welcome() {
        console.log("Welcome!");
    }

    function bill(price, qty) {
        return price * qty;
    }
});

//mouse events
const Mouse_Event=document.getElementById("mouse_event")

Mouse_Event.addEventListener("click", function () {
    

    console.log("button is clicked");
});

Mouse_Event.addEventListener("dblclick", function () {
    

    console.log("button is double-clicked");
});
//area
const Area_btn=document.getElementById("area")

Area_btn.addEventListener("mouseover" , function(){
    

    console.log("the pointer entered area");

});

Area_btn.addEventListener("mouseout" , function(){
    

    console.log("the pointer leaved area");

});

Area_btn.addEventListener("mousedown" , function(){
    

    console.log("mouse button  is pressed");

});

Area_btn.addEventListener("mouseup" , function(){
    

    console.log("mouse button  is released");

});

//

const input_area=document.getElementById("box")

input_area.addEventListener("keydown",function(){
    console.log("keyboard is begin pressed")
});
input_area.addEventListener("keyup",function(){
    console.log("keyboard is released")
});

//form events

const form_events=document.getElementById("")