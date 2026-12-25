



let colorButtons = document.querySelectorAll(".color-options button");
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


        // cartItemBox.innerText += `
        // <p>${phoneName} - ${phonePrice}</p>`;

        let phoneCard = button.parentElement;


        let phoneName = phoneCard.querySelector("h1").innerText;
        let phonePrice = phoneCard.querySelector("h2").innerText;


        console.log(phoneName);
        console.log(phonePrice);
        cartCount++;
        cartCountBox.innerText = cartCount;
        if (cartCount === 1) {
            cartItemBox.innerHTML = "";
        }
        cartItemBox.innerHTML += `
<p>${phoneName} -${phonePrice}</p>
`;
        cartItemBox.innerHTML += ` 
        <p>${phoneName} - ${phonePrice}
</p>`;
        console.log(phoneName);
        console.log(phonePrice);

    });

});

