# Task Tracker (Frontend)

This is the responsive frontend web application for the Task Tracker project. Built using React and Vite, it provides a user interface for creating, viewing, updating, and deleting tasks.

## Features
* Live Task Management: Add, complete, and delete tasks instantly.
* Responsive Design: Clean layout optimized for both desktop and mobile views.
* API Integration: Connects to an external Express and AWS DynamoDB REST API using the native Fetch API.
* Optimized Development: Built on Vite for fast development and build cycles.

## Tech Stack
* Framework: React.js
* Build Tool: Vite
* HTTP Client: Fetch API
* Styling: Vanilla CSS

## Prerequisites
Before running this project, ensure you have:
* Node.js v22
* The Task Tracker Backend running locally on port 3000

## Installation and Setup

1. Clone the repository:
   ```bash
   git clone https://github.com/chamroeunSen/task_tracker_frontend.git
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure Environment Variables:
   Create a .env file in the root of the frontend directory to link your backend API:
   ```env
   VITE_API_URL=http://localhost:3000
   ```

## Running the Application

* Development Mode:
  ```bash
  npm run dev
  ```
  The app will run locally at http://localhost:5173 by default.

* Build for Production:
  ```bash
  npm run build
  ```