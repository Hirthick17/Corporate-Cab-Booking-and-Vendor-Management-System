# Reusable Frontend Components

This directory contains reusable React components for the DashCab application, including Navbar, Header, Sidebar, and Layout components.

## Components Overview

### 1. Layout Component
The main layout wrapper that combines Navbar, Sidebar, and Header components.

**Props:**
- `children`: React elements to render inside the layout
- `user`: User object with properties like `name`, `email`, `role`
- `onLogout`: Function to handle logout
- `title`: Page title
- `subtitle`: Page subtitle
- `breadcrumbs`: Array of breadcrumb objects
- `actions`: Array of action button objects
- `showSidebar`: Boolean to show/hide sidebar (default: true)
- `showHeader`: Boolean to show/hide header (default: true)

**Usage:**
```jsx
import { Layout } from './components';

<Layout
  user={user}
  onLogout={handleLogout}
  title="Dashboard"
  subtitle="Welcome to your dashboard"
  actions={[
    {
      label: 'Add New',
      icon: 'fas fa-plus',
      variant: 'btn-primary',
      onClick: () => console.log('Add new')
    }
  ]}
>
  {/* Your page content */}
</Layout>
```

### 2. Navbar Component
Responsive navigation bar with user authentication status and role-based navigation.

**Props:**
- `user`: User object
- `onLogout`: Logout function

**Features:**
- Responsive design
- Role-based navigation (vendor/company)
- User dropdown menu
- Mobile-friendly hamburger menu

### 3. Header Component
Page header with breadcrumbs, title, subtitle, and action buttons.

**Props:**
- `title`: Page title
- `subtitle`: Page subtitle
- `breadcrumbs`: Array of breadcrumb objects
- `actions`: Array of action button objects
- `showBreadcrumbs`: Boolean to show/hide breadcrumbs (default: true)

**Breadcrumb Object Structure:**
```jsx
{
  label: 'Dashboard',
  path: '/dashboard',
  active: false
}
```

**Action Button Object Structure:**
```jsx
{
  label: 'Add New',
  icon: 'fas fa-plus',
  variant: 'btn-primary',
  size: 'btn-sm',
  onClick: () => {},
  disabled: false,
  type: 'button'
}
```

### 4. Sidebar Component
Collapsible sidebar with role-based navigation menu.

**Props:**
- `user`: User object
- `onLogout`: Logout function
- `isCollapsed`: Boolean for collapsed state
- `onToggleCollapse`: Function to toggle collapse

**Features:**
- Collapsible design
- Role-based menu items
- Submenu support
- Badge notifications
- User profile section

## Required Packages

The following packages are already installed in your project:

### Core Dependencies
- `react`: ^19.1.0
- `react-dom`: ^19.1.0
- `react-router-dom`: ^7.6.2
- `bootstrap`: ^5.3.7
- `axios`: ^1.10.0

### Additional Recommended Packages

To enhance the components, consider installing these packages:

```bash
# For icons (Font Awesome)
npm install @fortawesome/fontawesome-free

# For better form handling
npm install react-hook-form

# For state management
npm install zustand

# For date/time handling
npm install date-fns

# For notifications
npm install react-toastify

# For charts and data visualization
npm install recharts

# For loading states
npm install react-loading-skeleton

# For modals and overlays
npm install react-modal

# For data tables
npm install react-table

# For file uploads
npm install react-dropzone
```

## Installation and Setup

1. **Import the styles** in your main App.jsx or index.js:
```jsx
import './components/styles.css';
```

2. **Add Font Awesome** to your index.html:
```html
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css">
```

3. **Use the components** in your pages:
```jsx
import { Layout, Navbar, Header, Sidebar } from './components';
```

## Styling

The components use Bootstrap 5 classes and custom CSS. The `styles.css` file includes:

- Responsive design
- Smooth animations
- Custom scrollbars
- Hover effects
- Mobile-friendly layouts

## User Object Structure

The components expect a user object with this structure:
```jsx
{
  id: 1,
  name: 'John Doe',
  email: 'john@example.com',
  role: 'vendor' // or 'company'
}
```

## Role-Based Navigation

The components automatically show different navigation items based on user role:

### Vendor Role
- Dashboard
- Bookings
- Live Requests
- Management (Drivers, Vehicles)
- Operations (Manual Booking, Open Market)
- Finance (Invoices)

### Company Role
- Dashboard
- Employee Booking
- All Bookings
- Invoices

## Responsive Design

All components are fully responsive and work on:
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (< 768px)

## Customization

You can customize the components by:

1. **Modifying the styles.css file**
2. **Extending component props**
3. **Creating theme variants**
4. **Adding new menu items**

## Example Usage

See `ExampleUsage.jsx` for complete examples of how to use each component.

## Best Practices

1. **Always provide user object** when using authenticated components
2. **Handle logout properly** to clear user state
3. **Use appropriate icons** from Font Awesome
4. **Test on mobile devices** for responsive behavior
5. **Keep action buttons minimal** to avoid clutter
6. **Use meaningful breadcrumbs** for navigation context 