WASL | وَصْل


⸻


1. Project Information
Item	Details
Project Name	WASL
Course	Web Application Development 2
Course Code	IS345
Section	YF9
University	Taibah University
Instructor	Dr. Thamer Al-Rifai


⸻


2. Team Members
Member	Student Name	Student ID	Main Responsibility
Member 1	Ghadi Saleh Al-Hazmi	4456102	Database: models, associations, seed data
Member 2	Lama Hamad Al-Juhani	4550529	Routes, controllers, CRUD, API
Member 3	Dalal Ahmed Khatib	4551385	Authentication, sessions, cookies, middleware
Member 4	Najat Mohammed Algifari	4153365	Views, validation class, README


⸻


3. Project Description
WASL is a web platform designed to help university students discover student clubs and activities, explore upcoming events, view event details, and register for activities that match their interests.
The platform also allows students to share feedback and provides administrators with tools to manage events and monitor platform activity.


⸻


4. Project Objectives
	•	Make it easier for students to discover university events.
	•	Encourage student participation in clubs and activities.
	•	Provide an organized event registration system.
	•	Allow students to share feedback and opinions.
	•	Provide administrators with an easy event management system.


⸻


5. Main Features
Student Features
	•	Browse available student events.
	•	Search and filter events by category or club.
	•	View event details.
	•	Create an account, log in, and log out.
	•	Register for events and view personal registrations.
	•	View the personal profile.
	•	Submit feedback and ratings.
	•	Save a preferred event category in a cookie.
Administrator Features
	•	Access the administration dashboard.
	•	Add, edit, and delete events.
	•	View and delete registrations.
	•	Review and delete student feedback.


⸻


6. Technologies Used
Technology	Description
Node.js	JavaScript runtime environment
Express.js (ES Modules)	Web application framework
EJS	Template engine for dynamic pages
SQLite + Sequelize	Database and ORM
express-session	Session management
cookie-parser	Cookie management
bcryptjs	Password hashing
nodemon	Automatic server restart during development


⸻


7. Project Structure (MVC)
The project follows the Model-View-Controller (MVC) architecture.
wasl/
│
├── app.js                 # Express setup, middleware, routes
├── package.json           # "type": "module", start / dev scripts
├── README.MD
├── seed.js                # Initial data
│
├── config/                # Database connection, event catalog
├── models/                # User, Club, Event, Registration, Feedback, index.js
├── controllers/           # Auth, event, student, admin, feedback
├── routes/                # Auth, event, student, admin, API routes
├── middleware/            # Logger, auth, errorHandler
├── utils/                 # Validator class
├── views/                 # EJS pages and partials
└── public/                # CSS, JavaScript, images


⸻


8. Installation and Setup
Make sure Node.js and npm are installed before running the project.
Run the following commands inside the project folder:
Step 1 – Install Dependencies
npm install
Step 2 – Insert Sample Data into the Database
node seed.js
Step 3 – Start the Application
npm start
Step 4 – Open the Application
Visit the following address in your browser:
http://localhost:3000
Development Mode (Automatic Restart)
To run the application in development mode:
npm run dev
Important: The node seed.js command uses sequelize.sync({ force: true }). This resets the database and deletes existing records before inserting the sample data.


⸻


9. Database and Sample Data
The project uses SQLite with the Sequelize ORM to store and manage application data.
Database Associations
The project includes the following belongsTo associations:
	•	Club belongs to User (leader_id).
	•	Event belongs to Club (club_id).
	•	Registration belongs to User (user_id).
	•	Registration belongs to Event (event_id).
	•	Feedback belongs to User (user_id).
Seed Data
The database contains 18 sample records:
Record Type	Quantity
Users	4
Clubs	2
Events	10
Registrations	2
Total	18


⸻


10. Test Accounts
Use the following accounts to test the application:
Role	Email	Password
Administrator	admin@wasl.com	Admin123
Student	ghadi@wasl.edu.sa	password123
Student	noura@wasl.edu.sa	password123
Club Leader	sara@wasl.edu.sa	password123


⸻


11. Main Routes
The following table lists the main application routes and their access requirements.
Method	Route	Description	Login Required
GET	/	Home page: browse, search, filter events	No
GET	/events/:id	Event details	No
POST	/register	User registration	No
POST	/login	User login	No
GET / POST	/logout	Logout (destroys the session)	No
GET	/set-pref/:category	Save preferred category cookie	No
GET	/clear-pref	Clear the preference cookie	No
POST	/events/:id/register	Register for an event	Yes
POST	/feedback	Submit feedback	Yes
GET	/student/profile	Student profile	Yes
GET	/student/registrations	Student registrations	Yes
GET	/admin/dashboard	Admin dashboard	Admin
GET	/admin/events	Manage events	Admin
GET	/admin/events/new	Create event form	Admin
POST	/admin/events	Create a new event	Admin
GET	/admin/events/:id/edit	Edit event form	Admin
POST	/admin/events/:id/update	Update an event	Admin
POST	/admin/events/:id/delete	Delete an event	Admin
GET	/api/events	Events JSON API	No


⸻


12. Validation and Security
The project implements the following validation and security features:
	•	Input is validated with the Validator class (utils/Validator.js) on registration and login.
	•	Required fields and email format are checked before processing.
	•	Passwords are hashed with bcrypt.
	•	Sessions use httpOnly cookies with a one-hour maxAge.
	•	Student pages are protected by checkLogin.
	•	Admin pages are protected by checkAdmin.
	•	Form submissions are protected with a session form token (checkFormToken).


⸻


13. Requirements Checklist
The following checklist identifies the main course requirements and their corresponding implementation locations.
#	Requirement	File	Line
1	ES6 modules (import / export)	app.js	1–12
2	Class with constructor	utils/Validator.js	2
3	Getter and setter	utils/Validator.js	7, 11
4	Arrow functions	middleware/logger.js	1
5	start / dev scripts and "type": "module"	package.json	7, 8, 13
6	Routing: 12+ routes, GET and POST, express.Router()	routes/*.js	All files
7	Route parameters	routes/eventRoutes.js	15
8	MVC: models, views, controllers, routes	Project folders	—
9	req.params	controllers/eventController.js	69, 183
10	req.body	controllers/authController.js	18
11	req.query	controllers/eventController.js	36
12	res.render, res.redirect, res.status	controllers/authController.js	41, 61
13	JSON API route (res.json)	controllers/eventController.js	65
14	Response header (res.set)	controllers/eventController.js	64
15	EJS views (6+), loops and conditions	views/	—
16	Built-in middleware	app.js	26, 27
17	Application-level middleware (logger)	app.js, middleware/logger.js	24, 1
18	Router-level (checkLogin, checkAdmin)	routes/studentRoutes.js, routes/adminRoutes.js	7, 11
19	Third-party (cookie-parser, express-session)	app.js	28, 36
20	Error-handling middleware and 404 page	middleware/errorHandler.js, app.js	1, 64
21	Sequelize models and belongsTo associations	models/*.js, models/index.js	8–11
22	CRUD: create, findAll, findOne, update, destroy	controllers/eventController.js	168, 41, 30, 193, 205
23	Seed data (10+ records)	seed.js	9, 36, 49, 66
24	User registration and login	controllers/authController.js	16, 67
25	Sessions (loggedin, user.role, destroy)	controllers/authController.js	96, 114
26	Separate cookie (res.cookie, req.cookies, res.clearCookie)	routes/authRoutes.js, app.js	17, 24, 31


⸻


WASL
