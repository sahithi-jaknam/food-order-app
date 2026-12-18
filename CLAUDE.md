# CLAUDE.md

A beginner-friendly food ordering app. The code is meant to be easy to read and learn from.

## Structure

```
food-order-app/
├── backend/                     Spring Boot 3, Java 17, Maven (use ./mvnw)
│   └── src/main/java/com/foodorder/
│       ├── FoodOrderApplication.java   app entry point
│       ├── model/          JPA entities (MenuItem)
│       ├── repository/     Spring Data JPA interfaces (MenuItemRepository)
│       ├── service/        business logic (MenuService)
│       ├── controller/     REST endpoints under /api (MenuController)
│       └── config/         CORS (WebConfig) and sample data (DataSeeder)
└── frontend/                    React + Vite
    └── src/
        ├── api/            axios calls to the backend (menuApi.js)
        ├── pages/          one component per page (MenuPage.jsx)
        ├── App.jsx         routes (react-router-dom)
        └── main.jsx        React entry point
```

## How it fits together

- Backend runs on http://localhost:8080, frontend on http://localhost:5173.
- Request flow: `controller` -> `service` -> `repository` -> H2 database.
  Controllers never use repositories directly.
- The database is H2 in memory: it is recreated and re-seeded by `DataSeeder` on every start.
- CORS allows only `http://localhost:5173` (see `config/WebConfig.java`).
- Frontend components never call axios directly; they use functions from `src/api/`.

## Commands

| What | Command |
|---|---|
| Run backend | `cd backend && ./mvnw spring-boot:run` (Windows: `mvnw.cmd spring-boot:run`) |
| Build backend | `cd backend && ./mvnw clean package` |
| Run frontend | `cd frontend && npm install && npm run dev` |
| Build frontend | `cd frontend && npm run build` |
| Lint frontend | `cd frontend && npm run lint` |

## Conventions

- **Keep code simple.** Prefer plain, obvious code over clever abstractions. This is a learning project.
- **Add comments** that explain what a class, method or component does and why, in simple words.
- Backend: use Lombok (`@Data`, `@RequiredArgsConstructor`) instead of writing getters, setters and constructors by hand. Use constructor injection (final fields), not `@Autowired` on fields.
- Backend: new endpoints go under `/api/...`, in a controller in `controller/`, with logic in a service.
- Frontend: function components with hooks (`useState`, `useEffect`). Add a new page in `pages/` and a `<Route>` for it in `App.jsx`.
- Frontend: put API calls in `src/api/`, and show loading and error states on each page.
- Plain CSS in `App.css` / `index.css`; no UI library.
- The user commits to git themselves: do not run git commands unless asked.
