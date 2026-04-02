# Job Listing Frontend

Minimal React UI for the Job Listing project. The frontend is intentionally simple and mainly exists to exercise the backend flow: create a post, load all posts, and search job posts from MongoDB.

## Current Scope

- Landing page for employer and employee flows
- Employer dashboard with a job-post creation form
- Employee feed that loads jobs from the Spring Boot backend
- Live search connected to the backend search API
- Basic loading, empty, and error states

## Tech Stack

- React 18
- React Router 6
- Material UI 5
- Axios
- Create React App

## App Routes

- `/` - home page
- `/employer/dashboard` - employer dashboard with the create-post form
- `/employee/feed` - job feed with search

## Backend Integration

The UI currently talks directly to the backend running on `http://localhost:8080`.

- `GET /allPosts` - load every job post
- `GET /posts/{text}` - search by profile, description, or skills
- `POST /post` - create a new job post

## Local Run

1. Make sure the Spring Boot backend is running on port `8080`.
2. Open this folder:
   `cd UISpringMongodb`
3. Install dependencies if needed:
   `npm install`
4. Start the frontend:
   `npm start`
5. Open `http://localhost:3000`

## Project Notes

- The UI is functional but still minimal by design. Most of the project depth is currently on the backend.
- The create form uses a fixed skills checklist: `Javascript`, `Java`, `Python`, `Django`, and `Rust`.
- The feed uses a short delayed search request so typing does not hit the backend on every keystroke immediately.
- `db.json` is legacy mock data from an earlier frontend-only phase. The current app uses the Spring backend instead of `json-server`.
- The feed normalizes both the current backend response shape (`desc`, `exp`, `techs`) and older mock-data fields (`description`, `experience`, `skill`).

## Main Files

- `src/App.js` - route setup
- `src/pages/Home.js` - landing page
- `src/pages/Dashboard.js` - employer dashboard
- `src/pages/Create.js` - create-post form
- `src/pages/Feed.js` - job feed and search UI

## Next UI Improvements

- Better layout and visual hierarchy
- Form validation and submission feedback
- Editable skill input instead of a fixed checklist
- Stronger empty-state and success-state UX


## I took his UI and put a little Search dialogue implementation there
## nothing much 