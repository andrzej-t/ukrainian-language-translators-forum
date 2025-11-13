# Ukrainian Language Translators Forum (FTJU)

This repository hosts the full-stack application for the Ukrainian Language Translators Forum. The project is designed to provide a dedicated platform for translators and interpreters, facilitating communication, resource sharing, and community building.

The application is composed of two main modules:
*   **`ftjub`**: The backend service, built with Java and Spring.
*   **`ftjuf`**: The frontend application, built with React.

---

# FTJUB Backend Service

This repository contains the backend service for the Ukrainian Language Translators Forum (FTJUB) application. It provides the core API functionalities, data management, and business logic for the platform.

## Technologies Used

*   **Language:** Java 21
*   **Frameworks:** Jakarta EE, Spring MVC, Spring Data JPA
*   **Build Tool:** Apache Maven
*   **Database:** Configurable (e.g., MySQL via Docker, H2 for development)
*   **Other:** Lombok, Project Reactor (for reactive programming where applicable)

## Getting Started

Follow these instructions to set up and run the FTJUB backend service locally.

### Prerequisites

*   Java Development Kit (JDK) 21
*   Apache Maven 3.x
*   Docker and Docker Compose (if using containerized database/services)

### Running the Backend

The backend service is configured to load sensitive and environment-specific settings primarily through environment variables. This ensures flexibility and security across different deployment environments.

#### 1. Start Dependent Services

Navigate to the `ftjub` directory and execute:

```bash
sudo docker-compose up -d
```
This will start services like a MySQL database and a MailDev container in detached mode, as commonly configured for development.

#### 2. Build the Project

Navigate to the `ftjub` directory and build the project using Maven:

```bash
mvn clean install
```

This command will compile the code, run tests, and package the application into an executable JAR file in the `target/` directory.

#### 3. Configure Environment Variables

Before running the application, you **must** set the necessary environment variables. These variables override default configurations and are crucial for connecting to databases, mail services, and securing the application.

**Key Environment Variables:**

```
        DB_PASS=Pass123;

        DB_URL=jdbc:mysql://localhost:3306/ftju_db;

        DB_USER=ftju_admin;

        FTJU_DOMAIN=http://localhost:8080;

        JWT_SECRET=TestJwtSecret123;

        MAIL_PASSWORD=Pass123;

        MAIL_USERNAME=ftju@test.com
```

#### 4. Run the Executable JAR

After ensuring all necessary environment variables are set, run the application using the generated JAR file:

```bash
java -jar target/ftjub-0.0.1-SNAPSHOT.jar
```

The application will start on the port defined by `SERVER_PORT` (defaulting to 8080).

### Testing and API Access

*   **API Documentation:** Once the backend is running, the OpenAPI (Swagger UI) documentation is available at `http://localhost:8080/swagger-ui.html`.
*   **Postman Collection:** A Postman collection for testing the API is located in the project root: `FTJU_B.postman_collection.json`.
*   **Test Credentials:**
    *   **Login:** `ftju@test.com`
    *   **Password:** `Pass123`
*   **Local Mailbox:** If a local mail server is running via `docker-compose`, you can access its UI at `http://localhost:1080` to view outgoing emails.

---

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
