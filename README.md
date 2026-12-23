# Boilerplate Angular

This project is a starter for Angular 22.

## Authentication example

The login page is a demo: it creates a fixed user and stores it in `sessionStorage` without checking credentials. The client-side guard is only for navigation flow and is not an authentication or authorization boundary. Replace this example with a backend-backed authentication flow before using the application in production.

## Development

```bash
npm ci
npm start
```

## Quality checks

```bash
npm run format       # Format source and root configuration files
npm run format:check # Check formatting without modifying files
npm run lint         # Run ESLint, including Angular template accessibility rules
npm test -- --watch=false
npm run build
```

### Components vs Pages

The _components_ folder is meant to be a container for all the Angular Component that do **not** have a route associated (as a bottombar, header, sidebar...). The _pages_ folder, instead, is meant to be a container for all the Angular Component that have a route associated (as a Login Page, Home Page...)
