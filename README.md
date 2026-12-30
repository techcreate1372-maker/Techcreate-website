# TechCreate - Full-stack website starter

A responsive TechCreate agency website built with React, Tailwind CSS, Java Spring Boot and MySQL.

## Requirements

- Node.js 20 or newer (with npm)
- Java 21 JDK
- Maven 3.9+
- MySQL 8+
- VS Code

## 1. Database setup

1. Start MySQL Server.
2. Open MySQL Workbench or MySQL command line.
3. Run `database/schema.sql`.
4. Note your MySQL username and password.

The backend also creates the database if it does not exist when the configured MySQL user has permission.

## 2. Start the backend

Open a terminal:

```bash
cd backend
```

Set your database credentials before starting. Windows PowerShell example:

```powershell
$env:DB_USERNAME="root"
$env:DB_PASSWORD="YOUR_MYSQL_PASSWORD"
$env:FRONTEND_URL="http://localhost:5173"
```

Run:

```bash
mvn spring-boot:run
```

Test in your browser:

- http://localhost:8080/api/health

Expected response:

```json
{"message":"TechCreate API is running.","id":null}
```

## 3. Start the frontend

Open a second terminal:

```bash
cd frontend
npm install
```

Copy `.env.example` to `.env` and update the values:

```env
VITE_API_BASE_URL=http://localhost:8080/api
VITE_BUSINESS_EMAIL=hello@yourcompany.com
VITE_WHATSAPP_NUMBER=919876543210
```

Run:

```bash
npm run dev
```

Open http://localhost:5173.

## 4. Test the contact form

1. Make sure MySQL and the Spring Boot backend are running.
2. Open the React website.
3. Go to Contact Us and submit a test message.
4. Check the `contact_messages` table in MySQL Workbench.

## 5. Customize before publishing

Search the project for these sample values and replace them:

- `TechCreate` if your final brand name differs.
- `hello@yourcompany.com` with your business email.
- `919876543210` with your WhatsApp number including country code.
- `Member One` ... `Member Six` with the real team names.
- Sample project cards with actual completed projects.
- Social profile URLs and business location.
- Add real team photos under `frontend/public/images/team/` and update the team data/component to use those image paths.

## 6. Useful API

- `GET /api/health` - checks that the backend is running.
- `POST /api/contacts` - validates and saves a contact enquiry.

Example request:

```json
{
  "name": "Aarav Sharma",
  "email": "aarav@example.com",
  "subject": "Website development",
  "message": "I would like to discuss a new business website."
}
```

## Notes before production

This starter is a functional local-development foundation, not a complete production deployment. Before going live, use HTTPS, keep database credentials in environment variables or a secret manager, add rate limiting and spam protection to the contact endpoint, configure the exact production frontend origin, and add an authenticated admin interface if you want to view enquiries on the website. Never expose database credentials in React or commit `.env` files.

## Frontend navigation update: separate pages

The frontend now uses React Router. Each navigation item opens its own route/page instead of scrolling to a section on one long page:

- `/` — Home
- `/about` — About
- `/services` — Services
- `/portfolio` — Portfolio
- `/team` — Team
- `/why-us` — Why Choose Us
- `/contact` — Contact

### Run the updated frontend

```bash
cd frontend
npm install
npm run dev
```

The frontend dependency `react-router-dom` is included in `package.json`. A Netlify `_redirects` file is included so direct visits and refreshes on nested routes resolve to the React app.
