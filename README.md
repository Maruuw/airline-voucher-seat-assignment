# Airline Voucher Seat Assignment Application

A full-stack web application designed for a promotional campaign where crew members can allocate 3 random unique seats for voucher winners. Built using **React (Vite + Tailwind CSS v4)** for the frontend and **Laravel 11 (PHP 8.2+)** for the REST API backend.

## Project Structure

```text
project/
├── frontend/         # React application (Vite, Tailwind CSS, Lucide)
├── backend/          # Laravel application (REST API, SQLite)
├── README.md         # Setup and run instructions
└── docker-compose.yml# Docker container configuration
```

---

## Installation & Running Locally

### Prerequisites
- **PHP 8.2+** with standard extensions (PDO, SQLite, Zip)
- **Composer** (PHP Package Manager)
- **Node.js 20+** and **npm**

---

### Step 1: Set up the Backend (Laravel)

1. Navigate to the `backend/` directory:
   ```bash
   cd backend
   ```

2. Install PHP dependencies:
   ```bash
   php ../composer.phar install
   # Or using global composer if available:
   composer install
   ```

3. Create the SQLite database file:
   ```bash
   # On Windows (PowerShell):
   New-Item -Path "database/vouchers.db" -ItemType File -Force

   # On macOS / Linux:
   touch database/vouchers.db
   ```

4. Configure the environment variables:
   - Copy `.env.example` to `.env`:
     ```bash
     cp .env.example .env
     ```
   - Open `.env` and verify the SQLite settings. The path to the database must be an absolute path (or relative in Laravel 11):
     ```ini
     DB_CONNECTION=sqlite
     DB_DATABASE="D:/Kerjaan/Skill Test Astronachi/backend/database/vouchers.db"
     ```
     *(Make sure to adjust the path to match your system directory)*

5. Generate the application key:
   ```bash
   php artisan key:generate
   ```

6. Run the database migrations:
   ```bash
   php artisan migrate
   ```

7. (Optional) Run the automated feature tests:
   ```bash
   php artisan test
   ```

8. Start the local PHP development server:
   ```bash
   php artisan serve
   ```
   The backend API will run at `http://localhost:8000`.

---

### Step 2: Set up the Frontend (React + Vite)

1. Navigate to the `frontend/` directory:
   ```bash
   cd ../frontend
   ```

2. Install Node dependencies:
   ```bash
   npm install
   ```
   *Note: If NPM fails to resolve Rolldown bindings on your OS, run `npm i @rolldown/binding-win32-x64-msvc` (on Windows).*

3. Start the Vite React development server:
   ```bash
   npm run dev
   ```
   The frontend will run at `http://localhost:5173`. Open this URL in your web browser.

---

## API Endpoints Reference

### 1. Check Voucher Status
Checks whether voucher assignments already exist for a given flight and date.
- **Method**: `POST`
- **URL**: `/api/check`
- **Request Body**:
  ```json
  {
    "flightNumber": "GA102",
    "date": "2025-07-12"
  }
  ```
- **Response Body**:
  ```json
  {
    "exists": false
  }
  ```

### 2. Generate Voucher Seats
Generates 3 random, unique, non-repeating seats based on the selected aircraft's layout.
- **Method**: `POST`
- **URL**: `/api/generate`
- **Request Body**:
  ```json
  {
    "name": "Sarah",
    "id": "98123",
    "flightNumber": "ID102",
    "date": "2025-07-12",
    "aircraft": "Airbus 320"
  }
  ```
- **Response Body**:
  ```json
  {
    "success": true,
    "seats": ["3B", "7C", "14D"]
  }
  ```

---

## Seat Layout Configurations
The seat generator service allocates seats matching the physical layout of the selected aircraft:

| Aircraft Type | Row Range | Seats per Row | Example Valid Seats |
| :--- | :--- | :--- | :--- |
| **ATR** | 1 - 18 | A, C, D, F | `1A`, `18F` (Note: `5B` is invalid) |
| **Airbus 320** | 1 - 32 | A, B, C, D, E, F | `1A`, `32F` |
| **Boeing 737 Max** | 1 - 32 | A, B, C, D, E, F | `1A`, `32F` |

---

## Running with Docker Compose (Alternative Setup)
A `docker-compose.yml` file is provided in the root directory for running the complete stack containerized.

1. Build and start the services:
   ```bash
   docker-compose up --build
   ```
2. Run database migrations inside the backend container:
   ```bash
   docker-compose exec backend php artisan migrate
   ```
3. Access the frontend at `http://localhost:3000` (mapped to frontend container).
