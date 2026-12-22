import { properCasing } from "../core/utils.js";
import { employees,addUser,findDuplicate } from "../../data/employees.js";



const formElement = document.querySelector('.registration-input');
const formErrors = document.querySelector('.form-errors');
const inputElements = document.querySelectorAll('input');
const registrationSuccessDialog = document.querySelector('.modal-overlay')

function isEmptyInput(){
    let isInvalid = false;
    for (const element of inputElements){
        if (element.value.trim().length==0){
            isInvalid = true;
            element.parentElement.querySelector('.input-error').textContent = 'Empty input';
            element.setAttribute('aria-invalid', 'true')
        }
    };
    return isInvalid;
}

function isDataValid(){
    let htmlerrors = '';
    let htmlElementsErrors = [];
    for (const element of inputElements){
        if (element.id === 'first-name'){
            let checkError = false;

            if (findDuplicate(employees, element.value.trim(), 'firstName')){
                htmlerrors += `<p>• First name already exists</p>`;
                checkError = true;
            }else{

                if(element.value.trim().length < 2){
                    htmlerrors += `<p>• First name should have at least 2 characters</p>`
                    checkError = true;
                }

                for(const text of element.value.trim()){
                    if (!isNaN(Number(text))){
                        htmlerrors += `<p>• First name should not have a number</p>`;
                        checkError = true;
                        break;
                    }
                }

            }

            if (checkError){
                htmlElementsErrors.push(element)
            }
        }

        if (element.id === 'last-name'){
            let checkError = false;

            if (findDuplicate(employees, element.value.trim(), 'lastName')){
                htmlerrors += `<p>• Last name already exists</p>`;
                checkError = true;
            }else{

                if(element.value.trim().length < 2){
                htmlerrors += `<p>• Last name should have at least 2 characters</p>`;
                checkError = true;
                }

                for(const text of element.value.trim()){
                    
                    if (!isNaN(Number(text))){
                        htmlerrors += `<p>• Last name should not have a number</p>`;
                        checkError = true;
                        break;
                    }
                }

                
            }

            if (checkError){
                htmlElementsErrors.push(element)
            }

        }

        if (element.id === 'employee-email'){
            let checkError = false;

            if (findDuplicate(employees, element.value.trim(), 'email')){
                htmlerrors += `<p>• Email already exists</p>`;
                checkError = true;
            }else{
                if(element.value.trim().includes(' ')){
                    htmlerrors += `<p>• Email should not have spaces</p>`;
                    checkError = true;
                }

                if(!element.value.trim().includes('@') || !element.value.trim().includes('.')){
                    htmlerrors += `<p>• Use an email format (@) or (.)</p>`;
                    checkError = true;
                }
            }

            

            if (checkError){
                htmlElementsErrors.push(element)
            }


        }

        if (element.id === 'employee-password'){
            let checkError = false;
            if(element.value.trim().includes(' ')){
                htmlerrors += `<p>• Password should not have spaces</p>`;
                checkError = true;
            }

            const confirmPasswordElement = document.querySelector('#confirm-password');

            if(element.value.trim() !== confirmPasswordElement.value.trim()){
                htmlerrors += `<p>• Confirm password should match your original password</p>`;
                checkError = true;
            }

            if (checkError){
                htmlElementsErrors.push(element)
            }

        }

    };

    if (htmlerrors){
        return [false, htmlerrors, htmlElementsErrors]
    }
    return [true, '', htmlElementsErrors];

}

function renderErrorElements(isValid, errorHTML, elements){
    if (!isValid) {
        for(const element of elements){
            element.setAttribute('aria-invalid','true')
        }
        formErrors.innerHTML = errorHTML
        formErrors.hidden = false;
        return false
    };
    return true
}



formElement.addEventListener('submit',(event)=>{
    event.preventDefault();
    if (isEmptyInput()) return;

    const [isValid, errorHTML, elements] = isDataValid();

    if(!renderErrorElements(isValid, errorHTML, elements)) return;

    for(const element of inputElements){
        if (element.getAttribute('aria-invalid')){
            element.removeAttribute('aria-invalid')
        }
    }

    formErrors.hidden = true;
    formErrors.innerHTML = errorHTML;

    const formData = new FormData(formElement);
    const pendingUser = {
        firstName: properCasing(formData.get('firstName')),
        lastName: properCasing(formData.get('lastName')),
        email: formData.get("email").toLowerCase(),
        password: formData.get("password"),
        employmentStatus: 'pending',
        role: 'employee',
        assignmentStatus: 'unassigned',
    }


    addUser(pendingUser);

    registrationSuccessDialog.hidden = false;

})

registrationSuccessDialog.addEventListener('click',(event)=>{
    if(event.target.matches('.success-modal-button')){
        registrationSuccessDialog.hidden = true;
        window.location.href = "./login.html";
    }
})


document.addEventListener('input',(event)=>{
    const element = event.target.parentElement.querySelector('.input-error')
    
    if(element && event.target.getAttribute('aria-invalid')){
        element.textContent = '';
        event.target.removeAttribute('aria-invalid');
    }

})