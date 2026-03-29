A simple, minimalistic full-stack todo application built with HTML, CSS, and React (via CDN) on the frontend, and Node.js with Express on the backend.

---

## Project Structure

```
todo/
├── frontend/
│   ├── index.html       # Main HTML page with React, ReactDOM, and Babel CDN links
│   ├── style.css        # Minimalist styling
│   └── app.js           # React component logic and state
│
└── backend/
    ├── server.js        # Express server with REST API
    └── package.json     # Backend dependencies
```

---

## Tech Stack

| Layer    | Technology         |
|----------|--------------------|
| Frontend | HTML, CSS, React (via CDN) |
| Backend  | Node.js, Express   |
| Storage  | In-memory array    |

---


## API Endpoints

| Method | Endpoint        | Description        |
|--------|-----------------|--------------------|
| GET    | `/api/todos`    | Get all todos      |
| POST   | `/api/todos`    | Add a new todo     |

### POST body example

```json
{
  "text": "Buy groceries"
}
```

