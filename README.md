# Toy Robot Game – Backend (TypeScript Implementation)

[![CI](https://github.com/denisenavarro/toyrobot-mottmacdonald/actions/workflows/ci.yml/badge.svg)](https://github.com/denisenavarro/toyrobot-mottmacdonald/actions)

This repository contains a **production-ready implementation** of the *Toy Robot Game* test.  
It has been developed in **TypeScript (Node.js)** with a clean modular structure, complete unit test coverage, and an automated GitHub Actions CI pipeline.

---

## Overview

The Toy Robot simulation runs on a 5×5 board.  
A single robot can be placed, moved, rotated, or reported based on user commands.  
Walls can also be added to block movement.  
The robot wraps to the opposite side when moving beyond an edge.

---

## Features

- 5×5 board with wrapping on all edges  
- Walls block movement  
- Commands: `PLACE_ROBOT`, `PLACE_WALL`, `MOVE`, `LEFT`, `RIGHT`, `REPORT`, `EXIT`  
- Invalid inputs gracefully ignored  
- Interactive CLI (standard input)  
- Jest test suite (13 tests – 100% behavioral coverage)  
- Automated build & test workflow with **GitHub Actions**

---

## Setup & Run Locally

### Step 1: Clone the repository
```bash
git clone https://github.com/denisenavarro/toyrobot-mottmacdonald.git
cd toyrobot-mottmacdonald
```

### Step 2: Install Node.js
Download from [https://nodejs.org](https://nodejs.org).

Check installation:
```bash
node -v
npm -v
```

### Step 3: Install dependencies
```bash
npm i
```

### Step 4: Run in development mode
```bash
npm run start:dev
```

This runs the interactive CLI directly from TypeScript.

### Step 5: Build & run production version
```bash
npm run build
npm start
```

---

## Step 6: Run Tests

To execute all Jest unit tests:
```bash
npm test
```
---

## Continuous Integration (CI)

Every push to the `main` branch triggers a **GitHub Actions** workflow that:

1. Installs dependencies  
2. Builds the TypeScript project  
3. Runs all Jest tests  

If everything passes, the commit is marked with a green checkmark in GitHub.  
You can view the live workflow here:  
--> [CI Workflow](https://github.com/denisenavarro/toyrobot-mottmacdonald/actions)

**Developed by:** [Denise Navarro](https://github.com/denisenavarro)  

---
