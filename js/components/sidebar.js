import { loadPage } from "../router.js";

export function addSidebarEvent(){

    const sideBarSection = document.querySelector('#app-sidebar');

    sideBarSection.addEventListener('click',(event)=>{

        const link = event.target.closest('.sidebar-link');

        if(!link) return;

        const page = link.dataset.page;

        const findActiveButton = sideBarSection.querySelector('.active');

        if (findActiveButton){
            findActiveButton.classList.remove('active');
        }

        link.classList.add('active')

        loadPage(page)
    })
}

//superadmin, admin, employee

export function applySidebarPermissions(userRole) {

    const link = document.querySelectorAll('.sidebar-link')

    link.forEach((button)=>{

        const roles = button.dataset.roles

        if (!roles) return;

        const availableRoles = roles.split(" ")
        console.log(availableRoles)
        if (!availableRoles.includes(userRole)){
            button.hidden = true;
        }
    })

}

