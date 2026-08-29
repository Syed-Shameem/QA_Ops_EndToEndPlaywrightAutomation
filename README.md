# QA Ops End-to-End Playwright Automation

## 📌 Project Overview

This project is an **End-to-End (E2E) test automation framework** built using **Playwright with TypeScript**. It follows the **Page Object Model (POM)** design pattern and supports **data-driven testing using JSON test data**.

The framework is integrated with **GitHub Actions** for CI/CD and **Azure Playwright Cloud** for scalable cloud-based test execution.

## 🛠️ Tech Stack

- **Playwright**
- **TypeScript**
- **Page Object Model (POM)**
- **JSON Data-Driven Testing**
- **Git & GitHub**
- **GitHub Actions**
- **Azure Playwright Cloud**
- **Cucumber / Gherkin** (where applicable)
- **HTML Test Reporting**

## 🏗️ Framework Architecture

```text
QA_Ops_EndToEndPlaywrightAutomation
│
├── .github/
│   └── workflows/
│       └── playwright.yml
│
├── fixtures/
│   └── Custom Playwright fixtures
│
├── pageObjects/
│   └── Page Object classes
│
├── src/
│   └── Framework support / utilities
│
├── testData/
│   └── JSON test data
│
├── tests/
│   ├── EndToEndAutomation/
│   └── QA_Ops_Playwright/
│
├── .gitignore
├── cucumber.js
├── package.json
└── README.md
```

## 🎯 Key Features

### 1. End-to-End Automation

Automates complete application workflows from login through business-critical user journeys and validations.

### 2. Page Object Model

Application pages are maintained as reusable Page Object classes. This improves:

- Maintainability
- Reusability
- Readability
- Locator management

### 3. Data-Driven Testing

Test data is separated from test logic and maintained in **JSON files**.

This allows the same test scenario to execute with multiple sets of test data without changing the automation code.

### 4. GitHub Actions CI/CD

The framework is integrated with GitHub Actions to automatically execute tests when code is:

- Pushed to GitHub
- Updated through a Pull Request
- Merged into the main branch

### 5. Azure Cloud Execution

Playwright tests can be executed in the **Azure-hosted Playwright environment**, allowing tests to run in the cloud and support scalable/parallel execution.

### 6. Reporting

Playwright test execution generates an HTML report that can be reviewed after execution.

## 🔄 CI/CD Workflow

```text
Developer
   ↓
Create Feature Branch
   ↓
Implement / Update Tests
   ↓
Git Add → Commit → Push
   ↓
Create Pull Request
   ↓
GitHub Actions Triggered
   ↓
Azure Playwright Cloud
   ↓
Execute E2E Tests
   ↓
Generate Test Results / Report
   ↓
PASS → Code Review → Merge to Main
FAIL → Fix → Push Again
```

## 🚀 Local Test Execution

Install dependencies:

```bash
npm install
```

Install Playwright browsers:

```bash
npx playwright install
```

Run all Playwright tests:

```bash
npx playwright test
```

Run tests using a specific configuration:

```bash
npx playwright test --config=playwright.config.ts
```

Run tests with multiple workers:

```bash
npx playwright test --workers=4
```

Open the HTML report:

```bash
npx playwright show-report
```

## ☁️ Azure Cloud Execution

The framework supports remote Playwright execution through Azure.

The cloud execution flow is:

```text
Local / GitHub Repository
        ↓
GitHub Actions
        ↓
Azure Authentication
        ↓
Playwright Cloud Service
        ↓
Parallel Browser Execution
        ↓
Test Results
```

Required cloud configuration and secrets should be stored securely in **GitHub Secrets** rather than committed to the repository.

## 🔀 Git Branching Strategy

Development work is performed on feature/fix branches instead of directly modifying `main`.

Example:

```bash
git checkout main
git pull origin main

git checkout -b feature/new-test

git add .
git commit -m "Add new E2E automation test"

git push -u origin feature/new-test
```

A Pull Request is then created to merge the changes into `main`.

## 🛡️ Pull Request Quality Gate

GitHub Actions can be configured as a required status check before merging.

```text
Pull Request
     ↓
GitHub Actions
     ↓
Run Automation Tests
     ↓
Tests PASS ──→ Merge Allowed
     │
Tests FAIL
     ↓
Merge Blocked
```

This prevents unstable or broken automation changes from being merged into the main branch.

## 📊 QA Ops Approach

This project demonstrates a complete **QA Ops automation workflow** by combining:

- Test automation
- Page Object Model
- Data-driven testing
- Version control
- CI/CD
- Cloud execution
- Parallel execution
- Automated test reporting
- Pull Request validation
- Quality gates

## 🎯 Benefits

- Reduces repetitive manual testing
- Improves regression coverage
- Provides reusable automation components
- Supports multiple test data sets
- Enables automated CI/CD execution
- Enables cloud-based test execution
- Helps identify failures before merging code
- Improves overall automation framework stability

## 👨‍💻 Author

**Syed Mohammed Arshad Shameem A K**

QA Automation Engineer | Playwright | TypeScript | Selenium | API Testing | CI/CD | Azure
