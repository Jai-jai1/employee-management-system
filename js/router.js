


export async function loadPage(page, role) {
    try {
        if (page === "dashboard") {
            page = `dashboards/dashboard-${role}`;
        }
        const response = await fetch(`./pages/${page}.html`);

        if (!response.ok) {
            throw new Error(`Failed to load ${page}`);
        }

        const html = await response.text();

        document.querySelector("#main-content").innerHTML = html;

    } catch (error) {
        console.error("Page loading error:", error);
    }
}