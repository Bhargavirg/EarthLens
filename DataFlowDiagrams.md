# Data Flow Diagrams for Earth Lens Application

## Level 0: High-Level Data Flow
```
[User Input] --> [Frontend UI (Pages & Components)] --> [Backend API / Data Store]
       ^                                                      |
       |------------------------------------------------------|
```

- User interacts with UI (login, content browsing, search, etc.)
- UI sends requests to backend API or data store
- Backend responds with data to UI for rendering

## Level 1: Detailed Data Flow Between Key Components
```
[User] 
  |
  v
[Login/Register Forms] --> [Authentication API] --> [User Session]
  |
  v
[Home Page / Category Pages] <--> [Content API / Database]
  |
  v
[Post Detail Page] <--> [Post Data API]
  |
  v
[Add Content Page] --> [Content Submission API] --> [Database]
  |
  v
[Image Search Component] <--> [Image Search API / Service]
```

- User submits login/register forms, authenticated via API
- Home and category pages fetch content lists from API
- Post detail page fetches individual post data
- Add content page submits new content to backend
- Image search component interacts with image search service

## Level 2: Detailed Data Flow with User Actions and State
```
[User]
  |
  v
[Login Form] --(credentials)--> [Auth API] --(token)--> [User Session / Local Storage]
  |
  v
[Navbar] --(navigation events)--> [Router] --> [Page Components]
  |
  +--> [Home Page] --(fetch posts)--> [Content API] --(posts data)--> [State Management]
  |
  +--> [Category Page] --(fetch category posts)--> [Content API] --(filtered posts)--> [State]
  |
  +--> [Post Detail] --(fetch post by ID)--> [Post API] --(post data)--> [State]
  |
  +--> [Add Content] --(submit content)--> [Content API] --(confirmation)--> [UI Feedback]
  |
  +--> [Image Search] --(search query)--> [Image Search API] --(results)--> [UI Display]
  |
  +--> [Dashboard] --(fetch user data)--> [User API] --(data)--> [State]
```

- User credentials flow to Auth API, token stored in session/local storage
- Navigation events trigger route changes and page component rendering
- Pages fetch data from APIs and update state management (e.g., React Query)
- User actions like content submission and image search interact with APIs and update UI accordingly

---

This markdown file provides a clear textual representation of the data flow diagrams at three levels of detail for the Earth Lens app.
