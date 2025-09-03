# Collexus Dashboard System

## Overview

The Collexus dashboard system provides role-specific dashboards for different user types (Students, Teachers, and Admins) with a clean, GitHub-inspired design that supports both light and dark modes.

## Dashboard Structure

### Routes

- `/dashboard` - Generic dashboard (redirects to role-specific dashboard)
- `/dashboard/student` - Student dashboard
- `/dashboard/teacher` - Teacher dashboard
- `/dashboard/admin` - Admin dashboard
- `/dashboard/profile` - User profile and settings

### Layout Features

- **Responsive Sidebar Navigation** - Role-specific navigation items
- **Top Navigation Bar** - Logo, theme toggle, and user menu
- **Mobile-Friendly** - Collapsible sidebar with overlay
- **Theme Support** - Light/dark mode with GitHub-style colors
- **Role-Based Access** - Automatic redirection based on user role

## Student Dashboard

### Features

- **Quick Stats**: Enrolled courses, pending assignments, average grade, unread notifications
- **My Courses**: Course progress, grades, and next class information
- **Upcoming Assignments**: Assignment deadlines and submission status
- **Recent Notifications**: Course announcements and updates

### Data Display

- Progress bars for course completion
- Color-coded assignment status badges
- Grade indicators with color coding
- Unread notification indicators

## Teacher Dashboard

### Features

- **Quick Stats**: Active courses, total students, pending grades, new submissions
- **My Courses**: Course management with student counts and assignment counts
- **Assignments**: Assignment creation, grading, and submission tracking
- **Recent Submissions**: Student work requiring attention
- **Announcements**: Course communication management

### Data Display

- Submission progress bars
- Assignment status tracking
- Student submission management
- Course announcement tools

## Admin Dashboard

### Features

- **System Stats**: Total users, courses, assignments, and system health
- **User Management**: User accounts, roles, and permissions
- **Pending Approvals**: User registrations, course proposals, assignment reviews
- **System Reports**: Analytics and downloadable reports
- **Quick Actions**: Common administrative tasks

### Data Display

- System health indicators
- User role badges with color coding
- Approval workflow management
- Report generation status

## Design System

### GitHub-Inspired Theme

- Clean, minimal interface
- Consistent spacing (8px grid system)
- Subtle shadows and borders
- Professional color palette

### Color Scheme

- **Primary**: Blue (#0969da) for main actions
- **Success**: Green for positive states
- **Warning**: Yellow for pending/attention states
- **Danger**: Red for errors/critical states
- **Neutral**: Gray scale for text and borders

### Components

- **Cards**: Consistent padding and border radius
- **Badges**: Role and status indicators
- **Buttons**: Primary, secondary, and outline variants
- **Icons**: Lucide React icon set
- **Typography**: Clear hierarchy with proper contrast

## Technical Implementation

### State Management

- React hooks for local state
- Mock data for demonstration
- API integration ready

### Responsive Design

- Mobile-first approach
- Collapsible sidebar navigation
- Touch-friendly interface elements

### Accessibility

- Semantic HTML structure
- Proper ARIA labels
- Keyboard navigation support
- High contrast ratios

## Getting Started

1. **Login**: Use the login page with valid credentials
2. **Role Detection**: System automatically detects user role
3. **Dashboard Access**: Redirected to appropriate role-specific dashboard
4. **Navigation**: Use sidebar for main navigation, top bar for user actions

## Future Enhancements

- Real-time notifications
- Advanced filtering and search
- Data visualization charts
- Export functionality
- Mobile app support
- Advanced user permissions
- Course management tools
- Assignment submission system
- Grade book integration
- Communication tools

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Development

The dashboard system is built with:

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- shadcn/ui components
- Lucide React icons
- React Hook Form with Zod validation

