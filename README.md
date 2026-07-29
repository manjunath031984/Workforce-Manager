# Employee Management REST API

A Spring Boot REST API for managing employee records using Spring Boot, Spring Data JPA, Hibernate, and MySQL. This project demonstrates CRUD (Create, Read, Update, Delete) operations, DTO implementation, layered architecture, exception handling, and RESTful API development.

---

# Table of Contents

1. Project Overview
2. Features
3. Technology Stack
4. Project Structure
5. Prerequisites
6. Create Spring Boot Project
7. Project Dependencies
8. Configure MySQL Database
9. Database Schema
10. Project Configuration
11. Entity Class
12. DTO Class
13. Repository Layer
14. Service Layer
15. Controller Layer
16. Exception Handling
17. REST API Endpoints
18. Postman Examples
19. Running the Application
20. Testing APIs
21. Common Errors and Solutions
22. Future Enhancements

---

# Project Overview

The Employee Management REST API provides REST endpoints for managing employee information.

Each employee contains:

* Employee Name
* Department
* Salary

The application follows a layered architecture:

```
Client
   │
   ▼
Controller
   │
   ▼
Service
   │
   ▼
Repository
   │
   ▼
MySQL Database
```

---

# Features

* Spring Boot REST API
* CRUD Operations
* MySQL Database
* Spring Data JPA
* Hibernate ORM
* DTO Pattern
* Exception Handling
* Validation Ready
* RESTful Design
* JSON Request & Response
* Easy Postman Testing

---

# Technology Stack

| Technology      | Version |
| --------------- | ------- |
| Java            | 21      |
| Spring Boot     | 3.x     |
| Spring Data JPA | Latest  |
| Hibernate       | Latest  |
| Maven           | Latest  |
| MySQL           | 8.x     |
| IntelliJ IDEA   | 2025    |
| Postman         | Latest  |

---

# Project Structure

```
employee-api
│
├── src
│   ├── main
│   │   ├── java
│   │   │
│   │   └── com
│   │       └── example
│   │           └── employee_api
│   │
│   │               ├── controller
│   │               │      EmployeeController.java
│   │               │
│   │               ├── dto
│   │               │      EmployeeDTO.java
│   │               │
│   │               ├── entity
│   │               │      Employee.java
│   │               │
│   │               ├── repository
│   │               │      EmployeeRepository.java
│   │               │
│   │               ├── service
│   │               │      EmployeeService.java
│   │               │
│   │               ├── service
│   │               │      impl
│   │               │          EmployeeServiceImpl.java
│   │               │
│   │               ├── exception
│   │               │      GlobalExceptionHandler.java
│   │               │
│   │               └── EmployeeApiApplication.java
│   │
│   └── resources
│           application.properties
│
├── pom.xml
└── README.md
```

---

# Prerequisites

Install the following software before running the project.

* Java 21
* Maven
* MySQL Server
* IntelliJ IDEA
* Postman
* Git

Verify installations

```
java --version
```

```
mvn -version
```

```
mysql --version
```

---

# Create Spring Boot Project

Use Spring Initializr.

Project:

```
Maven
```

Language

```
Java
```

Spring Boot

```
3.x
```

Packaging

```
Jar
```

Java Version

```
21
```

---

# Dependencies

* Spring Web
* Spring Data JPA
* MySQL Driver
* Lombok

---

# Configure MySQL

Create database

```sql
CREATE DATABASE employee_db;
```

Use database

```sql
USE employee_db;
```

---

# application.properties

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/employee_db
spring.datasource.username=root
spring.datasource.password=your_password

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.format_sql=true

server.port=8080
```

---

# Employee Table

```
employee
```

| Column     | Type    |
| ---------- | ------- |
| id         | BIGINT  |
| name       | VARCHAR |
| department | VARCHAR |
| salary     | DOUBLE  |

---

# Entity

```
Employee
```

Fields

* id
* name
* department
* salary

---

# DTO

```
EmployeeDTO
```

Fields

* name
* department
* salary

---

# Repository

```
EmployeeRepository
```

Extends

```
JpaRepository<Employee, Long>
```

---

# Service Layer

Responsibilities

* Create Employee
* Get All Employees
* Get Employee By ID
* Update Employee
* Delete Employee

---

# Controller Layer

Base URL

```
/api/employees
```

---

# REST API Endpoints

## Create Employee

```
POST /api/employees
```

Request

```json
{
    "name": "John Doe",
    "department": "IT",
    "salary": 75000
}
```

Response

```json
{
    "id": 1,
    "name": "John Doe",
    "department": "IT",
    "salary": 75000
}
```

---

## Get All Employees

```
GET /api/employees
```

Response

```json
[
    {
        "id":1,
        "name":"John Doe",
        "department":"IT",
        "salary":75000
    }
]
```

---

## Get Employee By ID

```
GET /api/employees/1
```

---

## Update Employee

```
PUT /api/employees/1
```

Request

```json
{
    "name":"John Updated",
    "department":"Cloud",
    "salary":90000
}
```

---

## Delete Employee

```
DELETE /api/employees/1
```

---

# Bulk Insert (Recommended Enhancement)

Current implementation supports creating one employee at a time.

Example request accepted by the current endpoint:

```json
{
    "name":"John Doe",
    "department":"IT",
    "salary":75000
}
```

If you send:

```json
[
    {
        "name":"John",
        "department":"IT",
        "salary":75000
    },
    {
        "name":"Alice",
        "department":"HR",
        "salary":65000
    }
]
```

you will receive:

```
Cannot deserialize value of type
EmployeeDTO
from Array value
(JsonToken.START_ARRAY)
```

Reason:

The controller accepts:

```java
@PostMapping
public Employee createEmployee(@RequestBody EmployeeDTO employeeDTO)
```

To support bulk insertion, create a new endpoint:

```
POST /api/employees/bulk
```

Controller

```java
@PostMapping("/bulk")
public List<Employee> createEmployees(@RequestBody List<EmployeeDTO> employeeDTOs)
```

Service

```java
public List<Employee> createEmployees(List<EmployeeDTO> employeeDTOs)
```

Then the JSON array will work correctly.

---

# Testing with Postman

## POST

```
http://localhost:8080/api/employees
```

Body

```
raw
```

```
JSON
```

---

## GET

```
http://localhost:8080/api/employees
```

---

## PUT

```
http://localhost:8080/api/employees/1
```

---

## DELETE

```
http://localhost:8080/api/employees/1
```

---

# Run the Application

Clone repository

```
git clone https://github.com/your-username/employee-api.git
```

Navigate

```
cd employee-api
```

Build

```
mvn clean install
```

Run

```
mvn spring-boot:run
```

Application starts on

```
http://localhost:8080
```

---

# Common Errors

## 1. JSON Parse Error

```
Cannot deserialize value of type EmployeeDTO from Array value
```

Solution

Send a single JSON object or create a bulk endpoint.

---

## 2. MySQL Connection Failed

Verify

* MySQL running
* Username
* Password
* Port 3306

---

## 3. Port Already in Use

Change

```
server.port=8081
```

or stop the application using port 8080.

---

## 4. Table Not Created

Verify

```
spring.jpa.hibernate.ddl-auto=update
```

---

## 5. Entity Not Found

Ensure the requested employee ID exists before updating or deleting.

---

# Future Enhancements

* Bean Validation
* Swagger/OpenAPI Documentation
* Logging
* Pagination
* Sorting
* Filtering
* Search APIs
* Bulk CRUD Operations
* Spring Security
* JWT Authentication
* Docker
* Docker Compose
* Kubernetes Deployment
* CI/CD using Jenkins
* GitHub Actions
* Unit Testing
* Integration Testing
* SonarQube
* JaCoCo
* OpenTelemetry
* Prometheus
* Grafana
* AWS Deployment
* GCP Deployment

---

# Author

Developer: DevOps

Project:

Employee Management REST API using Spring Boot and MySQL

Version:

1.0.0
