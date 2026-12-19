import { employees } from "../../data/employees.js";

const signUpButton = document.querySelector(".sign-up-button");
const loginButton = document.querySelector('.log-in-button')
const inputEmail = document.querySelector('.input-email')
const inputPassword = document.querySelector('.input-password')

signUpButton.addEventListener("click", () => {
    window.location.href = "./register.html";
});

loginButton.addEventListener('click',()=>{

    // const account = pendingUsers.


})