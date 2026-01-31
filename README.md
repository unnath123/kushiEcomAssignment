# ShopHub - E-commerce Store

A modern e-commerce application built with React, Vite, and Tailwind CSS. The project includes a mock backend server.

## Features

- **Frontend**: React + TypeScript + Vite
- **Styling**: Tailwind CSS v4
- **Backend Mock**: JSON Server

## Prerequisites

- Node.js (v20 or higher recommended)
- npm (v10 or higher)

## Getting Started

Follow these steps to set up and run the project locally.

### 1. Clone the Repository

```bash
git clone https://github.com/unnath123/kushiEcomAssignment.git
cd kushiEcomAssignment
```

### 2. Install Dependencies

Install all required packages for both the frontend and the mock server:

```bash
npm install
```

### 3. Start the Application

You need to run two commands in parallel (in separate terminal tabs):

**Terminal 1: Start the Mock Server**
This runs the backend API on port 4000.
```bash
npm run mock
```

**Terminal 2: Start the Frontend App**
This runs the React application on port 5173 (or next available port).
```bash
npm run dev
```

### 4. Access the App

Open your browser and navigate to:
- **Frontend**: [http://localhost:5173](http://localhost:5173)
- **API (Mock)**: [http://localhost:4000](http://localhost:4000)

## Project Structure

- `src/`: React source code
- `mock-data/db.json`: Database for the mock server
- `apps/web`: (Deprecated/Not used in this version)
