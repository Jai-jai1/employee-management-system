import { loadPage } from "./router.js";
import { addSidebarEvent, applySidebarPermissions } from "./components/sidebar.js";



async function initializeApp(){

    const currentUser = JSON.parse(localStorage.getItem("currentUser"));

    if (!currentUser) {
        window.location.href = "./login.html";
        return;
    }

    if (currentUser.employmentStatus !== "approved") {
        window.location.href = "./pending-approval.html";
        return;
    }


    await loadSidebar();
    addSidebarEvent(currentUser.role);
    applySidebarPermissions(currentUser.role)

    await loadPage('dashboard',currentUser.role);

}

async function loadSidebar() {
    try {
        const response = await fetch("./pages/sidebar.html");

        if (!response.ok) {
            throw new Error(`Failed to load sidebar: ${response.status}`);
        }

        const html = await response.text();

        document.querySelector("#app-sidebar").innerHTML = html;
        

    } catch (error) {
        console.error("Error loading sidebar:", error);
    }
}

initializeApp();
document.documentElement.dataset.theme = "dark";