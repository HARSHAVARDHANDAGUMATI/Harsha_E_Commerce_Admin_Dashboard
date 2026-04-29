# E-Commerce Admin Dashboard

A modern, responsive admin dashboard built with React and Tailwind CSS for managing an e-commerce platform.  
This project focuses on clean UI, reusable component architecture, mock data integration, and a smooth user experience across desktop and mobile devices.

## Overview

This dashboard is designed to simulate a real-world e-commerce admin panel where administrators can monitor business performance, manage customers and products, review orders and payments, and update account settings from a single interface.

## Features

- Dashboard overview with sales, revenue, orders, and customer insights
- Interactive analytics and chart-based reporting using Recharts
- User management with search, filtering, and block/unblock actions
- Product management with add, edit, delete, and image preview support
- Orders section with status updates and detailed order view
- Payments and transaction history with filtering options
- Global search across users, products, orders, and payments
- Debounced search inputs for smoother performance
- Light and dark theme support with localStorage persistence
- Last visited page persistence
- Toast notifications for user feedback
- Loading skeletons and smooth UI transitions
- Fully responsive layout with sidebar and top navigation

## Tech Stack

- React
- Vite
- Tailwind CSS
- React Router
- Axios
- Recharts
- Zustand
- Framer Motion
- React Hot Toast
- Lucide React

## Project Structure

```bash
src/
├── assets/         # Static assets
├── components/     # Reusable UI, layout, charts, loaders, modals, tables
├── data/           # Mock JSON data for analytics, users, products, orders, payments
├── hooks/          # Custom hooks such as useFetch, useDebounce, useLocalStorage
├── layouts/        # Main dashboard layout
├── pages/          # Route-level pages
├── routes/         # Application routing
├── services/       # Mock API/data service layer
├── store/          # Zustand stores for theme, dashboard state, and profile data
└── utils/          # Constants, validators, and formatting helpers
```

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/your-username/ecommerce-admin-dashboard.git
cd ecommerce-admin-dashboard
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the development server

```bash
npm run dev
```

The application will be available at:

```bash
http://localhost:5173
```

## Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Create production build
npm run preview  # Preview production build locally
npm run lint     # Run ESLint
```

## Key Implementation Notes

- The project uses mock JSON files as a local data source.
- Data operations are handled through a service layer to keep the UI clean and scalable.
- Zustand is used for lightweight state management and local persistence.
- Reusable UI components help maintain consistency across the dashboard.
- Route-level lazy loading is used to improve bundle loading behavior.

## Screens Included

- Dashboard
- Users
- Products
- Orders
- Payments
- Analytics
- Settings

## Use Cases

This project is suitable for:

- Frontend portfolio projects
- React dashboard practice
- Admin panel UI reference
- E-commerce management interface demos

## Future Improvements

- Real backend/API integration
- Authentication and role-based access control
- Export reports to CSV/PDF
- Real-time notifications
- Pagination for large datasets
- Unit and integration testing

## Author

Harsha

## License

This project is created for learning, practice, and portfolio use.
