
# WebdriverIO Framework (Cucumber)

## Overview
This sample WebdriverIO framework demonstrates:
- WebdriverIO with Cucumber (BDD)
- Sample feature files and step definitions
- Dockerfile for containerised test runs
- Jenkinsfile for pipeline integration

## Quick start (local)
1. Install Node 16+ and npm.
2. From `webdriverio-framework/` run:
   - `npm ci`
   - `npx wdio run wdio.conf.js`

## Docker
```
docker build -t wdio-runner ./webdriverio-framework
docker run --rm wdio-runner
```
