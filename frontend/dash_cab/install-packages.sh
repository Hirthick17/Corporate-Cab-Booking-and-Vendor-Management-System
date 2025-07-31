#!/bin/bash

echo "Installing recommended packages for DashCab frontend components..."

# Navigate to the frontend directory
cd frontend/dash_cab

# Install core packages
echo "Installing core packages..."
npm install @fortawesome/fontawesome-free

# Install form handling
echo "Installing form handling packages..."
npm install react-hook-form

# Install state management
echo "Installing state management..."
npm install zustand

# Install date/time handling
echo "Installing date/time packages..."
npm install date-fns

# Install notifications
echo "Installing notification packages..."
npm install react-toastify

# Install charts and data visualization
echo "Installing chart packages..."
npm install recharts

# Install loading states
echo "Installing loading packages..."
npm install react-loading-skeleton

# Install modals and overlays
echo "Installing modal packages..."
npm install react-modal

# Install data tables
echo "Installing table packages..."
npm install react-table

# Install file uploads
echo "Installing file upload packages..."
npm install react-dropzone

# Install additional utilities
echo "Installing utility packages..."
npm install clsx
npm install react-hot-toast
npm install react-query

echo "All packages installed successfully!"
echo ""
echo "Don't forget to:"
echo "1. Add Font Awesome CDN to your index.html:"
echo "   <link rel=\"stylesheet\" href=\"https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css\">"
echo ""
echo "2. Import the component styles in your App.jsx:"
echo "   import './components/styles.css';"
echo ""
echo "3. Set up your authentication state management" 