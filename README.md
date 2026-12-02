# Ecomoda E-Commerce Dashboard

Admin dashboard and management panel for an e-commerce store. Currently under development.  

## What it does
- **Dashboard:** Overview of store activity and basic metrics.
- **Products & Orders:** Manage store inventory (`products.html`) and track customer orders (`ordermanagement.html`).
- **Sales & Reports:** View sales history and generate simple reports (`sales.html`, `reports.html`).
- **Settings & Localization:** Language switching (`language.js`), theme preferences, and account settings (`settings.html`).

## Built with
- HTML, CSS, JavaScript
- Node.js / Express
- SQL

## Folder structure
- `/frontend` – HTML pages, stylesheets, client-side scripts, and image assets
- `/backend` – Express server and database configuration
- `/database` – SQL schema and session queries

## Getting Started 
- `1 Clone The repository`  git clone [https://github.com/Kalligiannakis/Ecomoda-E-commerce-project.git](https://github.com/Kalligiannakis/Ecomoda-E-commerce-project.git)
cd Ecomoda-E-commerce-project
- `2 Setup the database` Import `database/schema.sql` into your SQL database server to create the required tables
- `3 Configure & Run the Backend ` cd backend
npm install 
cp .env.example .env
- `Open` and `fill` in your `database credentials `  and `server port` , then `start` the server : node server.js
- `4 Launch the Frontend` Open `frontend/dashboard.html` In your browser (or server the `frontend/` directory via Live Server/local HTTP server).

## ScreenShots 
![image alt](https://github.com/Kalligiannakis/Ecomoda-E-commerce-project/blob/main/Ecomoda%20Dashboard.png?raw=true)

## Author
Kalligiannakis
GitHub: @Kalligiannakis