import { employees } from "../../data/employees.js";

const signUpButton = document.querySelector(".sign-up-button");
const loginButton = document.querySelector('.log-in-button')
const inputEmail = document.querySelector('.input-email')
const inputPassword = document.querySelector('.input-password')
const loginError = document.querySelector("#login-error");

signUpButton.addEventListener("click", () => {
    window.location.href = "./register.html";
});

document.querySelector('.user-input').addEventListener('input',(event)=>{
    if(event.target === inputEmail){
        inputEmail.ariaInvalid = false;
    }
    if(event.target === inputPassword){
        inputPassword.ariaInvalid = false;
    }
    loginError.hidden = true;

})

loginButton.addEventListener('click',()=>{

    const account = employees.find((user)=>{
        return user.email === inputEmail.value && user.password === inputPassword.value;
    })

    if (!account){
        inputEmail.ariaInvalid = true;
        inputPassword.ariaInvalid = true;
        loginError.hidden = false;
        return;
    }

    if (account.employmentStatus !== 'approved'){
        window.location.href = "./pending-approval.html";
        return
    }

    localStorage.setItem('currentUser', JSON.stringify(account));
    window.location.href = "./index.html";
    
})