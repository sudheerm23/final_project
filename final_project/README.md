# Personal Dashboard (Full-Stack)

This is my final project for the course. This dashboard I built earlier is turn into a full-stack app with a back-end that I deployed

## Project Overview

The app has a front end and an Express back end that work together. The front end shows a profile card and a list of tasks, and it gets the task data from the back end using fetch. I can also add new tasks, which get sent to the server with a POST request.

## Features

- Express back end with two API routes that return JSON (`GET /api/items` and `POST /api/items`)
- A logging middleware that prints every request to the server console
- `express.json()` so the server can read JSON from POST requests
- A `GET /api/config` route that reads an environment variable
- Front end that fetches from the live API and shows the tasks as cards
- Loading message while the tasks are loading
- Error handling that shows a message if a request fails
- Responsive card layout and hover effects
- Profile card (name, email, favorite color) from my earlier project

## How It Is Organized

The Express server serves the files in the public folder allowing to handle the API, so it can runs it into one service.

## Environment Variable Setup

The server reads an environment variable called `DASHBOARD_GREETING` This message shown in the banner is at the top of the page. If it is not set, it uses this default message. I set this value in the Render settings, that I inputted

## Deployment Steps (Render)

1. Pushed project to a GitHub repository.
2. Went from render.com and signed in.
3. Clicked New and then Web Service.
4. Connected the GitHub repo.
5. Set the Build Command to `npm install` and the Start Command to `npm install`
6. Added an environment variable: key `DASHBOARD_GREETING`, value set to my greeting message.
7. Clicked Create Web Service, the Render is installed and the packages, furthermore it starts the server, then gave a public URL for my app

Render sets the `PORT` variable on its own, which is why the code uses `process.env.PORT` a fallback to 3000.

## Screenshots
- Live app in the browser: (add screenshot)
- Deployment on Render: (add screenshot)