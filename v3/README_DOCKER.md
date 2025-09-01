# Docker Instructions

## Backend (Spring Boot)

1. Build the JAR file:
   ```sh
   cd backend/pfa
   ./mvnw clean package
   ```
   (or use `mvnw.cmd` on Windows)

2. Build the Docker image:
   ```sh
   docker build -t spring-backend .
   ```

3. Run the backend container:
   ```sh
   docker run -p 7000:7000 spring-backend
   ```

---

## Frontend (Angular)

1. Build the Docker image:
   ```sh
   cd inventaire
   docker build -t angular-frontend .
   ```

2. Run the frontend container:
   ```sh
   docker run -p 80:80 angular-frontend
   ```

---

## Docker Compose (optional)

Create a `docker-compose.yml` to run both services together:

```yaml
version: '3.8'
services:
  backend:
    build: ./backend/pfa
    ports:
      - "7000:7000"
  frontend:
    build: ./inventaire
    ports:
      - "80:80"
```

Run both:
```sh
docker-compose up --build
```

---

## Useful Commands
- List containers: `docker ps`
- Stop container: `docker stop <container_id>`
- Remove container: `docker rm <container_id>`
- Remove image: `docker rmi <image_id>`
