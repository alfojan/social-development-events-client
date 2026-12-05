# Social Development Events Platform

A responsive web application that helps people discover, create, and participate in social development events and community initiatives.

## Live Demo

- **Frontend:** https://social-development-events-client-orpin.vercel.app
- **Backend:** https://social-development-events-server.onrender.com

## Features

- Responsive and modern user interface
- User registration and login with Better Auth
- Browse upcoming social development events
- Search events by title
- Filter events by category
- View detailed event information
- Create, update, and delete events
- Join events and view joined events
- Protected routes for authenticated users
- Light and Dark theme toggle
- Loading skeletons
- Form validation and success/error notifications

## Technologies Used

- Next.js 16
- React 19
- Tailwind CSS 4
- Better Auth

## Getting Started

### 1. Clone the Repository

```bash
git clone YOUR_REPOSITORY_URL
```

### 2. Navigate to the Client Directory

```bash
cd client
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Environment Variables

Create a `.env.local` file in the client root directory:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

For production, the frontend uses the deployed backend URL:

```env
NEXT_PUBLIC_API_URL=https://social-development-events-server.onrender.com
```

### 5. Run the Development Server

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

## Available Scripts

| Command         | Description              |
| --------------- | ------------------------ |
| `npm run dev`   | Start development server |
| `npm run build` | Build the application    |
| `npm run start` | Start production server  |
| `npm run lint`  | Run ESLint               |

## Related Project

The backend is built with Express.js and MongoDB. Better Auth handles user authentication and session management.

## Author

Social Development Events Platform — Assignment 8
