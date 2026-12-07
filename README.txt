ZETA Integrated Solutions — HTML website

Run locally
-----------
Open this folder in a terminal and run:
    python server.py
Then visit http://localhost:8000.
The seven HTML pages can also be opened directly, but the forms require the Python server.

Files and maintenance
---------------------
index.html, company.html, services.html, products.html, projects.html,
join-us.html, contact.html: page markup.
style.css, motion.css, visuals.css, polish.css, sharp.css: shared styling.
footer.css: contact strip and footer.
portfolio.css: project cards and details dialog.
project-data.js: project descriptions, scope, client names and image paths.
portfolio-lightbox.js: project details dialog behavior.
site.js: desktop scaling, form file-size check and back-to-top control.
tabs.js: desktop page tabs and layout.
polish.js: mobile navigation, tabs and transitions.
sphere.js: product client word cloud.
entity.css / entity.js: company contact card and copy-phone behavior.
home-hero.css: homepage hero styling.
*-page-*.css / *-page.js: page-specific styles and behavior.
assets/: images, logos and other local visual assets.
server.py: local development server and form submission handling.

To update a project description, edit its entry in project-data.js.
The data-project attribute in projects.html connects the card to that entry.
The desktop and mobile cards are currently separate markup; update both when
changing a project title, client name or preview. Keep the same project key.

Layout notes
------------
The desktop layout retains the original PDF artwork and scaled coordinates.
A separate responsive HTML layout is used on tablets and phones. The stylesheet
order in each page is intentional: later rules override the original design.
This cleanup retains that architecture rather than replacing the design.

Forms and deployment
--------------------
The local Python backend stores submissions in a sibling zeta-submissions folder.
It does not send email. This is not a production deployment. Before publishing,
review HTTPS, validation, access controls, spam protection, data retention and
submission delivery. Review project descriptions and client screenshots with
staff before public release. The Maintenance count is retained from the source
(19 projects, 14 displayed cards) pending confirmation.
