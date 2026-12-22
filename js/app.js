import { loadPage } from "./router.js";
import { addSidebarEvent, applySidebarPermissions } from "./components/sidebar.js";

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

await loadSidebar();
addSidebarEvent();
applySidebarPermissions('superadmin')
// loadPage('dashboard');