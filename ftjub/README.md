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
