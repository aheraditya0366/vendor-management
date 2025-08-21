# Vendor Management System

A modern, responsive vendor management application built with React, Vite, and Tailwind CSS. This application provides a complete solution for managing vendor information with local data persistence.

## 🚀 Features

### Core Functionality
- ✅ **CRUD Operations**: Create, Read, Update, Delete vendors
- ✅ **Search & Filter**: Real-time search by name and status filtering
- ✅ **Responsive Design**: Optimized for mobile, tablet, and desktop
- ✅ **Local Data Persistence**: All data stored in browser's localStorage
- ✅ **Export Functionality**: Export vendor data to CSV and JSON formats

### Data Management
- 🗄️ **localStorage Integration**: Automatic data persistence across browser sessions
- 🔄 **Data Backup**: Export/import functionality for data portability
- 🎯 **Sample Data**: Pre-loaded with sample vendors for testing
- 🧹 **Data Reset**: Reset to initial sample data or clear all data
- 📊 **Real-time Stats**: Dashboard showing vendor statistics

### User Experience
- 🎨 **Modern UI**: Beautiful gradient designs and smooth animations
- 📱 **Mobile-First**: Responsive design with mobile-optimized layouts
- 🔔 **Toast Notifications**: Real-time feedback for user actions
- ⚡ **Fast Performance**: Optimized for speed and smooth interactions
- ♿ **Accessibility**: WCAG compliant with keyboard navigation support

## 🛠️ Technology Stack

- **Frontend**: React 19.1.1
- **Build Tool**: Vite 7.1.2
- **Styling**: Tailwind CSS 3.4.17
- **Icons**: Lucide React 0.540.0
- **Data Storage**: Browser localStorage
- **State Management**: React Context API

## 📦 Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd vendor_management
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## 💾 Data Storage

### localStorage Implementation
The application uses browser's localStorage to persist vendor data:

- **Storage Key**: `vendor_management_data`
- **Data Format**: JSON array of vendor objects
- **Automatic Saving**: Data is saved automatically on every change
- **Data Validation**: Validates data structure on load
- **Fallback**: Uses sample data if localStorage is empty or corrupted

### Data Structure
Each vendor object contains:
```javascript
{
  id: number,
  name: string,
  email: string,
  phone: string,
  status: 'Active' | 'Inactive',
  createdAt: string (ISO date),
  updatedAt: string (ISO date)
}
```

### Data Management Features
- **Export to JSON**: Download complete vendor database
- **Export to CSV**: Download vendor list in spreadsheet format
- **Reset Data**: Restore to original sample vendors
- **Clear All**: Remove all vendor data
- **Welcome Messages**: Notifications about data loading status

## 🎯 Usage

### Adding Vendors
1. Click "Add Vendor" button or use the floating action button (mobile)
2. Fill in the required information (name, email, phone)
3. Select vendor status (Active/Inactive)
4. Click "Add Vendor" to save

### Editing Vendors
1. Click the edit icon (pencil) next to any vendor
2. Modify the information in the form
3. Click "Update Vendor" to save changes

### Deleting Vendors
1. Click the delete icon (trash) next to any vendor
2. Confirm the deletion in the modal dialog
3. The vendor will be permanently removed

### Searching & Filtering
- Use the search bar to find vendors by name
- Use the status filter to show only Active or Inactive vendors
- Combine search and filter for precise results

### Data Management
1. Click the Settings icon in the header
2. Choose from available options:
   - Export data to JSON or CSV
   - Reset to sample data
   - Clear all data

## 📱 Responsive Design

### Mobile (< 640px)
- Card-based vendor layout
- Floating action button for adding vendors
- Stacked form layouts
- Compact navigation

### Tablet (640px - 1024px)
- Hybrid layouts with 2-column grids
- Responsive tables
- Optimized spacing

### Desktop (1024px+)
- Full table view with all columns
- 3-column dashboard stats
- Hover effects and animations
- Complete feature set

## 🔧 Development

### Available Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Project Structure
```
src/
├── App.jsx          # Main application component
├── App.css          # Component-specific styles
├── index.css        # Global styles and Tailwind imports
└── main.jsx         # Application entry point
```

## 🌟 Key Features Explained

### Local Storage Persistence
- Data automatically saves to `localStorage` on every change
- Survives browser refreshes and sessions
- No external database required
- Works offline

### Responsive Table/Card Layout
- Desktop: Full-featured table with all vendor information
- Mobile: Card-based layout optimized for touch interaction
- Automatic layout switching based on screen size

### Toast Notifications
- Success messages for CRUD operations
- Welcome messages on app load
- Error handling with user-friendly messages
- Auto-dismiss after 3 seconds

### Data Export
- **CSV Export**: Compatible with Excel and Google Sheets
- **JSON Export**: Complete data backup with timestamps
- **Filename Convention**: Includes current date for organization

## 🔒 Data Privacy

- All data is stored locally in your browser
- No data is sent to external servers
- Data persists only on the device where it was created
- Clear browser data to remove all vendor information

## 🚀 Future Enhancements

Potential improvements for future versions:
- Import functionality for CSV/JSON files
- Advanced filtering and sorting options
- Vendor categories and tags
- Contact history tracking
- Data synchronization across devices
- Bulk operations (import/export/delete)

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
