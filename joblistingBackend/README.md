# Job Listing Backend

Spring Boot + MongoDB backend for the Job Listing project. This is the main working part of the application: it stores job posts, exposes REST APIs, and supports text search through MongoDB Atlas Search.

## Current Scope

- Create a job post
- Fetch all job posts
- Search job posts by profile, description, and skills
- Sort search results by experience
- Open Swagger UI for quick API testing

## Tech Stack

- Java 21
- Spring Boot 3.3.5
- Spring Web
- Spring Data MongoDB
- MongoDB Atlas
- Springdoc OpenAPI / Swagger UI

## Project Structure

- `src/main/java/com/telusko/joblisting/PostController.java` - REST endpoints
- `src/main/java/com/telusko/joblisting/model/Post.java` - MongoDB document model
- `src/main/java/com/telusko/joblisting/repo/PostRepository.java` - basic Mongo repository
- `src/main/java/com/telusko/joblisting/repo/SearchRepository.java` - custom search contract
- `src/main/java/com/telusko/joblisting/repo/SearchImplementation.java` - Atlas Search aggregation logic
- `src/main/resources/application.properties` - MongoDB connection settings

## Data Model

Each job post contains:

- `profile` - job title / role
- `desc` - description
- `exp` - required years of experience
- `techs` - list of skills / technologies

Example payload:

```json
{
  "profile": "Backend Developer",
  "desc": "Build REST APIs using Spring Boot and MongoDB.",
  "exp": 2,
  "techs": ["Java", "Spring Boot", "MongoDB"]
}
```

## API Endpoints

- `GET /` - redirects to Swagger UI
- `GET /allPosts` - returns all job posts
- `GET /posts/{text}` - full-text search using Atlas Search
- `POST /post` - creates a job post

Swagger UI:

- `http://localhost:8080/swagger-ui/index.html`

## Search Behavior

The custom search implementation uses MongoDB Atlas Search and checks these fields:

- `profile`
- `desc`
- `techs`

Results are sorted by `exp` in ascending order.

Important:

- The current code expects an Atlas Search index named `default`.
- The search implementation currently uses database name `telusko` directly in code.
- The collection name is `JobPost`.

If you rename the database, update both:

- `src/main/resources/application.properties`
- `src/main/java/com/telusko/joblisting/repo/SearchImplementation.java`

## Local Run

1. Open this folder:
   `cd joblistingBackend`
2. Update `src/main/resources/application.properties` with your MongoDB Atlas connection string.
3. Make sure the `telusko` database and `JobPost` collection are available.
4. Create an Atlas Search index on the job-post collection so `/posts/{text}` can work.
5. Start the backend:
   `./mvnw spring-boot:run`
6. Open Swagger UI:
   `http://localhost:8080/swagger-ui/index.html`

## Notes

- CORS is enabled for `http://localhost:3000` so the React app can call this API locally.
- The code is beginner-friendly in structure: controller, model, repository, and custom search logic are kept separate.
- Current backend coverage is focused on create, list, and search. Update/delete operations and authentication are not implemented yet.
- A starter Spring Boot test class exists, but `pom.xml` does not currently include the Spring Boot test dependency, so `./mvnw test` will fail until test support is added.


## Learned and Grasped the concept : Telusko 