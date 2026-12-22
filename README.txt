PeopleOS HR modules frontend package

Included page fragments: attendance.html, leave.html, payroll.html, tasks.html, performance.html, announcements.html, documents.html, reports.html, activity.html, settings.html.

Stylesheets are under styles/styles-page/. Each page fragment links module-base.css plus its own page stylesheet. Keep both files when copying a page.

All pages are HTML fragments for the existing fetch-based router. They intentionally contain no document-level html/head/body tags and no JavaScript implementation. IDs are provided as integration hooks for your own JavaScript.

Payroll page is a UI prototype only; real payroll calculations, access controls, and employee compensation data must be handled securely by the backend.
