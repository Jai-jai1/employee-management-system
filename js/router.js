const pageStyles = {
    // Dashboards
    "dashboards/dashboard-superadmin":
        "./styles/styles-page/dashboard-superadmin.css",

    "dashboards/dashboard-admin":
        "./styles/styles-page/dashboard-admin.css",

    "dashboards/dashboard-employee":
        "./styles/styles-page/dashboard-employee.css",

    // HR Modules
    "employees":
        "./styles/styles-page/employees.css",

    "departments":
        "./styles/styles-page/departments.css",

    "attendance":
        "./styles/styles-page/attendance.css",

    "leave":
        "./styles/styles-page/leave.css",

    "payroll":
        "./styles/styles-page/payroll.css",

    "tasks":
        "./styles/styles-page/tasks.css",

    "performance":
        "./styles/styles-page/performance.css",

    "announcements":
        "./styles/styles-page/announcements.css",

    "documents":
        "./styles/styles-page/documents.css",

    "reports":
        "./styles/styles-page/reports.css",

    "activity":
        "./styles/styles-page/activity.css",

    "settings":
        "./styles/styles-page/settings.css"
};

export async function loadPage(page, userRole) {
    try {

        if (page === "dashboard") {
            page = `dashboards/dashboard-${userRole}`;
        }

        const response = await fetch(`./pages/${page}.html`);

        if (!response.ok) {
            throw new Error(`Failed to load ${page}`);
        }

        const html = await response.text();

        // Load page-specific CSS
        const stylesheet = pageStyles[page];

        if (stylesheet) {

            const link = document.createElement("link");

            link.rel = "stylesheet";
            link.href = stylesheet;

            link.onload = () => {
                console.log("Stylesheet loaded:", stylesheet);
            };

            document.head.appendChild(link);

            await new Promise((resolve, reject) => {
                link.onload = resolve;
                link.onerror = reject;
            });

            // Remove previous page stylesheet
            const previousStylesheet =
                document.querySelector("#page-stylesheet");

            if (previousStylesheet) {
                previousStylesheet.remove();
            }

            link.id = "page-stylesheet";
        }

        document.querySelector("#main-content").innerHTML = html;

    } catch (error) {
        console.error("Page loading error:", error);
    }
}


// export async function loadPage(page, role) {
//     try {
//         if (page === "dashboard") {
//             page = `dashboards/dashboard-${role}`;
//         }
//         const response = await fetch(`./pages/${page}.html`);

//         if (!response.ok) {
//             throw new Error(`Failed to load ${page}`);
//         }

//         const html = await response.text();

//         document.querySelector("#main-content").innerHTML = html;

//     } catch (error) {
//         console.error("Page loading error:", error);
//     }
// }