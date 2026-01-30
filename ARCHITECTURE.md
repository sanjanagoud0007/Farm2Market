# AgroConnect Architecture - Complete Stack

## Overview
AgroConnect is a full-stack web application connecting farmers with distributors. The application uses a modern React frontend communicating with an Express/MongoDB backend.

## Technology Stack

### Frontend
- **Framework:** React 19.2.0 with Hooks
- **Routing:** React Router DOM 7.13.0
- **Styling:** Tailwind CSS 4.1.18 + Custom CSS
- **Build Tool:** Vite 7.2.5
- **HTTP Client:** Native Fetch API

### Backend
- **Server:** Express 4.18.2
- **Database:** MongoDB (local or memory-server)
- **ODM:** Mongoose 7.5.0
- **Dev Tool:** Nodemon
- **Port:** 4000

### DevOps
- **Containerization:** Docker & Docker Compose (optional)
- **Environment:** .env configuration
- **Package Manager:** npm

## Project Structure

```
hackthon/
├── backend/
│   ├── models/
│   │   ├── Crop.js           # Crop schema definition
│   │   └── Requirement.js    # Requirement schema definition
│   ├── routes/
│   │   └── api.js            # All API endpoints (CRUD operations)
│   ├── docker-init/
│   │   └── init.js           # Database initialization script
│   ├── server.js             # Express server setup
│   ├── package.json          # Backend dependencies
│   └── .env                  # Configuration (MONGO_URI, PORT)
│
├── src/
│   ├── services/
│   │   └── api.js            # Centralized API client (NEW)
│   ├── pages/
│   │   ├── FarmerDashboard.jsx         # Browse crops (UPDATED)
│   │   ├── FarmerLogin.jsx             # Farmer authentication
│   │   ├── FarmerRegister.jsx          # Farmer registration
│   │   ├── DistributorDashboard.jsx    # Distributor view
│   │   ├── DistributorLogin.jsx        # Distributor authentication
│   │   ├── DistributorRegister.jsx     # Distributor registration
│   │   ├── RequirementsOverview.jsx    # View requirements (UPDATED)
│   │   ├── ManageRequirements.jsx      # CRUD requirements (UPDATED)
│   │   └── Landing.jsx                 # Home page
│   ├── components/
│   │   ├── CropCard.jsx      # Reusable crop display card
│   │   ├── Navbar.jsx        # Navigation bar
│   │   ├── InputField.jsx    # Form input component
│   │   ├── DistributorSidebar.jsx  # Distributor navigation
│   │   └── ProtectedRoute.jsx      # Auth protection wrapper
│   ├── context/
│   │   └── AuthContext.jsx   # Authentication state management
│   ├── App.jsx               # Root component with routing
│   ├── main.jsx              # React DOM render
│   ├── index.css             # Global styles
│   └── App.css               # App-specific styles
│
├── public/                   # Static assets
├── docker-compose.yml        # Docker services configuration
├── package.json              # Frontend dependencies
├── vite.config.js            # Vite configuration
├── tailwind.config.js        # Tailwind CSS configuration
└── postcss.config.js         # PostCSS configuration
```

## Data Flow

### Farmer Browsing Crops
```
FarmerDashboard Component
    ↓
useEffect Hook (on mount)
    ↓
fetchCrops() [API Service]
    ↓
GET /api/crops [Express Backend]
    ↓
Crop.find() [Mongoose Query]
    ↓
MongoDB Database
    ↓
Response: Array of crop documents
    ↓
setCrops() → Component State
    ↓
Render CropCard components
```

### Creating a Requirement
```
ManageRequirements Component
    ↓
Form submission → handleAddRequirement()
    ↓
createRequirement(formData) [API Service]
    ↓
POST /api/requirements [Express Backend]
    ↓
Requirement.create() [Mongoose]
    ↓
MongoDB Database (Saved)
    ↓
Response: Created document with _id
    ↓
setRequirements() → Update local state
    ↓
Component re-renders with new requirement
```

### Updating Requirement Status
```
ManageRequirements Component (Status Button)
    ↓
toggleStatus(id, currentStatus)
    ↓
updateRequirement(id, {status: newStatus}) [API Service]
    ↓
PUT /api/requirements/:id [Express Backend]
    ↓
Requirement.findByIdAndUpdate() [Mongoose]
    ↓
MongoDB Database (Updated)
    ↓
Response: Updated document
    ↓
setRequirements() → Update local state
    ↓
Component re-renders with new status
```

## API Endpoints Reference

### GET /api/crops
Fetch all available crops
- **Response:** Array of crop objects
```json
[
  {
    "_id": "507f1f77bcf86cd799439011",
    "name": "Wheat",
    "price": 2200,
    "distributor": "Green Farms Co.",
    "location": "Punjab",
    "image": "https://...",
    "createdAt": "2024-01-15T10:30:00Z"
  }
]
```

### GET /api/requirements
Fetch all crop requirements
- **Response:** Array of requirement objects
```json
[
  {
    "_id": "507f1f77bcf86cd799439012",
    "crop": "Wheat",
    "quantity": 500,
    "unit": "quintals",
    "price": 2200,
    "status": "Active",
    "createdAt": "2024-01-15T10:30:00Z"
  }
]
```

### POST /api/requirements
Create a new requirement
- **Body:** 
```json
{
  "crop": "Rice",
  "quantity": 300,
  "unit": "quintals",
  "price": 3500,
  "status": "Active"
}
```
- **Response:** Created requirement object with `_id`

### PUT /api/requirements/:id
Update a requirement
- **Body:** 
```json
{
  "status": "Inactive"
}
```
- **Response:** Updated requirement object

### DELETE /api/requirements/:id
Delete a requirement
- **Response:** Deleted requirement object

## State Management

### Frontend Component State
- **FarmerDashboard:** crops, loading, filterCrop, filterPrice
- **RequirementsOverview:** requirements, loading
- **ManageRequirements:** requirements, loading, formData (crop, quantity, unit, price, image), showForm

### Global State (AuthContext)
- **user:** Current user identifier
- **login/logout:** Authentication functions
- **Protected routes:** ProtectedRoute component

## Environment Configuration

### .env (Backend)
```
MONGO_URI=mongodb://127.0.0.1:27017/agroconnect
PORT=4000
NODE_ENV=development
```

### Frontend API Base URL
```javascript
const API_BASE_URL = 'http://localhost:4000/api';
```

## Error Handling Strategy

### API Service Layer
- Try-catch blocks around all fetch operations
- Console error logging for debugging
- Fallback return values (empty arrays)

### Component Level
- Loading states during data fetching
- User alerts for operation success/failure
- Error logging to console

### Backend Level
- 404 responses for not found
- 400 responses for invalid data
- 500 responses for server errors
- Mongoose validation errors

## Performance Considerations

1. **Lazy Loading:** Components use useEffect with empty dependency array for single load
2. **Lean Queries:** Mongoose queries use .lean() for read-only data
3. **Asset Optimization:** Vite handles code splitting and minification
4. **CSS Utility-First:** Tailwind CSS ensures minimal unused styles

## Security Notes

- Authentication via AuthContext (expandable with JWT)
- ProtectedRoute component for route protection
- CORS enabled on backend
- Environment variables for sensitive config
- No API keys exposed in frontend code

## Deployment Readiness

### Required for Production
- [ ] Implement JWT authentication
- [ ] Add environment-based API URLs
- [ ] Set up HTTPS/SSL
- [ ] Configure database backups
- [ ] Add logging/monitoring
- [ ] Implement rate limiting
- [ ] Add input validation on backend
- [ ] Set up CI/CD pipeline

### Optional Improvements
- [ ] Add image storage service (AWS S3, Cloudinary)
- [ ] Implement caching layer (Redis)
- [ ] Add real-time updates (Socket.io)
- [ ] Implement search/filtering backend-side
- [ ] Add pagination for large datasets
- [ ] Email notifications for new requirements

---

**Architecture Status:** ✅ Complete and Functional
**API Integration:** ✅ Full CRUD operations working
**Database:** ✅ MongoDB connected
**Frontend:** ✅ Real-time data binding
**Testing Status:** Ready for user acceptance testing
