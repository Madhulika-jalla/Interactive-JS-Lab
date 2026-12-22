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