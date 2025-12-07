# The Burger SPOT — System Description

## Overview
The Burger SPOT is a modern, responsive burger restaurant ordering and management system built with vanilla HTML, CSS, and JavaScript. It features customer order placement, real-time order tracking, admin dashboard with sales analytics, and staff order management.

## Key Features
- **Customer Portal**: Browse menu, add items to cart, checkout, place orders, track status in real-time
- **Order Tracking**: Customers can view order details, estimated delivery time, and cancel orders if needed
- **Admin Dashboard**: Comprehensive metrics (daily/monthly sales, revenue, cancelled orders), sales overview chart with 7/14/30-day views, orders management
- **Staff Portal**: View active orders, mark as preparing/completed, view order details and proof images
- **Order Cancellation**: Customers can cancel orders; admins see cancelled data in dashboard and sales chart
- **Responsive Design**: Professional UI with glassmorphism effects, responsive breakpoints (480px–1400px+), smooth animations
- **Data Persistence**: All data stored in browser localStorage with cross-tab synchronization

## Technology Stack
- **Frontend**: HTML5, Vanilla JavaScript (ES6+), CSS3
- **Styling**: Modern CSS framework with design system, utility classes, responsive grid
- **Data**: localStorage-based persistence (no backend required)
- **Charts**: Canvas API for sales overview visualization
- **Modals**: Custom Promise-based confirm dialog system

## User Roles
1. **Customer**: Place orders, track status, cancel orders, view order history
2. **Staff**: View assigned orders, update order status (preparing/completed), view order proof
3. **Admin**: Full dashboard access, sales analytics, view all orders (including cancelled), order management

## Architecture
- Modular JS files: `main.js` (init), `auth.js` (login/register), `menu.js` (menu), `cart.js` (checkout), `orders.js` (tracking), `admin.js` (dashboard)
- Shared header component injected across all pages
- Central `database` object for users/orders/menuItems
- Storage event listeners for cross-tab data sync
- Responsive grid system with cascade media queries

## Deployment
Designed for static hosting (Vercel, GitHub Pages, etc.). Optional demo accounts in `data/users.json` for testing.
