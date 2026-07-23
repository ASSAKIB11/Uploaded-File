// Select Elements
const nameInput = document.getElementById("name");
const showBtn = document.getElementById("showBtn");
const colorBtn = document.getElementById("colorBtn");
const clearBtn = document.getElementById("clearBtn");

const status = document.getElementById("status");
const message = document.getElementById("message");

// Show Welcome Button
showBtn.addEventListener("click", function () {

    let name = nameInput.value.trim();

    if (name === "") {
        message.innerHTML = "Please enter your name.";
    } else {
        message.innerHTML = "Welcome, " + name + "!";
    }

});

// Typing Event
nameInput.addEventListener("keyup", function () {

    if (nameInput.value === "") {
        status.innerHTML = "Waiting for input...";
    } else {
        status.innerHTML = "Typing...";
    }

});

// Change Background Button
colorBtn.addEventListener("click", function () {

    let r = Math.floor(Math.random() * 256);
    let g = Math.floor(Math.random() * 256);
    let b = Math.floor(Math.random() * 256);

    document.body.style.backgroundColor = "rgb(" + r + "," + g + "," + b + ")";

});

// Clear Button
clearBtn.addEventListener("click", function () {

    nameInput.value = "";
    message.innerHTML = "";
    status.innerHTML = "Waiting for input...";

});