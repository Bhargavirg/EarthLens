# Additional Diagrams for Earth Lens Application

## State Diagram: User Authentication State
```
[Logged Out] 
    |
    | Login
    v
[Logging In]
    |
    | Success
    v
[Logged In]
    |
    | Logout
    v
[Logged Out]
    |
    | Failure
    v
[Login Failed]
    |
    | Retry
    v
[Logging In]
```

## Use Case Diagram: User Interactions
```
Actors:
- Visitor
- Registered User
- Admin

Use Cases:
- Visitor:
  - View Posts
  - Search Content
  - Register
  - Login

- Registered User:
  - All Visitor Use Cases
  - Add Content
  - Edit Content
  - Join Community
  - View Dashboard
  - Logout

- Admin:
  - All Registered User Use Cases
  - Manage Users
  - Manage Content
```

## Sequence Diagram: User Login Process
```
User -> Frontend: Enter credentials
Frontend -> Backend API: Send login request
Backend API -> Database: Verify credentials
Database -> Backend API: Return user data / error
Backend API -> Frontend: Return auth token / error
Frontend -> User: Show success or error message
```

## Sequence Diagram: Add Content Process
```
User -> Frontend: Fill content form and submit
Frontend -> Backend API: Send content data
Backend API -> Database: Store content
Backend API -> Frontend: Return success confirmation
Frontend -> User: Show confirmation message
```

---

These diagrams provide visual and textual representations of key states, use cases, and interaction sequences in the Earth Lens application.
