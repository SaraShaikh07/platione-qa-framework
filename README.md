# Platione QA Automation Framework

## Overview

This project is my approach to designing an initial QA Automation Framework for the Platione Sales Assist platform.

The objective of this framework is not to provide complete automation coverage, but to create a reusable foundation that future QA engineers can build upon. The framework focuses on test data management, data seeding, API automation, UI automation, reusable utilities, and environment configuration.

The framework is built using:

- Playwright
- TypeScript
- Faker.js
- Dotenv

---

## Design Decisions

Since this is an initial framework design assignment, I focused on creating a clean and maintainable structure rather than implementing a large number of tests.

My approach was to separate responsibilities into different layers:

- Test Data Layer
- Seeder Layer
- API Automation Layer
- UI Automation Layer
- Utility Layer
- Test Layer

This makes the framework easier to understand, maintain, and extend as the number of tests increases.

---

## Folder Structure

```text
PLATIONE-QA-FRAMEWORK
│
├── .github
├── api
├── components
├── configs
├── pages
├── seeders
├── test-data
├── tests
├── utils
│
├── playwright.config.ts
├── package.json
└── README.md
```

### api

This folder contains reusable API automation components.

I separated API functionality into:

- Clients
- Builders
- Assertions
- Validators

This helps avoid duplication and keeps API-related logic organized.

### pages

This folder contains Page Objects used for UI automation.

Examples:

- LoginPage
- DashboardPage
- ContactsPage
- ActionsPage

Each page represents a screen in the application.

### components

This folder contains reusable UI components.

Examples:

- Header
- Sidebar
- ContactForm

The purpose is to avoid repeating common UI logic across multiple pages.

### test-data

This folder contains test data factories and business scenarios.

### seeders

This folder contains API seeders and database seeders used to prepare data before test execution.

### tests

This folder contains API and UI test examples.

### utils

This folder contains reusable helper classes such as:

- Authentication helper
- Database utility
- Screenshot helper
- Logger
- Environment utility

---

## Test Data Management

One of the main goals of this framework was to create reusable test data.

### Factories

I created factories for generating common business entities such as:

- Contact
- Lead
- Action
- Interaction

Factories make it easy to generate realistic test data while still allowing customization when required.

### Scenarios

I also created scenario builders for business-specific situations such as:

- Hot Lead
- Cold Lead
- Duplicate Contact

These scenarios represent realistic use cases that may be used during testing.

---

## API Seeder Design

I created a separate API seeder layer to demonstrate how test data could be created through application APIs.

Examples include:

- Create Contact
- Create Action
- Create Interaction
- Delete Contact

In a real project, these seeders would call actual backend APIs. For this assignment, simple mock implementations were used to demonstrate the design.

Benefits:

- Faster test setup
- Consistent test data
- Reduced manual preparation

---

## Database Seeder Design

I also created a database seeder layer to demonstrate how test data could be inserted directly into the database.

Examples include:

- Insert Contact
- Delete Contact

This approach can be useful when large amounts of test data need to be prepared quickly.

For this assignment, the implementation is intentionally simple because the actual database schema was not provided.

---

## API Automation Framework

The API automation layer was designed to be reusable and easy to maintain.

### API Clients

API Clients are responsible for communicating with application APIs.

Examples:

- BaseApiClient
- ContactClient

### Request Builders

Request Builders help create reusable request payloads and keep test code cleaner.

### Assertions

Assertions provide reusable API validation methods.

### Validators

Validators are used to verify API response structures and data.

---

## UI Automation Framework

For UI automation, I followed the Page Object Model (POM) approach.

### Page Objects

Each page object represents a screen in the application.

Examples:

- LoginPage
- DashboardPage
- ContactsPage
- ActionsPage

### Component Objects

Component objects represent reusable UI sections.

Examples:

- Header
- Sidebar
- ContactForm

This approach helps reduce duplication and improves maintainability.

---

## Utility Layer

I created a utility layer for commonly used functionality.

### Authentication Helper

Handles login-related operations.

### Database Utility

Provides database support methods.

### Screenshot Helper

Handles screenshot capture functionality.

### Logger

Provides centralized logging.

### Environment Utility

Provides access to environment-specific configurations.

---

## Environment Management

To support different environments, I added separate configuration files:

- qa.env
- staging.env
- prodlike.env

The idea is that the same tests can run against different environments without changing the test code.

This approach improves flexibility and supports real-world deployment workflows.

---

## Scaling Strategy

### If the project has 3 tests

A simple structure with reusable utilities is sufficient.

### If the project grows to 50 tests

I would continue reusing:

- Page Objects
- API Clients
- Factories
- Utilities

This would help reduce duplication and improve maintainability.

### If the project grows to 500 tests

I would introduce:

- Parallel execution
- Test tagging
- Advanced reporting
- CI/CD execution
- Additional reusable components
- Centralized test data management

This would help support larger teams and faster execution times.

---

## CI/CD Strategy

The project includes GitHub Actions support.

The workflow can:

- Run automatically on code changes
- Install dependencies
- Install Playwright browsers
- Execute tests
- Publish test reports

This helps ensure automated validation of the framework.

---

## Assumptions

The actual Platione APIs, database schema, and application screens were not available for this assignment.

Because of this, mock implementations were used where necessary to demonstrate the framework structure and design approach.

The focus of this submission is framework architecture, maintainability, and scalability rather than complete test implementation.

---

## Future Improvements

If this framework were used in a real project, I would consider adding:

- Allure Reporting
- Docker Support
- API Contract Testing
- Visual Testing
- Performance Smoke Tests
- Test Execution Dashboard

---

## Conclusion

The goal of this framework is to provide a simple but scalable starting point for QA automation within Platione Sales Assist.

The design focuses on reusable test data, maintainable automation architecture, clear separation of responsibilities, and support for future growth as the number of tests increases.