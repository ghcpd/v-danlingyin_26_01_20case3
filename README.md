# Appointment Booking Application

A simple, single-page appointment booking application built with React and Vite.

## Features

- Form with date, time, and name inputs
- Book appointments with validation (no empty fields allowed)
- Display list of booked appointments
- Appointments automatically sorted by date and time
- In-memory state (no persistence)
- Responsive design

## Prerequisites

- Node.js (version 16 or higher)
- npm or yarn

## Setup Instructions

1. Install dependencies:
   ```bash
   npm install
   ```

## Running the Application

Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173` (or another port if 5173 is in use).

## Usage

1. Fill in all three fields:
   - **Date**: Select a date using the date picker
   - **Time**: Select a time using the time picker
   - **Name**: Enter the name for the appointment

2. Click the "Book Appointment" button

3. The new appointment will appear immediately in the list below, sorted by date and time

4. All fields must be filled - empty submissions are not allowed

## Build for Production

To create a production build:
```bash
npm run build
```

To preview the production build:
```bash
npm run preview
```

## Technology Stack

- React 18
- Vite
- Vanilla CSS
