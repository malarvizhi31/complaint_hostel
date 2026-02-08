# Hostel / College Complaint Management System

A full-stack complaint management system with **HTML, CSS, JavaScript** frontend and **Java Spring Boot** backend using **MongoDB**.

## What’s included

- **Complaint Portal** (`complaint-portal.html`) – Students/residents submit name, email, and complaint.
- **Admin Portal** (`admin-portal.html`) – Admin sees all complaints in a table with a **Solved / Review** toggle (like an on/off button) per row.

## Prerequisites

- **Java 17+**
- **Maven**
- **MongoDB** (local on `localhost:27017` or MongoDB Atlas)

## Setup

### 1. MongoDB

- **Local:** Install and start MongoDB. Default connection: `mongodb://localhost:27017`.
- **Atlas:** In `src/main/resources/application.properties`, set:
  ```properties
  spring.data.mongodb.uri=mongodb+srv://USER:PASSWORD@cluster.mongodb.net/complaint_db
  ```

### 2. Run the application

```bash
mvn spring-boot:run
```

Server runs at **http://localhost:8080**.

### 3. Open in browser

- **Complaint form:** http://localhost:8080/complaint-portal.html  
- **Admin table:** http://localhost:8080/admin-portal.html  
- **Home:** http://localhost:8080/

## API (for reference)

| Method | URL | Description |
|--------|-----|-------------|
| POST | `/api/complaints` | Submit complaint (body: `name`, `email`, `complaintText`) |
| GET | `/api/complaints` | Get all complaints (for admin) |
| PATCH | `/api/complaints/{id}/status` | Toggle solved status (Review ↔ Solved) |

## Toggle behavior

In the admin table, the **Solved / Review** column has a toggle button (like WiFi on/off):

- **Off (gray)** = Under Review  
- **On (green)** = Solved  

Click the button to switch between the two states.
