# GreenScan - Food Expiry Tracker 🍃

## 🚀 Live Demo
🔗 **Live Project Link: (https://alisha-30.github.io/GreenScan/)**

GreenScan is a smart, fully responsive, and dynamic web application designed to help users track their kitchen or pantry inventory, monitor expiry dates, and drastically reduce food waste. Built entirely with clean frontend development practices, it leverages persistent browser storage to create a seamless app-like experience.

---

## 🚀 Key Features

- **Dynamic Analytics Dashboard:** Includes a live metrics panel at the top of the inventory that calculates Total Items, Expired Items, Expiring Soon (3 days or less), and Fresh Assets instantly.
- **Client-Side Authentication Engine:** A responsive modal interface that manages mock User Registration (Signup) and Session Management (Login/Logout) natively using the LocalStorage API.
- **Protected Dashboard View:** Implements secure route-like access control. The dashboard features remain completely hidden under an "Access Denied" view until a user logs in.
- **Advanced Processing Pipeline:**
  - **Live Search:** Allows users to filter food items instantly by typing names in real-time.
  - **Category Filtering:** A dropdown menu to instantly isolate specific food groups (Fruits, Vegetables, Dairy, Grains, Meat, etc.).
  - **Smart Sorting:** Sorts through items smoothly based on Expiry Date (Soonest/Latest), Quantity (High to Low), or alphabetically (A-Z).
- **Smart Toast Notifications:** Features beautiful custom pop-up alerts tracking every core user interaction (e.g., success alerts, delete reminders, and multi-severity entry warnings).
- **Excel-Optimized CSV Exporter:** A single-click client-side utility that downloads the entire active inventory list into a clean `.csv` sheet. It utilizes Byte Order Mark (BOM) strings to guarantee IDs and dates display without breaking on Microsoft Excel, Google Sheets, or Apple Numbers.
- **Deletion Safeguard Window:** Integrates an interactive commercial browser confirmation modal prompt to prevent accidental inventory data loss.

---

## 🛠️ Tech Stack Used

- **Structure & Layout:** HTML5
- **Styling Architecture:** Tailwind CSS & Custom CSS Variables (Modular configuration)
- **Vector Graphics Assets:** FontAwesome Icons Library
- **Core Logic Engine:** Vanilla JavaScript (ES6+ Architecture)
- **Database Simulation:** Web LocalStorage API (Persistent client-side data store)

---

## 📂 Project Structure

```text
GreenScan/
│
├── index.html   # Application structure, dynamic layouts, and static pages
├── style.css    # Central repository for custom style overrides and CSS variables
├── script.js    # Computational logic, sorting pipelines, and session handlers
└── README.md    # Documentation sheet 
