# Weekly Report Management System

Full-stack academic weekly reporting platform built with React, Node.js, Express, and MongoDB.

## Stack

- Frontend: React 18 + React Router + Axios
- Backend: Node.js + Express + Mongoose
- Database: MongoDB
- Auth: JWT + bcryptjs
- PDF Export: PDFKit

## Key Features

- Role-based login for `Admin`, `Coordinator`, and `Faculty`
- Branch-scoped access for `CSE`, `ECE`, `EEE`, `IT`, and `AI&ML`
- 17 institutional weekly report sections
- Dynamic add-row entry forms for table sections
- Week-based report storage using `weekId`
- Section completion tracking like `10/17 completed`
- Live preview before PDF export
- Branch-wise PDF export
- Admin combined report view and combined PDF export

## Folder Structure

```text
weekly-report-system/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── reportConfig.js
│   │   ├── controllers/
│   │   │   ├── authController.js
│   │   │   ├── pdfController.js
│   │   │   └── reportController.js
│   │   ├── middleware/
│   │   │   └── auth.js
│   │   ├── models/
│   │   │   ├── ReportEntry.js
│   │   │   ├── User.js
│   │   │   └── WeeklyReport.js
│   │   ├── routes/
│   │   │   ├── auth.js
│   │   │   └── reports.js
│   │   ├── utils/
│   │   │   └── reportUtils.js
│   │   ├── seed.js
│   │   └── server.js
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── AdminDashboard.js
│   │   │   ├── Dashboard.js
│   │   │   ├── ReportForm.js
│   │   │   ├── ReportPreview.js
│   │   │   └── Sidebar.js
│   │   ├── config/
│   │   │   └── reportConfig.js
│   │   ├── context/
│   │   │   └── AuthContext.js
│   │   ├── pages/
│   │   │   ├── Login.js
│   │   │   └── ReportPage.js
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── styles/
│   │   │   ├── AdminDashboard.css
│   │   │   ├── Auth.css
│   │   │   ├── Dashboard.css
│   │   │   ├── Report.css
│   │   │   ├── ReportForm.css
│   │   │   └── Sidebar.css
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
└── README.md
```

## MongoDB Collections

- `users`
- `weeklyreports`
- `reportentries`

## Weekly Report Sections

1. General Points
2. Faculty Joined / Relieved
3. Faculty Achievements
4. Student Achievements
5. Department Achievements
6. Faculty Events Conducted
7. Student Events Conducted
8. Non-Technical Events
9. Industry Visits
10. Hackathon Participation
11. Faculty Certifications
12. Faculty Visits
13. Patents
14. VEDIC Programs (Students & Faculty)
15. Placements
16. MoUs
17. Skill Development Programs

## Setup

### 1. Backend

```bash
cd backend
npm install
```

Create `backend/.env`:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/weekly-report-system
JWT_SECRET=change_this_secret
NODE_ENV=development
```

Optional demo users:

```bash
npm run seed
```

Run backend:

```bash
npm start
```

### 2. Frontend

```bash
cd frontend
npm install
npm start
```

Frontend runs on `http://localhost:3000` and talks to the backend at `http://localhost:5000`.

## Demo Credentials

- Admin: `admin@college.edu` / `admin123`
- CSE Faculty: `faculty@cse.edu` / `faculty123`
- ECE Coordinator: `coordinator@ece.edu` / `coord123`

## REST API

### Auth

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/profile`

### Reports

- `POST /api/reports/entries`
- `GET /api/reports/weekly?weekId=YYYY-MM-DD&branch=CSE`
- `GET /api/reports/entries/:section?weekId=YYYY-MM-DD&branch=CSE`
- `DELETE /api/reports/entries`
- `GET /api/reports/combined?weekId=YYYY-MM-DD`  Admin only
- `GET /api/reports/pdf?weekId=YYYY-MM-DD&branch=CSE&scope=branch`
- `GET /api/reports/pdf?weekId=YYYY-MM-DD&scope=combined`  Admin only

## Sample Entry Payload

```json
{
  "weekId": "2026-03-30",
  "branch": "CSE",
  "section": "facultyAchievements",
  "data": [
    {
      "col0": "1",
      "col1": "Dr. Priya",
      "col2": "Published SCI journal paper",
      "col3": "2026-03-29",
      "col4": "Indexed in Scopus"
    }
  ]
}
```

## Build Check

Frontend production build:

```bash
cd frontend
npm run build
```

## Notes

- Non-admin users can only read and submit data for their own branch.
- Admin can view every branch and export a combined institutional report.
- PDF layout is generated in an institutional tabular style using the same 17-section schema as the UI and API.
