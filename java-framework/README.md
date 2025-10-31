
# Java Framework (Selenium + Cucumber)

## Overview
This sample Java framework demonstrates:
- Selenium WebDriver tests
- BDD using Cucumber/Gherkin
- Maven build
- Integration points for Jenkins and ALM Octane
- Dockerfile for running tests in containerized environment

## Quick start (local)
1. Install JDK 11+ and Maven.
2. Run `mvn test` from `java-framework/`

## Running in Docker
From repository root:
```
docker build -t java-test-runner ./java-framework
docker run --rm java-test-runner
```

## Notes
- The sample uses WebDriverManager to download drivers at runtime for local convenience.
- For CI, prefer connecting to a Selenium Grid (see docker-compose.yml).
