# Smriti — AI-Powered Patient History & Emergency Healthcare Portal 🏥

> **Team Asclepius | Sharda University | Smart India Hackathon (SIH 2025)**  
> *A unified, AI-driven healthcare record management system ensuring instant access to patient medical histories, automated clinical AI diagnosis, and seamless doctor-patient collaboration.*

<p align="center">
  <img src="https://img.shields.io/badge/Next.js_14-000000?style=for-the-badge&logo=next.js&logoColor=white" alt="Next.js 14" />
  <img src="https://img.shields.io/badge/React_18-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React 18" />
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Supabase-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white" alt="Supabase" />
  <img src="https://img.shields.io/badge/Groq_AI-F55036?style=for-the-badge&logo=openai&logoColor=white" alt="Groq AI" />
  <img src="https://img.shields.io/badge/Twilio_Verify-F22F46?style=for-the-badge&logo=twilio&logoColor=white" alt="Twilio" />
</p>

---


## 📌 Executive Summary & Problem Statement

In emergency and trauma care scenarios, healthcare professionals frequently face a critical challenge: **lack of immediate access to a patient's historical medical records, allergies, chronic conditions, and ongoing medications.** Traditional paper records are prone to damage or loss, while fragmented hospital management systems create data silos.

**Smriti** bridges this gap by offering a universal, cloud-native patient history portal. Powered by **Next.js 14**, **Supabase**, and **Groq AI**, Smriti enables instant patient lookup via unique Patient IDs (`PHX-2025-XXXXX`), Phone Numbers, or Aadhar details. It equips doctors with AI-powered diagnostic analysis and digital prescription building while giving patients full ownership over their health records, vitals, lab documents, and emergency contacts.

---

## ✨ Key Features & Capability Overview

### 👨‍⚕️ 1. Doctor Portal & Clinical Workspace (`/doctor`)
- **Instant Patient Search & Directory**: Search registered patients by Patient ID (`PHX-2025-XXXXX`), Name, Phone Number, or Aadhar last 4 digits.
- **Patient Linking**: Link patient profiles directly to a doctor's dashboard for continuous care.
- **4-Tab Comprehensive Patient View (`/doctor/patient/[id]`)**:
  1. **Overview Tab**: Displays complete patient demographic data, blood type, known allergies, chronic conditions, past prescriptions history, vitals trends, and uploaded medical reports.
  2. **Manual History Tab**: Allows attending doctors to enter, save, and log detailed clinical progress notes into the Supabase database.
  3. **AI Analyzer Tab**: AI clinical assistant powered by **Groq Llama 3**. Doctors input chief symptoms and vitals to receive instant differential diagnoses, recommended medications, contraindications, and allergen conflict warnings.
  4. **Prescription Builder Tab**: Dynamic digital prescription generator with medicine checklists, dosage schedules, duration, and notes that save directly to patient records in real time.

---

### 🩺 2. Patient Portal & Health Vault (`/patient`)
- **Personal Profile Management**: Auto-generated unique Patient ID (`PHX-2025-XXXXX`) upon registration with personal demographic information.
- **Real-Time Vitals Tracker**: Log and monitor key health vitals over time (Blood Pressure, Blood Glucose, Body Temperature, Weight, and Heart Rate).
- **Digital Prescriptions Vault**: View all active and past doctor-issued prescriptions, dosage schedules, and clinical recommendations.
- **Cloud Document Vault (`UploadTab.tsx`)**: Securely upload diagnostic reports, X-rays, MRI scans, and lab PDFs directly to Supabase Storage (`documents01` bucket).
- **Emergency Contacts Manager**: Save trusted family or emergency contact details (Name, Phone, Relationship) for rapid access during emergencies.
- **Daily Medication Reminders**: Schedule and track daily medicine intakes across Morning, Afternoon, Evening, and Night routines.
- **Doctor Access Overview**: Monitor which healthcare providers have linked access to the patient's record.

---

### 🔐 3. Authentication & Hackathon-Ready Demo Resilience (`/auth`)
- **Dual-Role Sign Up & Login**: Separate registration flows for Doctors (requires Medical Council MC Number) and Patients (auto-generates PHX Patient ID).
- **SMS OTP Verification**: Integrated with **Twilio Verify API** for real-time mobile phone verification.
- **Demo Mode Bypass Code (`000000`)**: Built-in fallback mechanism allowing seamless testing and demonstration on unverified phone numbers or offline hackathon environments without breaking execution flow.

---

## 🛠️ Technology Stack

| Layer | Technology / Library | Purpose |
| :--- | :--- | :--- |
| **Frontend Framework** | Next.js 14 (App Router) | Server-side rendering, routing, and fast performance |
| **Language** | TypeScript / JavaScript (ES6+) | Type safety and UI component logic |
| **Styling & UI** | Tailwind CSS, Lucide React, Glassmorphism CSS | Responsive layout, modern gradients, and micro-interactions |
| **Backend & APIs** | Next.js API Routes (`/api/*`) | Serverless API endpoints for OTP and File Uploads |
| **Database** | Supabase PostgreSQL | Relational data persistence with 11 tables |
| **Cloud Storage** | Supabase Storage (`documents01`) | Secure PDF and image document hosting |
| **Authentication** | Supabase Auth + Twilio Verify SDK | Secure user session management and SMS OTP |
| **AI Intelligence** | Groq AI API (Llama-3 Model) | Ultra-fast clinical diagnosis and drug interaction analysis |

---

## 🗄️ Database Architecture & Schema

Smriti utilizes **Supabase PostgreSQL** with the following schema setup:

```mermaid
erDiagram
    USER_PROFILES ||--o{ PATIENTS : "identifies"
    PATIENTS ||--o{ DOCTOR_NOTES : "has"
    PATIENTS ||--o{ PRESCRIPTIONS : "receives"
    PATIENTS ||--o{ DOCUMENTS : "owns"
    PATIENTS ||--o{ VITALS : "tracks"
    PATIENTS ||--o{ EMERGENCY_CONTACTS : "defines"
    PATIENTS ||--o{ MEDICINE_REMINDERS : "schedules"
    PATIENTS }|--|{ PATIENT_DOCTOR_LINKS : "linked_with"

    USER_PROFILES {
        int id PK
        uuid user_id FK
        string name
        string role
        string email
        string patient_id
        string mc_number
        boolean verified
    }
    PATIENTS {
        string id PK
        string name
        date dob
        string aadhar_last4
        string blood_type
        string allergies
        string gender
    }
    PRESCRIPTIONS {
        int id PK
        string patient_id FK
        string doctor_name
        jsonb medications
        string ai_diagnosis
        string notes
    }
    VITALS {
        int id PK
        string patient_id FK
        string blood_pressure
        string sugar_level
        string temperature
        string weight
        string heart_rate
    }
```

### Table Definitions Overview
- `user_profiles`: Doctor and Patient user metadata linked with Supabase Auth UUID.
- `patients`: Core medical profile details (DOB, Aadhar last 4, blood type, allergies, gender).
- `doctor_notes`: Clinical observations and notes written by attending doctors.
- `prescriptions`: Prescribed medication arrays (JSONB format), AI diagnosis text, and dosage details.
- `documents`: Diagnostic PDF/image file URLs stored in Supabase Storage (`documents01`).
- `vitals`: Historical vital sign logs recorded over time.
- `patient_doctor_links`: Relational mapping table for Doctor-Patient access permissions.
- `emergency_contacts`: Emergency contact names, phone numbers, and relations.
- `medicine_reminders`: Patient-managed daily medication schedule reminders.
- `otp_log`: Audit trail for mobile SMS OTP verification requests.
- `audit_log`: Compliance log tracking access events on patient records.

---

## 📁 Repository Directory Structure

```
smriti-final/
├── app/
│   ├── about/              # Mission, Team Asclepius & Emergency Protocol page
│   ├── api/
│   │   ├── request-otp/    # Twilio SMS OTP dispatch route (with demo fallback)
│   │   ├── upload/         # File upload endpoint to Supabase Storage
│   │   └── verify-otp/     # OTP verification endpoint (supports 000000 bypass)
│   ├── auth/               # Role-based login and signup page
│   ├── components/
│   │   ├── Navbar.tsx      # Responsive role-aware header navigation bar
│   │   └── UploadTab.tsx   # Drag-and-drop document uploader component
│   ├── doctor/
│   │   ├── page.tsx        # Doctor Dashboard (Patient Search & Directory)
│   │   └── patient/
│   │       └── [id]/       # 4-Tab Patient Clinical Workspace (Overview, Notes, AI, Rx)
│   ├── patient/
│   │   └── page.tsx        # Patient Portal (Vitals, Prescriptions, Vault, Reminders)
│   ├── globals.css         # Base Tailwind CSS and custom glassmorphism utilities
│   ├── layout.tsx          # Root app layout configuration
│   └── page.tsx            # High-impact hero landing page
├── lib/
│   └── supabase.ts         # Initialized Supabase JS client instance
├── public/                 # Logos, icons, and static assets
├── supabase_setup.sql      # Full database schema and SQL setup script
├── supabase_v3_migration.sql # Migration script for vitals, links, and patient schema
├── update_mock_data.js     # Script to populate mock patient vitals and profiles
├── package.json            # Node.js dependencies and run scripts
├── tailwind.config.js      # Tailwind styling configuration
├── tsconfig.json           # TypeScript configuration
└── README.md               # Project documentation
```

---

## ⚡ Getting Started & Installation Guide

### Prerequisites
Make sure you have the following software installed locally:
- **Node.js** (v18.0 or higher)
- **npm** or **yarn** / **pnpm**
- A **Supabase** account (Free tier)
- A **Twilio** account (Optional for real SMS OTP; demo bypass code `000000` available out-of-the-box)

---

### Step 1: Clone & Install Dependencies

```bash
# Navigate to the project folder
cd smriti-final

# Install npm package dependencies
npm install
```

---

### Step 2: Configure Environment Variables

Create a `.env.local` file in the root directory of `smriti-final` with the following variables:

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=https://<your-supabase-project-id>.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key

# Groq AI & API Configuration
NEXT_PUBLIC_API_URL=http://localhost:8000

# Twilio SMS OTP Configuration (Optional for real SMS)
TWILIO_ACCOUNT_SID=your_twilio_account_sid
TWILIO_AUTH_TOKEN=your_twilio_auth_token
TWILIO_VERIFY_SID=your_twilio_verify_service_sid
```

---

### Step 3: Database Setup (Supabase)

1. Log into your [Supabase Dashboard](https://supabase.com).
2. Open your project → Navigate to **SQL Editor**.
3. Copy the contents of `supabase_setup.sql` (and `supabase_v3_migration.sql` if updating existing tables).
4. Run the query to create all required tables and disable/configure Row Level Security.
5. Create a Storage Bucket named `documents01` under **Storage** and set it to **Public**.

---

### Step 4: Run the Application

```bash
# Start the Next.js development server
npm run dev
```

Open your browser and navigate to:  
👉 **`http://localhost:3000`**

---

## 🧪 Testing Workflow & Demo Walkthrough

### 1. Doctor Portal Demo
1. Go to `http://localhost:3000` → Click **Doctor Portal**.
2. Sign Up as a Doctor (e.g., Name: `Dr. Ananya Sharma`, MC Number: `MC-98765`).
3. View the Doctor Dashboard listing linked patients.
4. Search for a patient or enter a Patient ID (e.g., `PHX-2025-00101`).
5. Open the patient's record to explore the **Overview**, **Manual History**, **AI Analyzer**, and **Prescriptions** tabs.
6. In **AI Analyzer**, enter symptoms like `"Fever, joint pain, skin rash"` to generate instant diagnosis and allergy alerts.

### 2. Patient Portal Demo
1. Click **Patient Portal** from the landing page.
2. Sign Up as a Patient (a unique `PHX-2025-XXXXX` ID will be generated).
3. Use demo OTP code **`000000`** to log in instantly.
4. Update vitals in the **Vitals Tracker**, upload a test lab report PDF in **Document Vault**, and add an Emergency Contact.

---

## 📡 API Reference

### 1. `POST /api/request-otp`
Sends an SMS OTP code to the specified phone number via Twilio Verify. Fallback response triggers demo code notice if Twilio API fails.

- **Request Body:**
  ```json
  {
    "phone": "+919876543210"
  }
  ```
- **Response (Success):**
  ```json
  {
    "success": true,
    "message": "OTP sent successfully!"
  }
  ```

---

### 2. `POST /api/verify-otp`
Verifies the SMS OTP code or verifies using demo bypass code `000000`.

- **Request Body:**
  ```json
  {
    "phone": "+919876543210",
    "code": "000000"
  }
  ```
- **Response (Success):**
  ```json
  {
    "success": true,
    "message": "Demo bypass verified!"
  }
  ```

---

### 3. `POST /api/upload`
Uploads a diagnostic report or lab document (PDF/PNG/JPG, max 10MB) to Supabase Storage (`documents01`) and logs file metadata in the `documents` database table.

- **Request Body:** `multipart/form-data` with fields `file` and `patient_id`.
- **Response (Success):**
  ```json
  {
    "success": true,
    "message": "File uploaded successfully!",
    "file_url": "https://<supabase-url>/storage/v1/object/public/documents01/1722500000_lab_report.pdf",
    "document_id": 42
  }
  ```

---

## 👥 Authors & Team Acknowledgments

**Team Asclepius** — Sharda University  
Developed for **Smart India Hackathon (SIH 2025)**.

- 💡 **Vision**: Zero-delay emergency healthcare records for saved lives.
- 🎨 **Design & Development**: Built with modern web standards, glassmorphism UI, and AI integrations.

---

*Thank you for exploring Smriti! For questions or contributions, feel free to submit an issue or pull request.*
