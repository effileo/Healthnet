# HealthNet

HealthNet is a comprehensive healthcare management system designed to streamline interactions between patients, doctors, and administrators.

## Project Structure

This repository contains two main components:

- **FRONTEND**: A Next.js 16 application with a modern UI using Tailwind CSS and Radix UI.
- **BACKEND**: A Node.js/Express server handling API requests, utilizing Prisma ORM with PostgreSQL.

## Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn
- PostgreSQL database

### Installation

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/effileo/Healthnet.git
    cd Healthnet
    ```

2.  **Setup Frontend:**
    ```bash
    cd FRONTEND
    npm install
    npm run dev
    ```

3.  **Setup Backend:**
    ```bash
    cd BACKEND/Server
    npm install
    # Set up your .env file with DATABASE_URL and other secrets
    npm run dev
    ```

## Features

- **User Roles**: Patient, Doctor, Administrator.
- **Patient Management**: view health records, prescriptions, and appointments.
- **Doctor Dashboard**: Manage patients, diagnose, and upload lab results.
- **Admin Panel**: User management and system settings.
