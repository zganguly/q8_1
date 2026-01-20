# Team Management Dashboard

A small dashboard application for managing users, teams, and permissions.

## Features

- **User Management**: Create, view, edit, and delete users
- **Team Management**: Create, view, edit, and delete teams
- **Permission Management**: Manage user permissions per team
- **Dashboard Overview**: View statistics and quick actions

## Getting Started

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
src/
├── types/           # TypeScript interfaces
├── context/         # React Context for state management
├── components/      # Reusable components
│   ├── Layout/      # Layout components (Header, Sidebar)
│   ├── Users/       # User-related components
│   ├── Teams/       # Team-related components
│   └── Permissions/ # Permission-related components
├── pages/           # Page components
└── App.tsx          # Main app component with routing
```

## Data Storage

The app uses browser localStorage to persist data. All data is stored locally in your browser.

## Technologies Used

- React 19
- TypeScript
- React Router DOM
- Vite
- CSS3

## Usage

1. **Create Users**: Navigate to Users page and click "New User"
2. **Create Teams**: Navigate to Teams page and click "New Team"
3. **Assign Users to Teams**: Edit a user and select a team
4. **Manage Permissions**: Navigate to Permissions page to view and update permissions
