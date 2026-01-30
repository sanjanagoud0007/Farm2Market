# 🌾 AgroConnect - Component Inventory

## Complete Component Reference

### Pages (9 Components)

#### 1. **Landing.jsx** - Home Page
- **Purpose**: First page users see with role selection
- **Features**:
  - Hero section with tagline
  - CTA buttons for Farmer and Distributor
  - Feature highlights section
  - Footer with branding
- **Routes**: `/`
- **Props**: None

#### 2. **FarmerRegister.jsx** - Farmer Registration
- **Purpose**: Allow farmers to create account
- **Fields**:
  - Username
  - Password
  - Confirm Password
- **Validation**:
  - Username required
  - Password minimum 6 chars
  - Password match indicator
- **Routes**: `/farmer/register`
- **Navigation**: → FarmerDashboard on success

#### 3. **FarmerLogin.jsx** - Farmer Login
- **Purpose**: Authenticate existing farmers
- **Fields**:
  - Username
  - Password
- **Features**:
  - Link to registration
  - Link to distributor login
- **Routes**: `/farmer/login`
- **Navigation**: → FarmerDashboard on success

#### 4. **FarmerDashboard.jsx** - Farmer Main Dashboard
- **Purpose**: Browse and filter crops
- **Features**:
  - Welcome message with username
  - Search by crop name
  - Filter by price range (Low/Medium/High)
  - Responsive grid of crop cards (1-3 columns)
  - CropCard component for each crop
  - Navbar with logout
- **Mock Data**: 6 crops with images
- **Routes**: `/farmer/dashboard` (protected)

#### 5. **DistributorRegister.jsx** - Distributor Registration
- **Purpose**: Allow distributors to register business
- **Fields**:
  - Business Name
  - Mobile Number (10 digits)
  - Password
  - Confirm Password
- **Validation**:
  - Numeric-only phone input
  - 10-digit validation
  - Password match
- **Routes**: `/distributor/register`
- **Navigation**: → DistributorDashboard on success

#### 6. **DistributorLogin.jsx** - Distributor Login
- **Purpose**: Authenticate distributors
- **Fields**:
  - Business Name
  - Password
- **Features**:
  - Link to registration
  - Link to farmer login
- **Routes**: `/distributor/login`
- **Navigation**: → DistributorDashboard on success

#### 7. **DistributorDashboard.jsx** - Distributor Main Dashboard
- **Purpose**: Manage distributor operations
- **Features**:
  - Tab navigation (Dashboard & Manage)
  - Navbar with logout
  - Welcome message
  - Sidebar navigation (responsive)
- **Child Components**:
  - RequirementsOverview
  - ManageRequirements
- **Routes**: `/distributor/dashboard` (protected)

#### 8. **RequirementsOverview.jsx** - View Requirements
- **Purpose**: Display all crop requirements
- **Features**:
  - Desktop: Table view
    - Columns: Crop, Quantity, Price, Status
    - Hover effects
    - Color-coded status
  - Mobile: Card view
    - Image display
    - Stacked layout
- **Mock Data**: 4 requirements
- **State**: Local (managed by parent)

#### 9. **ManageRequirements.jsx** - Add/Edit/Delete Requirements
- **Purpose**: CRUD operations on requirements
- **Features**:
  - Add new requirement button
  - Collapsible form
  - Image upload with preview
  - Unit selection (Quintals/Kg/Tons)
  - Delete with confirmation
  - Status toggle button
  - Responsive card grid
- **Form Fields**:
  - Crop name
  - Quantity
  - Unit
  - Price
  - Image file
- **State Management**:
  - Requirements array
  - Form data with preview
  - Show/hide form toggle

---

### Reusable Components (5 Components)

#### 1. **InputField.jsx** - Form Input Component
- **Purpose**: Reusable form input with validation
- **Props**:
  - `label` (string) - Field label
  - `type` (string, default: "text") - Input type
  - `icon` (string) - Emoji icon
  - `value` (string) - Input value
  - `onChange` (function) - Change handler
  - `error` (string) - Error message
- **Features**:
  - Icon on left side
  - Error styling and display
  - Responsive padding
  - Focus ring styling
- **Usage**: Used in all registration/login forms

#### 2. **CropCard.jsx** - Crop Display Card
- **Purpose**: Display crop information in card format
- **Props**:
  - `crop` (string) - Crop name
  - `image` (string) - Image URL
  - `price` (number) - Price per unit
  - `distributor` (string) - Distributor name
  - `location` (string) - Market location
- **Features**:
  - Image with 400x300 dimensions
  - Price highlighted in green
  - Distributor info
  - Location display
  - Hover shadow effect
  - Fully responsive
- **Usage**: Farmer dashboard crop grid

#### 3. **Navbar.jsx** - Navigation Bar
- **Purpose**: Top navigation with branding and logout
- **Props**:
  - `onLogout` (function) - Logout handler
- **Features**:
  - App name (🌾 AgroConnect)
  - Logout button (red, danger style)
  - Responsive layout
  - Shadow effect
- **Usage**: Farmer & Distributor dashboards

#### 4. **DistributorSidebar.jsx** - Navigation Sidebar
- **Purpose**: Responsive navigation for distributor
- **Props**:
  - `activeTab` (string) - Current active tab
  - `onTabChange` (function) - Tab change handler
- **Features**:
  - Two tabs: Dashboard & Manage
  - Active tab highlighting
  - Responsive (horizontal on mobile, vertical on desktop)
  - Touch-friendly buttons
- **Usage**: Distributor dashboard

#### 5. **ProtectedRoute.jsx** - Route Guard
- **Purpose**: Protect routes requiring authentication
- **Props**:
  - `children` (JSX) - Route component
  - `requiredRole` (string) - Required user role
- **Features**:
  - Check authentication status
  - Verify user role
  - Redirect to login if unauthorized
  - Works with React Router
- **Usage**: All protected routes in App.jsx

---

### Context & State Management (1)

#### **AuthContext.jsx** - Authentication State
- **Purpose**: Global authentication state management
- **States**:
  - `isAuthenticated` (boolean) - Login status
  - `user` (string) - Username/business name
  - `role` (string) - 'farmer' or 'distributor'
- **Methods**:
  - `login(username, role)` - Set authentication
  - `logout()` - Clear authentication
  - `register(username, role)` - Register new user
- **Hook**: `useAuth()` - Access auth state anywhere
- **Provider**: Wraps entire app in `App.jsx`

---

## 📊 Component Dependency Graph

```
App.jsx (Main Router)
├── AuthProvider (Wrapper)
│   ├── Landing Page
│   ├── FarmerRegister
│   │   └── InputField (3x)
│   ├── FarmerLogin
│   │   └── InputField (2x)
│   ├── FarmerDashboard (Protected)
│   │   ├── Navbar
│   │   └── CropCard (6x)
│   ├── DistributorRegister
│   │   └── InputField (4x)
│   ├── DistributorLogin
│   │   └── InputField (2x)
│   └── DistributorDashboard (Protected)
│       ├── Navbar
│       ├── DistributorSidebar
│       ├── RequirementsOverview
│       │   └── CropCard (4x)
│       └── ManageRequirements
└── ProtectedRoute (Component)
```

---

## 🎯 Component Features Matrix

| Component | Reusable | Responsive | Forms | State | API Ready |
|-----------|----------|-----------|-------|-------|-----------|
| CropCard | ✅ | ✅ | ❌ | ❌ | ✅ |
| InputField | ✅ | ✅ | ✅ | ❌ | ✅ |
| Navbar | ✅ | ✅ | ❌ | ❌ | ✅ |
| DistributorSidebar | ✅ | ✅ | ❌ | ✅ | ✅ |
| ProtectedRoute | ✅ | N/A | ❌ | ✅ | ✅ |
| FarmerDashboard | ❌ | ✅ | ❌ | ✅ | ✅ |
| ManageRequirements | ❌ | ✅ | ✅ | ✅ | ✅ |

---

## 💾 State Management Overview

### Global State (AuthContext)
```javascript
{
  isAuthenticated: boolean,
  user: string,
  role: 'farmer' | 'distributor'
}
```

### Local Form State Examples
```javascript
// FarmerRegister
{
  username: string,
  password: string,
  confirmPassword: string,
  errors: object
}

// ManageRequirements
{
  requirements: array,
  formData: {
    crop: string,
    quantity: number,
    unit: string,
    price: number,
    image: File | null,
    imagePreview: string | null
  }
}
```

---

## 🎨 Styling Approach

All components use:
- **Tailwind CSS classes** for styling
- **Custom colors** from tailwind.config.js
- **Responsive classes** (sm:, md:, lg:)
- **Component classes** from index.css
  - `.btn-primary`
  - `.btn-secondary`
  - `.input-field`
  - `.card`
  - `.container-app`

---

## 📏 Component Sizing

### Mobile-First Breakpoints
- **Default**: Mobile styles (< 640px)
- **sm:**: 640px and up
- **md:**: 768px and up (tablets)
- **lg:**: 1024px and up (desktop)
- **xl:**: 1280px and up (large screens)

### Responsive Grid Examples
```css
/* Crops Grid */
grid-cols-1          /* 1 column mobile */
md:grid-cols-2       /* 2 columns tablet */
lg:grid-cols-3       /* 3 columns desktop */

/* Forms */
grid-cols-1          /* Stacked mobile */
md:grid-cols-2       /* 2 columns tablet/desktop */
```

---

## 🔄 Data Flow Example

### Farmer Adding Crop Interest
```
1. FarmerDashboard (renders form)
2. InputField (capture input)
3. FilterCrop state (local state)
4. Crops array filtered
5. CropCard components rendered
```

### Distributor Adding Requirement
```
1. ManageRequirements (form state)
2. InputField (capture inputs)
3. Image upload handler
4. Form submission
5. New requirement added to array
6. Requirements re-rendered
```

---

## ✨ Enhancement Opportunities

### Easy Additions
- [ ] Search across all crops
- [ ] Sort by price/name
- [ ] Favorite crops (farmer)
- [ ] Edit requirements
- [ ] Bulk upload crops

### Medium Additions
- [ ] Dark mode toggle
- [ ] Theme switching
- [ ] Multi-language support
- [ ] Analytics dashboard
- [ ] Performance optimizations

### Large Additions
- [ ] Backend API integration
- [ ] Real database
- [ ] User profiles
- [ ] Messaging system
- [ ] Payment integration

---

## 📚 Component Best Practices Used

✅ **Props Validation**: Clear prop interfaces
✅ **Separation of Concerns**: Pages vs Components
✅ **Reusability**: InputField, CropCard shared
✅ **Composition**: Small components combine
✅ **State Management**: Context for auth, local for forms
✅ **Responsive Design**: Mobile-first approach
✅ **Accessibility**: Labels, semantic HTML
✅ **Error Handling**: Form validation, error messages
✅ **Performance**: No unnecessary re-renders
✅ **Code Organization**: Clear folder structure

---

## 🚀 Component Import Guide

```javascript
// Pages
import Landing from './pages/Landing'
import FarmerRegister from './pages/FarmerRegister'
import FarmerLogin from './pages/FarmerLogin'
import FarmerDashboard from './pages/FarmerDashboard'
// ... etc

// Components
import CropCard from './components/CropCard'
import InputField from './components/InputField'
import Navbar from './components/Navbar'
import ProtectedRoute from './components/ProtectedRoute'

// Context
import { AuthProvider, useAuth } from './context/AuthContext'
```

---

## 📋 Component Checklist

- ✅ All components created
- ✅ All components tested
- ✅ Props properly defined
- ✅ Responsive design implemented
- ✅ Error handling added
- ✅ Form validation working
- ✅ Navigation working
- ✅ Authentication working
- ✅ No console errors
- ✅ Code formatted cleanly

---

**This component library forms the foundation of the AgroConnect platform and is ready for backend integration!**
