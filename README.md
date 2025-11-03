# Learning Management System (LMS)

A modern, responsive Learning Management System built with HTML, CSS, and JavaScript. This web application provides a comprehensive platform for managing courses, tracking progress, and delivering educational content.

## 🚀 Features

### Core Functionality
- **User Dashboard**: Displays enrolled courses, completed courses, certificates, and learning hours
- **Course Management**: Add and remove courses with interactive modal forms
- **Progress Tracking**: Visual progress bars showing completion status for each course
- **Responsive Design**: Fully responsive layout that works on desktop, tablet, and mobile devices
- **Interactive UI**: Modern interface with hover effects, animations, and smooth transitions

### Dashboard Statistics
- Enrolled Courses Count
- Completed Courses Count
- Certificates Earned
- Total Learning Hours

### Course Features
- Course creation with title, description, category, and difficulty level
- Course removal with confirmation dialogs
- Progress tracking with visual progress bars
- Category-based organization (Programming, Design, Business, Marketing, Data Science, Web Development)
- Difficulty levels (Beginner, Intermediate, Advanced)

### Authentication System
- **User Login**: Secure login with email and password validation
- **Demo Accounts**: Pre-configured demo accounts for testing
- **Social Login**: Google and GitHub login options (simulated)
- **Session Management**: Automatic login status checking and logout functionality
- **Form Validation**: Real-time email and password validation with visual feedback

### Payment System
- **Course Enrollment**: Payment required before enrolling in courses
- **Multiple Payment Methods**: Credit/Debit Card, PayPal, Cryptocurrency
- **Secure Payment Form**: Real-time card number formatting and validation
- **Payment Processing**: Simulated payment processing with loading states
- **Success Notifications**: Visual feedback for successful payments
- **Receipt Email**: Automatic email receipt generation

## 🛠️ Technologies Used

- **HTML5**: Semantic structure and accessibility
- **CSS3**: Modern styling with CSS Grid, Flexbox, and CSS Variables
- **JavaScript**: Dynamic content and interactivity
- **Font Awesome**: Icons for enhanced UI
- **Responsive Design**: Mobile-first approach with media queries

## 📁 Project Structure

```
lms-system/
│── index.html          # Main HTML file with embedded CSS and JavaScript
│── login.html          # Login page with authentication system
│── README.md          # Project documentation
```

## 🎨 Design Features

### Color Scheme
- Primary Color: `#2563eb` (Blue)
- Accent Color: `#3b82f6` (Light Blue)
- Success Color: `#10b981` (Green)
- Warning Color: `#f59e0b` (Orange)
- Danger Color: `#ef4444` (Red)

### Responsive Breakpoints
- Desktop: 1200px and above
- Tablet: 768px to 1199px
- Mobile: Below 768px

## 🚀 Getting Started

1. **Clone or Download** the project files
2. **Open** `login.html` in your web browser
3. **Login** using one of the demo accounts or create a new account
4. **Start Using** the LMS platform

### Demo Accounts
- **Student**: `student@lms.com` / `password123`
- **Instructor**: `instructor@lms.com` / `password123`
- **Admin**: `admin@lms.com` / `password123`

No additional setup or installation required!

## 📖 Usage Guide

### Authentication
1. **Login**: Enter your email and password, or use one of the demo accounts
2. **Demo Login**: Click "Demo Login" for instant access with pre-filled credentials
3. **Social Login**: Use Google or GitHub login options (simulated for demo)
4. **Logout**: Click the logout button in the header to sign out

### Viewing Courses
- The dashboard displays enrolled courses in the "Courses in Progress" section
- Recommended courses are shown in the "Recommended Courses" section
- Progress bars indicate completion status for each enrolled course

### Adding a Course
1. Click the "Create New Course" button
2. Fill in the course details:
   - Course Title
   - Description
   - Category (Programming, Design, Business, etc.)
   - Difficulty Level (Beginner, Intermediate, Advanced)
3. Click "Create Course" to add it to your enrolled courses

### Removing a Course
1. Click the "Remove" button on any enrolled course
2. Confirm the deletion in the popup dialog
3. The course will be removed from your enrolled courses

### Enrolling in Recommended Courses
1. Click "Enroll" on any recommended course
2. Complete the payment process using your preferred payment method
3. After successful payment, the course will be moved to your enrolled courses
4. Start learning and track your progress!

### Payment Process
1. **Select Course**: Choose a course from the recommended courses
2. **Payment Modal**: Review course details and price ($49.99)
3. **Payment Method**: Choose between Credit Card, PayPal, or Cryptocurrency
4. **Enter Details**: Fill in payment information (card details, email for receipt)
5. **Process Payment**: Click "Pay" to complete the transaction
6. **Confirmation**: Receive success notification and automatic enrollment

## 🎯 Key Components

### HTML Structure
- **Header**: Logo, navigation, and user profile
- **Main Content**: Dashboard stats, course grids, and interactive elements
- **Modals**: Course creation form and removal confirmation dialog
- **Footer**: Links and copyright information

### CSS Features
- **CSS Variables**: Consistent theming and easy customization
- **Grid Layout**: Responsive course grid system
- **Flexbox**: Flexible header and component layouts
- **Animations**: Smooth transitions and hover effects
- **Media Queries**: Mobile-responsive design

### JavaScript Functionality
- **Dynamic Content**: Course rendering and updates
- **Modal Management**: Form handling and confirmation dialogs
- **Data Management**: Course enrollment and removal
- **Statistics Updates**: Real-time dashboard updates

## 📱 Responsive Design

The application is fully responsive and optimized for:
- **Desktop**: Full feature set with multi-column layouts
- **Tablet**: Adapted layouts with touch-friendly interactions
- **Mobile**: Single-column layouts with optimized spacing

## 🔧 Customization

### Adding New Categories
To add new course categories, modify the category options in the create course form:

```html
<option value="New Category">New Category</option>
```

### Changing Colors
Update the CSS variables in the `:root` selector:

```css
:root {
    --primary-color: #your-color;
    --accent-color: #your-color;
    /* ... other colors */
}
```

### Adding New Features
The modular JavaScript structure makes it easy to add new features:
- Course search functionality
- Course filtering by category/difficulty
- Export progress reports
- User authentication system

## 🎨 UI/UX Features

- **Modern Design**: Clean, professional interface with gradient backgrounds
- **Interactive Elements**: Hover effects, smooth transitions, and visual feedback
- **Accessibility**: Semantic HTML and keyboard navigation support
- **Visual Hierarchy**: Clear typography and spacing for easy scanning
- **Consistent Styling**: Unified design language throughout the application

## 📊 Sample Data

The application includes sample data for demonstration:
- 6 enrolled courses with varying progress levels
- 4 recommended courses across different categories
- Realistic course descriptions and metadata

## 🔮 Future Enhancements

Potential features for future development:
- User authentication and profiles
- Course search and filtering
- Progress export and sharing
- Course ratings and reviews
- Learning path recommendations
- Integration with external learning platforms

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit issues, feature requests, or pull requests.

---

**Built with ❤️ using HTML, CSS, and JavaScript** 