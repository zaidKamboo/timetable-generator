# Timetable Generator

A personal full-stack timetable management project built with a React
frontend and a Node.js/Express backend. The application is currently
under development and is intended to run locally during development.

> **Project status:** Personal project · Local development · Not
> publicly deployed

## Overview

Timetable Generator aims to make timetable creation and management
easier through a centralized web interface.

The project follows a client-server architecture: 1. The React frontend
renders the interface, handles navigation, and manages client-side
state. 2. The frontend communicates with the Express backend through
HTTP API requests. 3. The backend processes requests and application
logic and interacts with the configured data layer.

## Features

### Frontend : 

-   Responsive desktop and mobile layouts.
-   Light and dark theme support.
-   Reusable navigation, footer, and UI components.
-   User registration and login pages.
-   Dashboard and timetable creation workflow.
-   Loading indicator and contextual alert notifications.
-   GSAP and ScrollTrigger-based interface animations.
-   Features, Getting Started, Contact, Privacy Policy, and Terms pages.

### Timetable workflow

-   Access the dashboard after authentication.
-   Start the timetable creation workflow from the dashboard.
-   Use the scheduling functionality implemented in the current version.

> The exact scheduling rules, timetable-generation logic, export
> options, and other capabilities depend on the current implementation.

## Technology Stack

### Frontend (`client/`)

-   React
-   Vite
-   JavaScript
-   Tailwind CSS
-   React Router
-   Redux / React-Redux
-   GSAP and ScrollTrigger
-   React Icons
-   NProgress

### Backend (`server/`)

-   Node.js
-   Express.js
-   REST API architecture

> Add the exact database, ODM/ORM, authentication packages, and other
> backend dependencies from `server/package.json` when documenting the
> backend in more detail.

## Application Architecture

``` text
                  USER
                    |
              React Frontend
                  (Vite)
                    |
           React Router / Redux
                    |
               HTTP Requests
                    |
              Express REST API
                    |
       Routes / Middleware / Controllers
                    |
           Application & Data Layer
                    |
        Configured Database / Storage
```

### Frontend responsibilities

-   Render pages and reusable components.
-   Handle navigation and route-level UI.
-   Manage client-side application state.
-   Display loading states, alerts, and validation feedback.
-   Send requests to the backend API.

### Backend responsibilities

-   Expose API endpoints.
-   Process and validate incoming requests.
-   Apply application and authentication logic where configured.
-   Read and write application data through the configured data layer.
-   Return structured responses and handle errors.

## Project Structure

The following is a high-level layout. Adjust folder names if the actual
repository uses a different structure.

``` text
TimetableGenerator/
├── client/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── store/
│   │   ├── styles/
│   │   └── ...
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── server/
│   ├── configs/
│   ├── controllers/
│   ├── middlewares/
│   ├── models/
│   ├── routers/
│   ├── utils/
│   ├── app.js
│   ├── .env.example
│   └── package.json
└── README.md
```

## Getting Started

### Prerequisites

-   Node.js (LTS recommended)
-   npm
-   Git
-   Any database or external services required by the backend
    configuration

### 1. Clone the repository

``` bash
git clone <YOUR_REPOSITORY_URL>
cd TimetableGenerator
```

### 2. Install and run the backend

``` bash
cd server
npm install
```

Create `server/.env` using `server/.env.example` as a reference, then
provide the values required by your local backend configuration.

Start the backend using a script defined in `server/package.json`. For
example, if a `dev` script is available:

``` bash
npm run dev
```

### 3. Install and run the frontend

Open a second terminal from the project root:

``` bash
cd client
npm install
```

If the frontend uses environment variables, create `client/.env` and set
the API base URL using the exact variable name referenced by the
frontend API client.

For a standard Vite setup:

``` bash
npm run dev
```

Vite will print the local development URL in the terminal. Open that
address in your browser.

## Environment Variables

Use the exact variable names referenced by the backend `.env.example`,
frontend API configuration, and source code. The examples below are
placeholders, not confirmed variable names for this project.

### Backend example

``` env
PORT=your_backend_port
DATABASE_URL=your_database_connection_string
JWT_SECRET=your_jwt_secret
CLIENT_URL=your_frontend_origin
```

### Frontend example

``` env
VITE_API_BASE_URL=http://localhost:your_backend_port
```

Do not put database credentials, JWT secrets, or other private
server-side values in frontend environment variables. Vite variables
prefixed with `VITE_` are exposed in the browser bundle.

## Available Scripts

Run commands from the relevant package directory. The `package.json`
files define the actual available scripts.

### Client

  -----------------------------------------------------------------------
  Command                             Purpose
  ----------------------------------- -----------------------------------
  `npm run dev`                       Start the Vite development server,
                                      if defined.

  `npm run build`                     Generate a production build, if
                                      defined.

  `npm run preview`                   Preview the production build
                                      locally, if defined.

  `npm run lint`                      Run lint checks, if defined.
  -----------------------------------------------------------------------

### Server

  Command         Purpose
  --------------- ----------------------------------------------------
  `npm run dev`   Start the backend in development mode, if defined.
  `npm start`     Start the backend, if defined.
  `npm test`      Run tests, if defined.

## Frontend Routes

  Route                          Purpose
  ------------------------------ -----------------------------
  `/`                            Home page
  `/features`                    Features overview
  `/getStarted`                  Getting Started guide
  `/signup`                      User registration
  `/login`                       User login
  `/dashboard`                   User dashboard
  `/dashboard/createTimetable`   Timetable creation workflow
  `/contactUs`                   Contact page
  `/privacyPolicy`               Privacy Policy
  `/termsOfService`              Terms of Service

Some routes may require authentication.

## Development Notes

-   This repository is currently used as a personal development project.
-   The application is not currently deployed; run the frontend and
    backend locally using the setup instructions above.
-   Keep local `.env` files out of version control. Commit example
    configuration files only.
-   Keep API base URLs configurable rather than hard-coded.
-   Validate incoming data on the server even when client-side
    validation exists.
-   Keep private keys and database credentials on the backend.
-   Update this README as the project structure, routes, features, and
    setup process evolve.
