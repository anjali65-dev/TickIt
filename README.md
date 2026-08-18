# TickIt - A simple To-Do Application

## Overview
TickIt is a simple full stack To-Do application built using React for front-end and Node JS with Express for back-end. The application has following functionalities:
1. Add new todo items
2. View all todo items
3. Mark todo item as completed or incomplete
4. Edit todo item titles 
5. Delete todo items

This application uses SQLite for data storage.

## Live Demo

- Front-end: [TickIt-Frontend](https://tickit-frontend.onrender.com)
- Back-end API: [TickIt](https://tickit-z4bc.onrender.com)

## Technologies Used
### Front-End
  - React
  - Vite
  - CSS
  - React Hooks (`useState`, `useEffect`)
  - Fetch API

### Back-end
 - Node JS
 - Express
 - Better-SQLite3

### Database
 - SQLite
 - database file: tickit.db
 - table - todos

## Project Structure
TickIt/
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── AddTodo.jsx
│   │   │   ├── TodoList.jsx
│   │   │   └── TodoItem.jsx
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   ├── package.json
│   └── package-lock.json
│
├── server/
│   ├── controllers/
│   │   └── todoController.js
│   ├── routes/
│   │   └── todoRoutes.js
│   ├── database/
│   │   └── tickit.db
│   ├── db.js
│   ├── server.js
│   ├── package.json
│   └── package-lock.json
│
├── .gitignore
└── README.md

## Database
TickIt uses SQLite to store todo items. The database and table are created automatically when the Node.js server starts. 
Database file is stored in server/database/tickit.db
The database contains a todos table with the following columns:

| Column | Type | Description |
|---|---|---|
| `id`        | INTEGER | Unique ID for each todo |
| `title`     | TEXT    | Todo title |
| `completed` | INTEGER | `0` for incomplete, `1` for completed |

## API End-Points

### Get All Todos - Returns all to-do items.
```http
GET /api/todos
```

### Get Todo by ID - Returns a single to-do item by ID.
``` http 
GET /api/todos/:id
```

### Create Todo
```http
POST /api/todos
```
Request body:

```json
{
  "title": "Task One"
}

```markdown
### Update Todo

### Update Todo
```http
PUT /api/todos/:id
```
The endpoint can update the title, completed status, or both.

   `Update only the title:`
    Request body:

    ```json
    {
    "title": "Task one updated"
    }
    
    Update only the completed status:
    Request body:

    ```json
    {
    "completed": true
    }
    `
    Update both:
    Request body:

    ```json
    {
    "title": "Task one updated",
    "completed": true
    }
    
    `Note: The API accepts true/false for the completed status, while SQLite stores the value as 1/0`

`Delete Todo - Deletes the specified to-do item.`
  ```http
  DELETE /api/todos/:id
  ```

## How to Run the Application

### Clone the repository
git clone "https://github.com/anjali65-dev/TickIt.git"
cd TickIt

### Install front-end dependencies
Open a terminal in the client folder:
cd client
npm install

### Configure front-end environment variable
Create a .env file inside the client folder:

VITE_API_URL=http://localhost:5000

The .env file is excluded from GitHub using .gitignore.

### Install back-end dependencies
Open another terminal in the server folder:
cd server
npm install

## Start the back-end server
From the server folder:
npm run dev

The server will run at:
http://localhost:5000


### Start the React application
From the client folder:
npm run dev

The React application will normally be available at:
http://localhost:5173

Open the displayed Vite URL in your browser.
Make sure the back-end server is running before using the React application.

## Application Features
### Add Todo
Enter a task in the input field and select Add Todo.

### Complete Todo
Select the checkbox to mark a todo as completed. Completed todos are displayed with a visual indication.

### Edit Todo
Select Edit, change the title, and select Save.

### Delete Todo
Select Delete to remove a todo.

### Empty State
When there are no todos, the application displays: No todos available.

## Front-End Components

App – Manages the main todo state and API interactions.
AddTodo – Provides the form for creating new todos.
TodoList – Displays all todos and handles the empty state.
TodoItem – Displays an individual todo and provides complete, edit, and delete actions.

## Error Handling

The application validates todo titles and returns appropriate HTTP status codes for invalid requests and missing todos.

The React front-end checks API responses for errors and displays user-friendly error messages when requests fail. It also provides success messages for completed actions and an empty-state message when no todos are available.

## GitHub Submission

The complete TickIt project contains both the React front-end and the Node.js/Express back-end in the same repository.

The .gitignore file prevents node_modules directories from being committed to the repository.

## Author
Anjali Yadav