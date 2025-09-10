# Control Flow Diagrams for Earth Lens Application

## Level 0: High-Level Control Flow
```
[Start]
   |
   v
[Login / Register]
   |
   v
[Home (Index Page)]
   |
   +-----------------------------+
   |                             |
   v                             v
[Category Pages]             [Dashboard / User Actions]
   |                             |
   v                             v
[Post Detail]               [Add Content / Join Community / Image Search]
   |
   v
[End / Logout]
```

## Level 1: Detailed Control Flow with Navigation
```
[Start]
   |
   v
[Login] <--> [Register]
   |
   v
[Home (/home)]
   |
   +-----------------------------+-----------------------------+
   |                             |                             |
   v                             v                             v
[Category Pages]           [Dashboard]                 [Join Community]
   |                             |                             |
   v                             v                             v
[Post Detail]             [Add Content]              [Image Search]
   |                             |                             |
   v                             v                             v
[NotFound (Error Route)]  [Logout]                    [Logout]
```

## Level 2: Detailed Control Flow with Categories and User Actions
```
[Start]
   |
   v
[Login] <--> [Register]
   |
   v
[Home (/home)]
   |
   +-----------------------------+-----------------------------+-----------------------------+
   |                             |                             |                             |
   v                             v                             v                             v
[Category Pages]           [Dashboard]                 [Join Community]             [Image Search]
   |                             |                             |                             |
   +----------------+            |                             |                             |
   |                |            |                             |                             |
   v                v            v                             v                             v
[Science]       [Technology]  [Add Content]              [Subscribe]                  [Visual Hunt]
   |                |            |                             |                             |
   v                v            v                             v                             v
[Post Detail]   [Post Detail] [Edit Content]              [Logout]                    [Logout]
   |
   v
[NotFound (Error Route)]
```

## Notes:
- Navigation is primarily handled via the Navbar component, which provides links to categories, user actions, and search.
- The app redirects from "/" to "/login" by default.
- After login, users access the home page and navigate to various sections.
- Error handling is done via the NotFound route for unmatched paths.

---

This markdown file provides a clear textual representation of the control flow diagrams at three levels of detail for the Earth Lens app.
