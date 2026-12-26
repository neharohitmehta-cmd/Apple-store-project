



let colorButtons = document.querySelectorAll(".color-options button")
   colorButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        let currentGroup = button.parentElement;
        let allButtons = currentGroup.querySelectorAll("button");

        allButtons.forEach(function (item) {
            item.classList.remove("selected");

        });

        button.classList.add("selected");
        console.log(button.dataset.color);

    });
});

let cartButtons = document.querySelectorAll(".phone-card > button");

let cartItemBox = document.querySelector("#cartItems");
let cartCount = 0;
let cartCountBox = document.querySelector("#cartCount")

console.log("cart Buttons:", cartButtons.length);
console.log(cartItemBox);

cartButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        console.log("Button Clicked!");



        let phoneCard = button.parentElement;


        let phoneName = phoneCard.querySelector("h1").innerText;
        let phonePrice = phoneCard.querySelector("h2").innerText;
let selectedColor =phoneCard.querySelector(".selected").dataset.color;
        cartCount++;
        cartCountBox.innerText = cartCount;

        if (cartCount === 1) {
            cartItemBox.innerHTML = "";
        }
        cartItemBox.innerHTML += `
        <div class="cart-item">
<p>${phoneName} -${phonePrice} -${selectedColor}</p>
<button class="remove-btn">Remove</button>
</div>
`;



    });

    cartItemBox.addEventListener("click", function (event) {
        if (event.target.classList.contains("remove-btn")) {
            event.target.parentElement.remove();
            cartCount--;
            cartCountBox.innerText = cartCount;

        }
        if(cartCount === 0){
            cartItemBox.innerHTML ="<p>Your cart is empty.</p>";
        }

});
});
