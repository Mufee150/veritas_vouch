VERITAS_VOUCH

A comprehensive platform for managing humanitarian aid distribution with role-based access control
🌟 Overview

The Aid Distribution System is a modern web application designed to streamline humanitarian aid distribution processes. It provides a secure, role-based platform where administrators can manage aid programs, donors can contribute funds and track their impact, and recipients can apply for assistance with proper documentation.
🚀 Live Demo

demo video link

View Live Application Link
✨ Features
🔐 Role-Based Access Control

    Admin Dashboard: Complete system oversight and management
    Donor Portal: Donation tracking and impact monitoring
    Recipient Interface: Aid application and status tracking

📊 Core Functionality

    Application Management: Submit, review, and track aid applications
    Donation Tracking: Monitor contributions and fund allocation
    Document Verification: Secure document upload and validation
    Real-time Notifications: Stay updated on application status
    Analytics Dashboard: Comprehensive reporting and insights

🛡️ Security Features

    Secure authentication system
    Role-based route protection
    Document encryption and secure storage
    Audit trail for all transactions

🎯 Quick Start (Demo Mode)

The application includes a demo authentication system for easy testing:
Demo Login Credentials
Role 	Email 	Password 	Access Level
Admin 	admin@demo.com 	admin123 	Full system access
Donor 	donor@demo.com 	donor123 	Donation management
Recipient 	recipient@demo.com 	recipient123 	Aid applications
One-Click Demo Login

The login page includes quick demo buttons for instant access to each role without entering credentials.
🛠️ Technology Stack

    Frontend: Next.js 14, React, TypeScript
    Styling: Tailwind CSS, shadcn/ui components
    Backend: Next.js API Routes
    Database: Supabase (PostgreSQL)
    Authentication: Custom demo authentication system
    Deployment: Vercel

📱 User Roles & Capabilities
👨‍💼 Administrator

    Review and approve/reject aid applications
    Manage donor contributions and fund allocation
    Generate comprehensive reports and analytics
    Oversee system users and permissions
    Monitor application workflows

💝 Donor

    Make secure donations to aid programs
    Track donation history and impact
    View fund utilization reports
    Receive updates on supported recipients
    Access donation tax documentation

🙋‍♀️ Recipient

    Submit aid applications with required documentation
    Upload supporting documents securely
    Track application status in real-time
    Receive notifications on application updates
    Access approved aid information

🏗️ Project Structure

``` aid-distribution-system/ ├── app/ # Next.js app directory │ ├── admin/ # Admin dashboard pages │ ├── donor/ # Donor portal pages │ ├── recipient/ # Recipient interface pages │ ├── auth/ # Authentication pages │ └── api/ # API routes ├── components/ # Reusable UI components │ ├── ui/ # shadcn/ui components │ ├── auth/ # Authentication components │ └── layout/ # Layout components ├── lib/ # Utility functions and configurations ├── scripts/ # Database scripts and migrations └── public/ # Static assets ```
🔧 Development Setup

Clone the repository ```bash git clone https://github.com/your-username/aid-distribution-system.git cd aid-distribution-system ```

Install dependencies ```bash npm install ```

Set up environment variables ```bash cp .env.example .env.local
Add your Supabase credentials

    ```

    Run the development server ```bash npm run dev ```

    Open your browser Navigate to http://localhost:3000

🗄️ Database Setup

The application includes SQL scripts for database initialization:

```bash
Run the database setup scripts in order

scripts/001_create_users_and_profiles.sql scripts/002_create_applications.sql scripts/003_create_donations.sql
... additional migration scripts

```
🚀 Deployment

This project is configured for seamless deployment on Vercel:

    Connect your GitHub repository to Vercel
    Configure environment variables in Vercel dashboard
    Deploy automatically on every push to main branch

🤝 Contributing

    Fork the repository
    Create a feature branch (git checkout -b feature/amazing-feature)
    Commit your changes (git commit -m 'Add amazing feature')
    Push to the branch (git push origin feature/amazing-feature)
    Open a Pull Request
