# 🏥 BED SAATHI - Hospital Bed Availability Platform

**Live Website:** https://sem3pro.web.app

A real-time hospital bed availability platform that connects patients with hospitals during medical emergencies. Built with React, Firebase, and advanced data structures.

---

## 📋 TABLE OF CONTENTS

- [About](#about)
- [Features](#features)
- [Technology Stack](#technology-stack)
- [Login Credentials](#login-credentials)
- [Installation](#installation)
- [Usage](#usage)
- [Project Structure](#project-structure)
- [Data Structures Implemented](#data-structures-implemented)
- [Business Model](#business-model)
- [Screenshots](#screenshots)
- [Documentation](#documentation)

---

## 🎯 ABOUT

Bed Saathi eliminates the 2-3 hour process of calling multiple hospitals during emergencies by providing:
- Real-time bed availability across 30+ hospitals
- Online bed booking system
- AI-powered patient prioritization
- Instant hospital-patient connection

**Problem Solved:** Patients waste critical time finding available hospital beds during emergencies.

**Solution:** Centralized platform with live bed counts, reducing search time to under 5 minutes.

---

## ✨ FEATURES

### For Patients (Public Users):
- 🔍 View real-time bed availability (General, Oxygen, ICU, Ventilator)
- 📝 Book beds online with medical details
- ⭐ Read and write hospital reviews
- 📊 Compare hospitals side-by-side
- 🆓 Completely free to use

### For Hospital Admins:
- 🔄 Update bed counts in real-time
- 📋 Manage patient admission requests
- 🎯 AI-powered priority queue (critical patients first)
- 📈 View analytics and statistics
- 💳 Subscription management

---

## 🔐 LOGIN CREDENTIALS

### **Public/Patient Login:**
**Option 1: Demo Account**
- Email: `demo@patient.com`
- Password: `patient123`

**Option 2: Google Sign-In**
- Click "Sign in with Google"
- Use any Google account

**Option 3: Create New Account**
- Click "Sign Up"
- Enter email and password

---

### **Admin/Hospital Login:**

**Apollo Hospital (h1):**
- Email: `admin@apollo.com`
- Password: `apollo123`

**Fortis Hospital (h2):**
- Email: `admin@fortis.com`
- Password: `fortis123`

**D Y Patil Hospital (h3):**
- Email: `admin@dypatil.com`
- Password: `dypatil123`

**Google Sign-In for Admins:**
- Use email: `yourname@gmail.com` (must be added to ADMIN_HOSPITAL_MAP in constants.js)

---

## 🛠️ TECHNOLOGY STACK

### Frontend:
- **React** - UI framework
- **Vite** - Build tool
- **TailwindCSS** - Styling
- **JavaScript (ES6+)** - Programming language

### Backend:
- **Firebase Authentication** - User login/logout
- **Firebase Realtime Database** - Live data sync
- **Firebase Firestore** - Document storage
- **Firebase Hosting** - Website deployment
- **Firebase Analytics** - User tracking

### Data Structures:
- **Max-Heap Priority Queue** - Patient prioritization (O(log n))
- **Hash Map** - Fast lookups (O(1))
- **AVL Tree** - Sorted search (O(log n))
- **Sliding Window** - Activity tracking (O(1))

---

## 💻 INSTALLATION

### Prerequisites:
- Node.js (v16 or higher)
- npm or yarn
- Firebase account

### Steps:

1. **Clone the repository:**
```bash
git clone https://github.com/yourusername/bed-saathi.git
cd bed-saathi
```

2. **Install dependencies:**
```bash
npm install
```

3. **Set up environment variables:**
Create `.env.local` file in root directory:
```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_DATABASE_URL=https://your_project.firebaseio.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
VITE_FIREBASE_MEASUREMENT_ID=your_measurement_id
```

4. **Run development server:**
```bash
npm run dev
```

5. **Open browser:**
```
http://localhost:3002
```

---

## 🚀 USAGE

### For Patients:

1. **Visit website** (no login required to view)
2. **Browse hospitals** - See real-time bed availability
3. **Click hospital card** - View details
4. **Book bed** - Fill form with patient details
5. **Track request** - Hospital admin will approve

### For Hospital Admins:

1. **Login** with admin credentials
2. **Update bed counts** - Click +/- buttons
3. **View patient queue** - Sorted by priority
4. **Process requests** - Admit or reject patients
5. **View analytics** - Track statistics

---

## 📁 PROJECT STRUCTURE

```
bed-saathi/
├── components/              # React components
│   ├── AdminDashboard.jsx   # Hospital admin interface
│   ├── PublicDashboard.jsx  # Patient interface
│   ├── LoginScreen.jsx      # Authentication
│   ├── PatientQueue.jsx     # Priority queue display
│   ├── HospitalCard.jsx     # Hospital display card
│   ├── HospitalDetailsModal.jsx  # Booking modal
│   ├── PaymentModal.jsx     # Subscription payment
│   ├── PricingPage.jsx      # Pricing plans
│   ├── DatabaseSetup.jsx    # Initial setup
│   └── shared/              # Reusable components
│       ├── Button.jsx
│       ├── Card.jsx
│       └── Icon.jsx
├── lib/                     # Core logic
│   ├── firebase.js          # Firebase configuration
│   ├── realtimeDatabase.js  # Database operations
│   ├── firestoreService.js  # Firestore operations
│   ├── PriorityQueue.js     # Max-Heap implementation
│   ├── HashMap.js           # Hash table implementation
│   ├── BalancedBst.js       # AVL tree implementation
│   └── SlidingWindow.js     # Activity window
├── App.jsx                  # Main app component
├── index.jsx                # React entry point
├── constants.js             # Static data
├── types.js                 # Type definitions
├── index.html               # HTML template
├── package.json             # Dependencies
├── vite.config.ts           # Vite configuration
├── firebase.json            # Firebase hosting config
├── .firebaserc              # Firebase project link
├── BUSINESS_REPORT.md       # Business documentation
└── README.md                # This file
```

---

## 🧮 DATA STRUCTURES IMPLEMENTED

### 1. **Priority Queue (Max-Heap)**
**File:** `lib/PriorityQueue.js`
- **Purpose:** Sort patients by medical severity
- **Algorithm:** Binary heap with heapify operations
- **Time Complexity:** O(log n) for insert/remove
- **Use Case:** Critical patients processed first

### 2. **Hash Map**
**File:** `lib/HashMap.js`
- **Purpose:** Fast patient lookups and duplicate prevention
- **Algorithm:** Hash function with chaining for collisions
- **Time Complexity:** O(1) average
- **Use Case:** Check if patient already registered

### 3. **AVL Tree (Self-Balancing BST)**
**File:** `lib/BalancedBst.js`
- **Purpose:** Sorted patient search by ID
- **Algorithm:** Binary search tree with rotations
- **Time Complexity:** O(log n) guaranteed
- **Use Case:** Efficient patient ID search

### 4. **Sliding Window**
**File:** `lib/SlidingWindow.js`
- **Purpose:** Track recent hospital activities
- **Algorithm:** Fixed-size queue with time/count limits
- **Time Complexity:** O(1) amortized
- **Use Case:** Recent activity feed

---

## 💼 BUSINESS MODEL

### Revenue Streams:

| Plan | Price/Year | Features |
|------|------------|----------|
| **Free** | ₹0 | Basic bed management, 50 updates/month |
| **Professional** | ₹14,999 | Unlimited updates, analytics, priority support |
| **Enterprise** | ₹49,999 | Multi-location, API access, custom branding |

### Key Metrics:
- **Customer Lifetime Value (CLV):** ₹74,995
- **Customer Acquisition Cost (CAC):** ₹5,000
- **CLV/CAC Ratio:** 15x (Industry benchmark: 3x)
- **Target:** 100 hospitals by Year 3

---

## 📸 SCREENSHOTS

### Public Dashboard
![Public Dashboard](screenshots/public-dashboard.png)

### Admin Dashboard
![Admin Dashboard](screenshots/admin-dashboard.png)

### Patient Queue
![Patient Queue](screenshots/patient-queue.png)

### Hospital Details
![Hospital Details](screenshots/hospital-details.png)

---

## 📚 DOCUMENTATION

- **Business Report:** [BUSINESS_REPORT.md](BUSINESS_REPORT.md)
- **Firebase Setup:** [FIREBASE_SETUP.md](FIREBASE_SETUP.md)
- **Admin Setup:** [ADMIN_SETUP.md](ADMIN_SETUP.md)
- **Google Auth:** [ENABLE_GOOGLE_AUTH.md](ENABLE_GOOGLE_AUTH.md)
- **Quick Start:** [QUICK_START.md](QUICK_START.md)

---

## 🎓 ACADEMIC PROJECT

This project was developed as part of Semester 3 coursework, demonstrating:
- Advanced data structures (Heap, Hash Map, AVL Tree, Sliding Window)
- Real-world problem solving
- Full-stack development
- Cloud deployment
- Business planning

---

## 🤝 CONTRIBUTING

This is an academic project. For suggestions or improvements:
1. Fork the repository
2. Create a feature branch
3. Commit changes
4. Push to branch
5. Open a pull request

---

## 📧 CONTACT

**Developer:** Vrish Thadani  
**Email:** vrishthadani14@gmail.com  
**Project:** Bed Saathi - Hospital Bed Management System  
**Location:** Navi Mumbai, Maharashtra, India

---

## 📄 LICENSE

This project is created for educational purposes.

---

## 🙏 ACKNOWLEDGMENTS

- Firebase for backend infrastructure
- React team for the framework
- TailwindCSS for styling
- All hospitals in Navi Mumbai for inspiration

---

**⭐ If this project helped you, please give it a star!**

**🔗 Live Demo:** https://sem3pro.web.app
