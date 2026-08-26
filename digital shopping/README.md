# ⚡ Techno Fest 2026 - Event Registration & Management System

A modern, high-aesthetic web application for collegiate technical symposium registrations, digital QR badge generation, delegate lookup, and real-time organizer administration.

---

## 🌟 Key Features

### 1. 🎓 Student Registration & Event Selection
- **Rich Form Fields**: Student Name, College/University, Department, Academic Year (1st to Postgrad), Email, Phone, Event Multi-Selection, and optional Team Name.
- **7 Event Tracks**:
  1. 💻 **CodeSprint Championship** (Algorithmic Problem Solving)
  2. 🧠 **TechWhiz Battle Arena** (IT, AI & Tech Quiz)
  3. 📑 **InnovateX Paper Presentation** (Research & IEEE Presentations)
  4. 🐛 **BugHunter Elite** (Code Debugging & Optimization)
  5. 🎨 **WebCraft UI/UX Showcase** (Modern Responsive Web Design)
  6. ⚡ **24-Hour AI HackSprint** (Full Stack AI Prototype Sprint)
  7. 🎮 **CyberClash eSports** (Competitive LAN Gaming)
- **Instant Unique Registration ID**: Generated automatically in format `TF26-[EVENT]-[RANDOM]` (e.g. `TF26-COD-4912`).

### 2. 🎫 Digital E-Pass & ID Badge (with QR Code)
- Instant modal and print/PDF-ready delegate badge.
- Live standalone HTML5 Canvas QR code containing verified verification payload.
- Confetti celebration animation upon submission.

### 3. 🔍 "Find My Pass" Student Self-Service
- Students can search their existing registration anytime by Registration ID, Email, or Phone to re-view and re-print their badge.

### 4. 📊 Organizer / Admin Management Portal
- Passcode-protected access (Default passcode: `admin2026`).
- Real-time Analytics: Total Registrations, Checked-In Count, Pending Arrivals, and Unique Participating Colleges.
- Live dynamic event-wise distribution bar chart.
- Search & multi-filter table (Filter by event, status, or search query).
- Instant Check-in status toggle (`Pending` ↔ `Checked In`).
- Edit student records & Delete registration.
- One-click **Export to CSV** for registration sheets.
- Demo data reset button.

---

## 🚀 How to Run Locally

### Option A: Open directly in any Web Browser
Simply double-click `index.html` or right-click and choose **Open with Chrome / Edge / Firefox**.

### Option B: Run with the built-in Node server
```bash
node server.js
```
Then open `http://localhost:3000` in your web browser.

---

## 📂 Project Structure
```
c:\digital shopping\
│── index.html              # Main Single-Page Web Application
│── server.js               # Lightweight Node.js local HTTP server
│── idea.txt                # Original project concept & requirements
│── css\
│   └── styles.css          # Cyber-glass design system & responsive styling
└── js\
    ├── app.js              # Application state, validation, ID generation, admin logic
    ├── events-data.js      # Fest event details, rules, schedules & seed database
    ├── qrcode.min.js       # Lightweight standalone QR code generator
    └── confetti.js         # Canvas confetti burst animation
```
