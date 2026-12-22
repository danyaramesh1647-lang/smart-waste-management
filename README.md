# Smart Waste Management System (ReCircle)

A MERN stack web application where citizens report uncollected garbage in their area and administrators track and update collection until the waste is collected.

## Live Links
- Live application: https://smart-waste-management-taupe.vercel.app
- Backend API: https://swms-api-t0ic.onrender.com/api/health

## Features
**User**
- Register, login and logout
- Report a garbage problem (area, landmark, waste type, description)
- View own reports with current status
- Edit or delete a report only while its status is Reported

**Admin**
- View all reports from all users
- Filter reports by status
- Update status: Reported -> In Progress -> Collected
- Delete a report
- See report counts for each status

**Security**
- Passwords hashed with bcryptjs
- JWT authentication
- Role-based protection on API routes and React pages

## Technologies Used
- Frontend: React (Vite), React Router, CSS, lucide-react (icons only)
- Backend: Node.js, Express.js
- Database: MongoDB Atlas with Mongoose
- Auth: JWT, bcryptjs
- Tools: VS Code, Postman, Git and GitHub

## Project Structure
```
client/   React frontend
server/   Express backend (config, controllers, middleware, models, routes)
```

## Database Schemas
- **User**: name, email, password, role (user / admin)
- **WasteReport**: area, landmark, description (min 10 characters), wasteType (Household / Plastic / Construction / Other), status (Reported / In Progress / Collected), reportedBy (User reference), date

## Setup Steps
1. Clone the repository.
2. Server:
   ```
   cd server
   npm install
   ```
   Copy `.env.example` to `.env` and fill in your values.
   ```
   node createAdmin.js
   npm run dev
   ```
3. Client (new terminal):
   ```
   cd client
   npm install
   ```
   Copy `.env.example` to `.env`.
   ```
   npm run dev
   ```
4. Open http://localhost:5173

## Environment Variables (names only)
Server (`server/.env`):
- PORT
- MONGODB_URI
- JWT_SECRET
- CLIENT_URL

Client (`client/.env`):
- VITE_API_URL

## API Endpoints
| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | /api/health | Public | Server health check |
| POST | /api/auth/register | Public | Register a new user |
| POST | /api/auth/login | Public | Login and receive JWT |
| POST | /api/reports | Logged-in user | Create a report |
| GET | /api/reports | Logged-in user | User: own reports, Admin: all reports |
| PUT | /api/reports/:id | Report owner | Edit report (only while Reported) |
| PATCH | /api/reports/:id/status | Admin | Update status in order |
| DELETE | /api/reports/:id | Owner (while Reported) or Admin | Delete a report |

## Test Logins
- Admin: admin@swms.com / Admin@123
- User: test@swms.com / Test@123

## Sample AI Prompts Used
1. "Compare my code with the project requirement PDF and list the extra and missing features." -> I removed image upload, GPS, voice input, worker management and the language switcher to match the PDF.
2. "My login shows Failed to fetch." -> The backend had stopped; I restarted the server and cleared the old token from local storage.
3. "Create a Postman collection to test register, login, reports and status updates." -> I corrected the test emails and token handling, then verified every response myself in Postman.

All AI-generated code was run and tested locally and in Postman before use.
