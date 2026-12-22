# My To-Do List (React)

A beginner-friendly to-do list built with React and Vite. Tasks are stored in your browser using `localStorage`.

## Features

- Add a task
- Mark a task as completed / active
- Edit a task
- Delete a task
- Filter all, active, and completed tasks
- Clear completed tasks
- Automatically save tasks in the browser

## Run on localhost

1. Install **Node.js (LTS)** from https://nodejs.org/ if it is not already installed.
2. Extract this project folder.
3. Open Command Prompt or the VS Code terminal inside the `react-todo-app` folder.
4. Install the project packages:

   ```bash
   npm install
   ```

5. Start the development server:

   ```bash
   npm run dev
   ```

6. Open the local URL shown in the terminal (usually http://localhost:5173).
7. To stop the server, press `Ctrl + C` in the terminal.

## Create a production build

```bash
npm run build
```

Vite creates the production-ready files in the `dist` folder.

## Upload to GitHub

1. Create a new empty repository on https://github.com (for example, `react-todo-app`). Do not add a README there because this project already has one.
2. Open a terminal inside this project folder and run:

   ```bash
   git init
   git add .
   git commit -m "Initial React to-do app"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/react-todo-app.git
   git push -u origin main
   ```

3. Replace `YOUR-USERNAME` with your GitHub username. GitHub may ask you to sign in or authorize the push.

Do not upload `node_modules`; it is recreated by running `npm install`. The included `.gitignore` excludes it and the production build folder.
