import dayjs from "https://esm.sh/dayjs@1.11.13";

export {dayjs}


function generateId(){
    let id = '';
    id += currentDay.format('YYYYDDMM');
    const randomNumber = `-${Math.floor(Math.random() * 200) + 1}`;
    return id+randomNumber;
}

export function properCasing(text){
    return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
}