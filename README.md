# automation-playwright-e2e-api

[![Playwright Tests](https://github.com/projectgithubrepository/automation-playwright-e2e-api/actions/workflows/playwright.yml/badge.svg)](https://github.com/projectgithubrepository/automation-playwright-e2e-api/actions/workflows/playwright.yml)

E2E (End-to-End) and RESTful API Test Automation project using Playwright and JavaScript/Node.js. Features Page Object Model and CI/CD integration with GitHub Actions.

## 💻 Technologies and Concepts Applied

| Category | Technology / Concept | Description |
| :--- | :--- | :--- |
| **E2E/API Framework** | **Playwright** (JavaScript/Node.js) | Used for fast, parallel, and multi-browser testing. |
| **Design Pattern** | **Page Object Model (POM)** | Organizing test code into reusable classes and methods for better maintainability. |
| **QA Best Practices** | Stable Selectors (`data-test`) | Usage of robust selectors resilient to front-end changes. |
| **Continuous Integration** | **GitHub Actions (CI/CD)** | Automation pipeline that executes tests automatically on every code push. |
| **Debugging & Logs** | **Trace Viewer** | Generation of debug artifacts (Traces, Screenshots, and Videos) for failure analysis. |

## 🧪 Automated Scenarios

The repository covers two main types of automation:

### 1. End-to-End (E2E) Tests - Sauce Demo

Implementation of a complete **CRUD (Create, Read, Update, Delete)** flow in a Web application:

* **Login & Navigation:** Successful and failed login attempts.
* **Add Item (C):** Adding products to the shopping cart.
* **Complete Checkout (R/U/D):** Filling checkout information and validating the success message.
* **Files:** `tests/login.spec.js` and `tests/checkout.spec.js`.

### 2. API Tests (CRUD)

RESTful API tests demonstrating contract and functionality validation on endpoints, utilizing Playwright's native `request` module.

* **GET (Read):** Fetching data and validating the *status code* and the *response schema*.
* **POST (Create):** Creating a new resource and validating the *201 status code*.
* **PUT/DELETE (Update/Delete):** Updating and deleting resources.
* **File:** `services/api.spec.js`.

## 🛠️ How to Run Locally

Ensure you have Node.js installed.

1.  **Install dependencies:**
    ```bash
    npm install
    ```
2.  **Install Playwright browsers:**
    ```bash
    npx playwright install
    ```
3.  **Run all E2E and API tests:**
    ```bash
    npx playwright test
    ```
4.  **Open the HTML Report:**
    ```bash
    npx playwright show-report
    ```