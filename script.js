/*const div(document.getElementById("content").innerHTML="Content rendered dynamically");
const div(document.getElementById("pg").innerHTML="Death is the last drop of Freedom, but sadly not everyone can get to drink that drop with content.");*/

/*var div=document.getElementById("content");
console.log(div);
div.innerText="Content rendered dynamically";
console.log(div)

var div=document.getElementById("pg");
console.log(div);
div.innerHTML="Death is the last drop of Freedom, but sadly not everyone can get to drink that drop with content.";
console.log(div)

var input=document.getElementById("input").addEventListener("input", function() {
    document.getElementById("output").innerText="Your name is"+ this.value;
});

document.getElementById("sb").addEventListener("click", function() {
    
});

const input=document.getElementById("userinput");
const para=document.getElementById("ouput");
const btn=document.getElementById("btn");

input.addEventListener("input", function () {
    para.innerText = "Your name is:" + input.value;
});*/

/*btn.addEventListener("click", function () {
    console.log(input.value);
});

btn.addEventListener("click", function () {
    const data=fetch("http://localhost:3000").then(console.log(data));
});

btn.addEventListener("click", async function () {
    const data=await fetch("http://localhost:3000");
    console.log(data);
});*/

const input = document.getElementById("userinput");
const para = document.getElementById("output");
const btn = document.getElementById("btn");
const submit=document.getElementById("submitbtn");
const login=document.getElementById("sbtn");

input.addEventListener("input", function () {
  para.innerText = "Your name is: " + input.value;
});

btn.addEventListener("click", async function () {
  const data = await fetch("http://localhost:3000");
  console.log(data);
});

submit.addEventListener("click",function () {
    console.log(usernameInput.value);
    console.log(emailInput.value);
});

login.addEventListener("click", function () {
    console.log(usernameInput.value);
    console.log(emailInput.value);  
});