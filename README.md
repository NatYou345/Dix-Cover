This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Security Fixes Applied

This project has been updated to fix several critical security vulnerabilities:

### 1. SQL Injection Prevention
- All database queries now use parameterized queries to prevent SQL injection attacks
- User input is properly escaped before being used in SQL queries

### 2. Credentials Management
- Database credentials have been moved to environment variables
- Sensitive information is no longer hardcoded in source code
- `.env` file is excluded from version control

### 3. Error Handling
- All database queries now have proper error handling
- Errors are logged server-side without exposing sensitive information to clients

### 4. Setup Instructions

Before running the application, create a `.env` file in the root directory with the following variables:

```bash
DB_HOST=your_database_host
DB_USER=your_database_user
DB_PASSWORD=your_database_password
DB_NAME=your_database_name
PORT=3001
```

You can copy `.env.example` as a template.

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the API server and the Vite frontend in development mode.<br />
Open [http://localhost:5173](http://localhost:5173) to view it in the browser.

The page will reload if you make edits.<br />
You will also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.<br />
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.<br />
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.<br />
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run preview`

Serves the production build locally for verification.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: https://facebook.github.io/create-react-app/docs/code-splitting

### Analyzing the Bundle Size

This section has moved here: https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size

### Making a Progressive Web App

This section has moved here: https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app

### Advanced Configuration

This section has moved here: https://facebook.github.io/create-react-app/docs/advanced-configuration

### Deployment

This section has moved here: https://facebook.github.io/create-react-app/docs/deployment

### `yarn build` fails to minify

This section has moved here: https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify
