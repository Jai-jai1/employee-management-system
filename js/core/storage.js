import { employees } from "../../data/employees.js";

export function saveEmployeesData(){
    localStorage.setItem('employee-data', JSON.stringify(employees));
}