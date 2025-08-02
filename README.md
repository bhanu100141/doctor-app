# Healthcare Appointment Booking Application

This project is a responsive web application for booking healthcare appointments, built with React, TypeScript, Vite, and Tailwind CSS. It allows users to view a list of doctors, see their detailed profiles and availability, and book appointments through a simple form.

## Table of Contents

- [Features](#features)
- [Technologies Used](#technologies-used)
- [Getting Started](#getting-started)
    - [Prerequisites](#prerequisites)
    - [Installation](#installation)
    - [Running the Application](#running-the-application)
- [Project Structure](#project-structure)
- [Features in Detail](#features-in-detail)
- [Improvements with More Time](#improvements-with-more-time)
- [Challenges Faced and Solutions](#challenges-faced-and-solutions)
- [License](#license)

## Features

*   **Landing Page**: Clean, modern interface with call-to-action buttons and featured doctors
*   **Doctor Listing**: View all available doctors with their specialties and availability status
*   **Search & Filter**: Find doctors by name or specialization
*   **Doctor Profiles**: Detailed view showing doctor information, bio, and schedule
*   **Appointment Booking**: Simple form to book appointments with validation
*   **Services Page**: Overview of healthcare services offered
*   **Contact Form**: Easy way for users to get in touch
*   **Responsive Design**: Works on mobile, tablet, and desktop devices
*   **Toast Notifications**: User feedback for actions like form submissions

## Technologies Used

*   **Frontend**:
    *   [React](https://react.dev/)
    *   [TypeScript](https://www.typescriptlang.org/)
    *   [Vite](https://vitejs.dev/) for build tooling
    *   [Tailwind CSS](https://tailwindcss.com/) for styling
    *   [shadcn/ui](https://ui.shadcn.com/) for UI components
    *   [Lucide React](https://lucide.dev/icons/) for icons
    *   [React Router](https://reactrouter.com/) for navigation
    *   [React Hook Form](https://react-hook-form.com/) for form handling
    *   [Sonner](https://sonner.emilkowal.ski/) for toast notifications

## Getting Started

### Prerequisites

*   Node.js (v16.x or higher)
*   npm or yarn

### Installation

1.  **Clone the repository:**
    ```bash
    git clone <your-github-repo-link>
    cd doctor-app
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    # or
    yarn install
    ```

### Running the Application

To start the development server:

```bash
npm run dev
# or
yarn dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser to see the application.

## Project Structure

```
.
├── public/                           # Static assets
│   └── placeholder.svg              # Default placeholder image
├── src/
│   ├── assets/                      # Images and other static assets
│   ├── components/                  # Reusable UI components
│   │   ├── ui/                      # shadcn/ui components
│   │   ├── Footer.tsx               # Footer component
│   │   ├── Layout.tsx               # Main layout wrapper
│   │   └── Navbar.tsx               # Navigation bar
│   ├── data/
│   │   └── doctors.ts               # Mock doctor data
│   ├── pages/
│   │   ├── appointmentBooking/      # Appointment booking related pages
│   │   │   ├── AppointmentForm.tsx  # Booking form component
│   │   │   └── BookAppointmentPage.tsx
│   │   ├── doctoreDetails/          # Doctor related pages
│   │   │   ├── DoctorCard.tsx
│   │   │   └── DoctorsPage.tsx
│   │   ├── ContactUs.tsx            # Contact page
│   │   ├── DoctorProfilePage.tsx    # Doctor details page
│   │   ├── LandingPage              # Home page
│   │           AboutUs.tsx          # About page
│   │   │   └── LandingPage.tsx
│   │   ├── Services.tsx             # Services overview page
│   ├── App.css                      # Global styles
│   ├── App.tsx                      # Main app component
│   ├── index.css                    # Tailwind imports
│   └── main.tsx                     # App entry point
├── .gitignore
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── tsconfig.json
└── README.md
```

## Features in Detail

### Doctor Listing
- View all available doctors with their specialties
- Filter doctors by name or specialization
- See at a glance which doctors are available

### Doctor Profiles
- Detailed information about each doctor
- View doctor's bio and qualifications
- See available time slots for booking

### Appointment Booking
- Simple, intuitive booking form
- Form validation for required fields
- Confirmation feedback via toast notifications

### Services
- Overview of all healthcare services offered
- Quick links to book appointments
- Contact option for more information

### Contact Form
- Easy way to get in touch
- Form validation
- Submission feedback

## Improvements with More Time

If I had more time, I would implement the following enhancements:

1.  **User Authentication**: Add login/signup functionality for both patients and doctors
2.  **Real-time Availability**: Show actual available time slots based on doctor's schedule
3.  **Appointment Management**: Allow users to view and manage their appointments
4.  **Doctor Dashboard**: For doctors to manage their schedule and appointments
5.  **Email Notifications**: Send confirmation emails for bookings
6.  **Reviews & Ratings**: Allow patients to leave reviews for doctors
7.  **Advanced Search**: More filters for finding the right doctor
8.  **Responsive Images**: Optimize images for different screen sizes
9.  **Accessibility**: Improve keyboard navigation and screen reader support
10. **Testing**: Add unit and integration tests

## Challenges Faced and Solutions

*   **State Management**: Initially managed form state locally, but later implemented React Hook Form for better performance and maintainability.
*   **Responsive Design**: Used Tailwind's responsive utilities to ensure the app works well on all device sizes.
*   **Form Validation**: Implemented client-side validation with helpful error messages using React Hook Form.
*   **Component Reusability**: Created reusable UI components to maintain consistency across the application.
*   **Type Safety**: Used TypeScript to catch potential errors during development and improve code quality.

## License

This project is open-sourced under the MIT License.
