# CRM Application

A comprehensive, frontend-only Customer Relationship Management (CRM) application built with React, Vite, and Bootstrap. This application uses browser Local Storage for data persistence, providing a full-featured CRM experience without requiring a backend.

## 📋 Features

- **Dashboard**: Overview with key metrics, activity feed, and quick actions
- **Contacts Management**: Add, edit, search, and organize contacts
- **Companies Management**: Manage company profiles and relationships
- **Deals/Pipeline**: Kanban board for managing sales opportunities
- **Tasks Management**: Create and track tasks with priorities and due dates
- **Analytics**: Reports and insights on sales, contacts, and activities
- **Settings**: Data import/export, preferences, and backup/restore

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone or download this repository

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:3000`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## 📁 Project Structure

```
src/
├── components/          # React components
│   ├── layout/         # Layout components (Header, Sidebar, MainLayout)
│   ├── common/         # Reusable components (Button, Modal, Card, etc.)
│   ├── dashboard/      # Dashboard components
│   ├── contacts/       # Contact management components
│   ├── companies/      # Company management components
│   ├── deals/          # Deal/pipeline components
│   ├── tasks/          # Task management components
│   ├── analytics/      # Analytics and reporting components
│   └── settings/       # Settings and configuration components
├── contexts/           # React Context providers
│   ├── CRMContext.jsx  # Main CRM state management
│   └── NotificationContext.jsx  # Toast notifications
├── hooks/              # Custom React hooks
│   ├── useLocalStorage.js
│   ├── useCRM.js
│   └── useNotification.js
├── services/           # Business logic and data services
│   ├── storageService.js      # Local storage operations
│   ├── contactService.js      # Contact CRUD
│   ├── companyService.js      # Company CRUD
│   ├── dealService.js         # Deal CRUD and pipeline
│   ├── taskService.js         # Task CRUD
│   ├── activityService.js     # Activity logging
│   ├── analyticsService.js    # Analytics and metrics
│   └── exportService.js       # Data import/export
├── utils/              # Utility functions
│   ├── constants.js    # App constants
│   ├── validators.js   # Form validation
│   ├── formatters.js   # Data formatting
│   └── helpers.js      # Helper functions
├── styles/             # CSS files
│   ├── variables.css   # CSS variables
│   └── custom.css      # Custom styles
├── App.jsx             # Root component with routing
├── main.jsx            # Application entry point
└── index.css           # Global styles
```

## 🎯 Usage Guide

### Dashboard

The dashboard provides an overview of your CRM data:
- View total counts for contacts, deals, and tasks
- See recent activities
- Access quick actions to create new records
- Monitor pipeline status

### Contacts

Manage your contacts:
- Add new contacts with full details
- Search and filter contacts
- Edit or delete existing contacts
- Tag contacts for easy organization
- Link contacts to companies

### Companies

Organize company information:
- Create company profiles
- Track company details (industry, revenue, employees)
- View associated contacts and deals
- Search and filter companies

### Deals

Manage your sales pipeline:
- View deals in a Kanban board by stage
- Create new opportunities
- Update deal values and probabilities
- Move deals through the pipeline
- Track expected close dates

### Tasks

Stay organized with task management:
- Create tasks with priorities
- Set due dates and reminders
- Mark tasks as complete
- Filter by status and priority
- Link tasks to contacts or deals

### Analytics

Get insights into your business:
- View sales metrics and trends
- Analyze pipeline health
- Track contact growth
- Monitor task completion rates
- Export reports

### Settings

Configure your CRM:
- Import data from CSV files
- Export data to CSV or JSON
- Backup and restore all data
- Manage tags and categories
- Customize preferences

## 💾 Data Storage

All data is stored locally in your browser using Local Storage. This means:
- ✅ No server required
- ✅ Works offline
- ✅ Fast performance
- ✅ Your data stays private
- ⚠️ Data is browser-specific (not synced across devices)
- ⚠️ Clearing browser data will delete your CRM data

**Important**: Use the backup feature in Settings to export your data regularly!

## 📊 Data Import/Export

### Export Data

1. Go to Settings
2. Click "Export" for the data type you want (Contacts, Deals, etc.)
3. Choose CSV or JSON format
4. File will download automatically

### Import Data

1. Go to Settings
2. Click "Import" and select the data type
3. Upload your CSV file
4. Review and confirm the import

### CSV Format

Download templates from the Settings page for the correct CSV format.

## 🎨 Customization

### Theme Colors

Edit `src/styles/variables.css` to customize colors and spacing.

### Adding Features

The application is built with a modular architecture. To add features:
1. Create service functions in `src/services/`
2. Add operations to `CRMContext.jsx`
3. Build UI components in `src/components/`
4. Add routes in `App.jsx` if needed

## 🔧 Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Technology Stack

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **React Router v6** - Client-side routing
- **Bootstrap 5** - UI framework
- **React Bootstrap** - Bootstrap components for React
- **date-fns** - Date formatting and manipulation
- **uuid** - Unique ID generation
- **React Icons** - Icon library

## 📝 Architecture

### State Management

The application uses React Context API for global state management:
- `CRMContext` - Manages all CRM data (contacts, deals, tasks, etc.)
- `NotificationContext` - Handles toast notifications

### Data Layer

Services provide a clean API for data operations:
- **Storage Service** - Low-level localStorage operations
- **Entity Services** - Business logic for each entity type
- **Analytics Service** - Computed metrics and reports
- **Export Service** - Data import/export functionality

### Component Structure

Components follow a container/presentational pattern:
- Page components manage state and logic
- Presentational components focus on UI
- Common components are reusable across the app

## 🐛 Troubleshooting

### App won't start

1. Delete `node_modules` and `package-lock.json`
2. Run `npm install` again
3. Clear browser cache
4. Try `npm run dev` again

### Data not persisting

1. Check that localStorage is enabled in your browser
2. Ensure you're not in private/incognito mode
3. Check browser storage quota (typically 5-10MB)

### Import not working

1. Verify CSV format matches the template
2. Check for special characters or quotes in data
3. Ensure required fields are populated

## 📄 License

MIT License - feel free to use this project for personal or commercial purposes.

## 🤝 Contributing

This is a demonstration project, but feel free to fork and customize it for your needs!

## 📞 Support

For documentation on the architecture and components, see `CLAUDE.md` in the project root.

## 🎓 Learning Resources

This project demonstrates:
- React Hooks (useState, useEffect, useContext, useCallback)
- Context API for state management
- React Router for navigation
- Local Storage for persistence
- Form handling and validation
- CSV parsing and generation
- Responsive design with Bootstrap
- Component composition patterns

## 🚀 Future Enhancements

Potential features to add:
- Real-time collaboration with backend
- Email integration
- Calendar sync
- Custom fields
- Workflow automation
- Mobile app (React Native)
- API integrations
- Team collaboration features

---

**Built with ❤️ using React and Vite**
