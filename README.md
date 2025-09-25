# Bridging Water Gaps

A simple web project that highlights **common water challenges** in communities and provides **practical solutions**.  
It also allows users to **submit their own water challenges and suggestions**, which are saved using a **local JSON server**.

---

## Features
Display of common water problems with images

Display of solutions to these problems

Form submission for user contributions

Interactive problem boxes with click effects

Real-time data saving to JSON database

---

## language used
- **HTML* – Structure
- **CSS** – Styling
- **JavaScript (ES6)** – interactivity
- **JSON Server** – Fake REST API to save and fetch data

---


### Prerequisites
- Node.js installed on your system

### Step 1: Install json-server
```bash
npm install -g json-server
json-server --watch db.json --port 3000
