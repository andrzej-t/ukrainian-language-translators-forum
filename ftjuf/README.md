# FTJUF Frontend Application

This repository contains the frontend application for the Ukrainian Language Translators Forum (FTJUF). It provides the user interface for interacting with the backend services, enabling users to access forum features, manage profiles, and engage with content.

## Technologies Used

*   **Framework:** React 19.1.0
*   **Build Tool:** Vite 7.0.4
*   **Package Manager:** npm
*   **Styling:** Bootstrap 5.3.7
*   **Routing:** React Router DOM 7.7.0
*   **Testing:** Vitest 3.2.4, React Testing Library
*   **Code Quality:** ESLint 9.30.1

## Getting Started

Follow these steps to set up and run the FTJUF frontend application locally.

### Prerequisites

*   Node.js (LTS version recommended)
*   npm (Node Package Manager)

### Running the Frontend

#### 1. Install Dependencies

Navigate to the `ftjuf` directory in your terminal and install the required Node.js packages:

```bash
npm install
```

#### 2. Start the Development Server

Once dependencies are installed, you can start the development server:

```bash
npm run dev
```


This command will launch the application, typically accessible at `http://localhost:5173` (or another port if 5173 is in use). The console will display the exact URL.

*Note: Ensure the FTJUB Backend Service is running and accessible as expected for full application functionality.*

### Running Tests

To execute the unit and integration tests for the frontend:

```bash
npm test
```


### Building for Production

To create an optimized production build of the application:

```bash
npm run build
```


The compiled assets will be generated in the `dist/` directory.
