import { saveEmployeesData } from "../js/core/storage.js";

export const employees = JSON.parse(localStorage.getItem('employee-data')) || [
    {
        firstName: 'jairus',
        lastName: 'bernadez',
        email: 'admin@.',
        password: '123',
        employmentStatus: 'approved',
        role: 'superadmin',
        assignmentStatus: 'unassigned',}];



// const employee = {
//     id: "EMP-0001",

//     personalInfo: {
//         firstName: "John",
//         lastName: "Doe",
//         email: "john@example.com",
//         phone: "09123456789",
//         birthDate: "2000-05-15",
//         address: "Tarlac, Philippines",
//         avatar: null
//     },

//     employmentInfo: {
//         departmentId: "DEP-001",
//         jobTitle: "Software Developer",
//         hireDate: "2026-01-15",
//         employmentType: "Full-time",
//         status: "Active",
//         managerId: null
//     },

//     accountInfo: {
//         role: "Employee",
//         status: "Active"
//     }
// };


// {
//     personalInformation: null, //object 	Full name, birthday, contact number, address, profile picture
//     employmentInformation: null, //object	Employee ID, job title, department, employment status, hire date
//     accountInformation: null, //object	Work email, account role, account status
//     attendance: null, //object	Clock-in/out records, working hours, absences
//     leaveManagement: null, //object 
//     payroll: null,
//     tasks: null,
//     performance: null,
//     documents: null,
// }



export function getEmployee(id){

}

export function findDuplicate(list, text, property){

    text = text.toUpperCase();

    if (list.length === 0){
        return false
    }

    for (const userObject of list){
        if(userObject[property].toLowerCase() === text.toLowerCase()){
            return true
        }
    }

    return false
}

export function addUser(pendingUser){
    
    employees.push(pendingUser);
    saveEmployeesData();
    console.log(`added user: ${pendingUser.firstName}`)
}