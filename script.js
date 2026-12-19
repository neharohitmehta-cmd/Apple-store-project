



let colorButtons =document.querySelectorAll(".color-options button");
colorButtons.forEach(function(button){
    
button.addEventListener("click",function(){
    let currentGroup =button.parentElement;
    let allButtons = currentGroup.querySelectorAll("button");

    allButtons.forEach(function(item){
        item.classList.remove("selected");
    });

button.classList.add("selected");
console.log (button.dataset.color);
});

});
