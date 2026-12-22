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
    console.clear();

    function calculateTotal(price, quantity) {
        console.log(price * quantity);
    }
    console.log("Total price:");
    calculateTotal(100, 2);
});


const fnbtn2=document.getElementById("fn2")

fnbtn2.addEventListener("click", function () {
    console.clear();

    const calculateGST = function(amount) {
        return amount * 0.05;
    };
    console.log("gstRate:",calculateGST(500));
});

const fnbtn3=document.getElementById("fn3")

fnbtn3.addEventListener("click", function () {
    console.clear();

    const calculateDiscount = (amount) => amount * 0.10;
    console.log(calculateDiscount(500));
});

const fnbtn4=document.getElementById("fn4")

fnbtn4.addEventListener("click", function () {
    console.clear();

    document.getElementById("orderBtn").addEventListener("click", function() {
        console.log("Order button clicked");
    });
});


const fnbtn5=document.getElementById("fn5")

fnbtn5.addEventListener("click", function () {
    console.clear();

    (function() {
        console.log("Canteen Application Initialized");
    })();
});
