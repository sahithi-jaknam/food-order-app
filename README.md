# food-order-app
Food-order-app is an app to create website for food deliveries

It has two parts:

- **backend/**: a REST API built with Spring Boot 3 (Java 17, Maven, H2 in-memory database)
- **frontend/**: a React app built with Vite that shows the menu

## Requirements

- Java 17 or newer
- Node.js 20 or newer (includes npm)
- Maven is **not** required: the backend includes the Maven wrapper (`mvnw`)
## 1. Run the backend

```bash
cd backend
./mvnw spring-boot:run        # Windows (cmd / PowerShell): mvnw.cmd spring-boot:run
```

The API starts on http://localhost:8080. Check it in your browser:

- http://localhost:8080/api/menu: the menu as JSON (8 sample items are added on startup)
- http://localhost:8080/h2-console: database console (JDBC URL `jdbc:h2:mem:fooddb`, user `sa`, no password)

The database lives in memory, so it resets every time the backend restarts.

## 2. Run the frontend

Open a second terminal:

```bash
cd frontend
npm install     # only needed the first time
npm run dev
```

Open http://localhost:5173 to see the menu. The backend must be running, or the page shows an error message.

## Build for production

```bash
cd backend && ./mvnw clean package      # creates backend/target/backend-0.0.1-SNAPSHOT.jar
cd frontend && npm run build            # creates frontend/dist/
```

Run the built backend with `java -jar target/backend-0.0.1-SNAPSHOT.jar`.

## API

| Method | URL | Description |
|---|---|---|
| GET | `/api/menu` | List all menu items (`id`, `name`, `price`, `category`, `available`) |
