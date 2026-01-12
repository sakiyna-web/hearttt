
var bodyElement = document.querySelector("body")


bodyElement.addEventListener("mousemove", (event) => {
    //write your logic here
    var xPos =`${event.clientX}px`
    var yPos = `${event.clientY}px`;
var spanElement = document.createElement("span")

spanElement.style.left = xPos;
spanElement.style.top = yPos;
var size = `${Math.random() * 100}px`;
spanElement.style.width = size;
spanElement.style.height = size;
bodyElement.appendChild(spanElement);

setTimeout(() => spanElement.remove(),6000);
    
});