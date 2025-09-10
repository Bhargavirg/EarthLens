# Project Testing Table

## 5.6 Debugging

Debugging Techniques Used:

- **Console Logging:** Used `console.log` extensively in React components to trace data flow and state changes.
- **React Developer Tools:** Utilized React DevTools to inspect component hierarchy and props/state.
- **Network Monitoring:** Used browser network tab to monitor API requests and responses.
- **Error Boundaries:** Implemented React error boundaries to catch and log UI errors gracefully.
- **Unit Test Debugging:** Used Jest and React Testing Library debug utilities to troubleshoot failing tests.
- **Session and Auth Checks:** Verified authentication tokens and session storage for secure access.
- **Backend API Logs:** Checked backend API logs for error tracking and debugging.

### Common Bugs Found & Fixed

| Bug Found                      | Solution Implemented                                  |
|-------------------------------|------------------------------------------------------|
| Media upload failures          | Fixed file size validation and upload endpoint handling |
| Content not saving             | Corrected API payload structure and validation       |
| Broken navigation links        | Fixed routing paths and React Router configuration   |
| UI rendering glitches          | Adjusted component state management and conditional rendering |
| Slow page load times           | Optimized image sizes and lazy loading implementation |
| Session timeout issues         | Improved session management and token refresh logic  |
| Search results inaccuracies   | Refined search query logic and indexing               |
| Video playback errors          | Fixed video encoding and player compatibility issues |
