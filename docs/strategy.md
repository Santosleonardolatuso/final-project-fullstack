# Final Project Strategy & Flow

## Core Features
- User registration & login (bcrypt + JWT)
- Product CRUD per user (each user manages their own products)
- React front-end with protected dashboard
- Redux Toolkit for state management
- EJS page to demonstrate server-side rendering

## Flow Diagrams (Textual)
### Auth Flow
1. User registers → API hashes password and stores user.
2. User logs in → API returns JWT.
3. Front-end saves token → attaches to Authorization header.

### Data Flow
1. Front-end calls `/api/products` with token.
2. API validates token → queries PostgreSQL via Sequelize.
3. Response renders in the dashboard table.

## Deployment Notes
- Backend on Render/Railway/Heroku (paid/free tier as available)
- PostgreSQL managed DB on the same platform
- Frontend built and hosted on Netlify/Vercel/Render Static
