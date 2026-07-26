# 🎓 Student Management System — Full-Stack Application

A production-ready Full-Stack Student Management System built using **React.js**, **Java 21**, **Spring Boot 3**, **Spring Data JPA**, **PostgreSQL**, **Maven**, and **Axios**.

---

## 🏗️ Architecture Overview

```text
┌─────────────────────────────────────────────────────────────┐
│                 React.js Frontend (Vercel)                  │
│              (Components + Axios HTTP Client)               │
└──────────────────────────────┬──────────────────────────────┘
                               │ REST API Calls (JSON)
┌──────────────────────────────▼──────────────────────────────┐
│             Spring Boot Backend (Render.com)                │
│  Controller ➔ Service ➔ Repository ➔ DTO ➔ Exception Handler │
└──────────────────────────────┬──────────────────────────────┘
                               │ JDBC SQL Queries
┌──────────────────────────────▼──────────────────────────────┐
│               PostgreSQL Database (Neon.tech)               │
│                   (students table)                          │
└─────────────────────────────────────────────────────────────┘
```

---

## 📁 File Structure & Why Each File Exists

### ☕ Backend (`backend/`)

| File Path | Why It Exists & What It Does |
| :--- | :--- |
| **`StudentManagementApplication.java`** | **Entry Point**: Contains `main()` method and `@SpringBootApplication`. Starts embedded Tomcat server and Spring IoC container. |
| **`entity/Student.java`** | **Database Entity**: Represents `students` table in PostgreSQL. Uses `@Entity`, `@Id`, `@GeneratedValue`, and Lombok `@Data` to map fields (`id`, `name`, `email`, `phone`, `course`). |
| **`repository/StudentRepository.java`** | **Data Access Layer**: Interface extending `JpaRepository<Student, Long>`. Provides built-in SQL methods (`save`, `findAll`, `findById`, `deleteById`) without writing SQL. |
| **`dto/StudentDto.java`** | **Data Transfer Object**: Clean POJO used to pass data between React frontend and Spring Boot controller without exposing internal DB entity. |
| **`dto/StudentMapper.java`** | **Entity-DTO Mapper**: Utility class converting `Student` entity to `StudentDto` and vice versa. |
| **`service/StudentService.java`** | **Service Interface**: Declares business method contracts for all 5 CRUD operations. |
| **`service/impl/StudentServiceImpl.java`** | **Service Implementation**: Contains core business logic (`@Service`), email duplicate checks, and calls repository methods. |
| **`controller/StudentController.java`** | **REST Controller**: `@RestController` exposing 5 HTTP endpoints (`POST`, `GET`, `PUT`, `DELETE`) on `/api/students` with `@CrossOrigin`. |
| **`exception/ResourceNotFoundException.java`** | **Custom 404 Exception**: Thrown when student ID is not found in database. |
| **`exception/EmailAlreadyExistsException.java`**| **Custom 400 Exception**: Thrown when user attempts to create/update with duplicate email. |
| **`exception/ErrorDetails.java`** | **Error Response POJO**: Standardized JSON format sent to React when any error occurs. |
| **`exception/GlobalExceptionHandler.java`** | **Central Error Handler**: `@ControllerAdvice` intercepting all exceptions globally and returning clean HTTP responses. |
| **`resources/application.properties`** | **Configuration**: Configures server port (`8080`), PostgreSQL connection URL, credentials, and Hibernate DDL settings. |
| **`Dockerfile`** | **Docker Image**: Multi-stage build script used by cloud platforms (Render/Railway) to containerize Java 21 app. |

---

### ⚛️ Frontend (`frontend/`)

| File Path | Why It Exists & What It Does |
| :--- | :--- |
| **`services/StudentService.js`** | **Axios Service**: Handles all 5 HTTP REST API calls (`GET`, `POST`, `PUT`, `DELETE`) connecting to Spring Boot backend URL. |
| **`components/Header.jsx`** | **Header Component**: Top navigation bar displaying app branding and title. |
| **`components/StudentList.jsx`** | **Main Dashboard Component**: Renders interactive table of students with search filtering, edit modal triggers, and delete buttons. |
| **`components/StudentModal.jsx`** | **Modal Component**: Form modal used for both creating a new student and updating an existing student. |
| **`index.css`** | **Design System**: Custom CSS styling with dark mode aesthetics, glassmorphism, responsive grid, and gradient buttons. |
| **`App.jsx`** | **Main React Component**: Combines `Header` and `StudentList` components into main view. |
| **`vercel.json`** | **Vercel Routing**: Configures Single Page Application (SPA) rewrites for client-side routing on Vercel. |

---

## ⚡ How to Run Locally

### 1. Prerequisite: PostgreSQL Setup
Ensure PostgreSQL service is running and create the local database:
```bash
createdb student_db
```

### 2. Run Spring Boot Backend
```bash
cd backend
./mvnw spring-boot:run
```
*Backend runs at: `http://localhost:8080`*

### 3. Run React Frontend
Open a new terminal window:
```bash
cd frontend
npm run dev
```
*Frontend runs at: `http://localhost:5173`*

---

## 📊 Local Database Visualizer (DBeaver / TablePlus)

To view data in a visual table format (similar to MongoDB Compass):
1. Open **DBeaver** or **TablePlus**.
2. Create a new **PostgreSQL Connection**:
   - **Host**: `localhost`
   - **Port**: `5432`
   - **Database**: `student_db`
   - **User**: `kumargaurav`
   - **Password**: *(Leave blank)*
3. Navigate to: `student_db` ➔ `Schemas` ➔ `public` ➔ `Tables` ➔ `students` ➔ **Data Tab**.

---

## ☁️ Cloud Deployment Guide (100% Free)

### Step 1: PostgreSQL Database on Neon.tech
1. Go to [neon.tech](https://neon.tech) and create a free project: `student-management-db`.
2. Copy PostgreSQL connection string: `postgres://neondb_owner:password@ep-xyz.us-east-2.aws.neon.tech/neondb?sslmode=require`.

### Step 2: Spring Boot Backend on Render.com
1. Push project to GitHub repository.
2. Go to [render.com](https://render.com) ➔ **New Web Service** ➔ Select repository.
3. Select **Docker** environment and add Environment Variables:
   - `SPRING_DATASOURCE_URL` = `jdbc:postgresql://ep-xyz.us-east-2.aws.neon.tech/neondb?sslmode=require`
   - `SPRING_DATASOURCE_USERNAME` = `neondb_owner`
   - `SPRING_DATASOURCE_PASSWORD` = `your_neon_password`
4. Click **Deploy Web Service** to get your backend URL: `https://student-management-api.onrender.com`.

### Step 3: React Frontend on Vercel.com
1. Go to [vercel.com](https://vercel.com) ➔ Import repository ➔ Select `frontend` root directory.
2. Add Environment Variable:
   - `VITE_API_BASE_URL` = `https://student-management-api.onrender.com/api/students`
3. Click **Deploy** to get live frontend URL: `https://student-management.vercel.app`.
