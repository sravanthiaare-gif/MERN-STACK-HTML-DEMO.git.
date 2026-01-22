const nameInput=document.getElementById("username");
const emailInput=document.getElementById("email");
const loginbtn=document.getElementById("login");

nameInput.addEventListener("input", function () {});
emailInput.addEventListener("input", function () {});

loginbtn.addEventListener("click", function () {
    console.log(nameInput.value);
    console.log(emailInput.value);
});