# Testing Guide - AgroConnect Full Stack

## Prerequisites

### Ensure Backend is Running
```bash
cd backend
npm run dev
```
Expected output:
```
Connected to MongoDB: mongodb://127.0.0.1:27017/agroconnect
Server listening on port 4000
```

### Ensure Frontend is Running
```bash
npm run dev
```
Expected output:
```
➜  Local:   http://localhost:5173/
```

## Test Scenarios

### 1. Test FarmerDashboard - Crops Loading from Database

**Steps:**
1. Open http://localhost:5173 in browser
2. Click "Farmer Login" or navigate to /farmer/login
3. Login with any test credentials (e.g., username: "farmer1", password: "test")
4. You should be redirected to FarmerDashboard
5. Wait for page to load

**Expected Results:**
- ✅ Crops should appear in a grid layout
- ✅ Crop cards display: crop name, price, distributor, location
- ✅ If database is empty, you'll see sample crops (need to seed database)
- ✅ Filters work: search by crop name, filter by price range
- ✅ No console errors
- ✅ Loading spinner appears briefly while fetching

**Verify in Browser Console:**
```javascript
// Should see successful API call
// GET http://localhost:4000/api/crops → 200 OK
```

### 2. Test RequirementsOverview - View All Requirements

**Steps:**
1. From FarmerDashboard, navigate to Requirements Overview page
2. Wait for page to load

**Expected Results:**
- ✅ Requirements display in table (desktop) or cards (mobile)
- ✅ Shows: Crop name, Quantity, Price, Status
- ✅ Status badges show "Active" (green) or "Inactive" (gray)
- ✅ If no requirements exist, page shows empty state
- ✅ Responsive design works on mobile

### 3. Test ManageRequirements - Create Requirement

**Steps:**
1. Navigate to Manage Requirements page
2. Click "+ Add New Requirement" button
3. Fill in form:
   - Crop Name: "Tomato"
   - Quantity: "150"
   - Unit: "Quintals"
   - Price: "2500"
4. Click "Add Requirement" button
5. Confirm success alert
6. Check if new requirement appears in the list

**Expected Results:**
- ✅ Form disappears after submission
- ✅ Success alert: "Crop requirement added successfully!"
- ✅ New requirement appears at end of grid
- ✅ Requirement has status "Active" by default
- ✅ Data persists on page refresh (checks MongoDB)
- ✅ Delete and Status Toggle buttons appear on card

### 4. Test ManageRequirements - Toggle Status

**Steps:**
1. In Manage Requirements, find any requirement card
2. Click the status button (green "✓ Active" or gray "○ Inactive")
3. Observe the button color and text change

**Expected Results:**
- ✅ Status toggles between Active ↔ Inactive
- ✅ Button color changes (green ↔ gray)
- ✅ Change persists on page refresh
- ✅ API PUT call completes successfully
- ✅ No error alerts

### 5. Test ManageRequirements - Delete Requirement

**Steps:**
1. In Manage Requirements, find any requirement card
2. Click "🗑️ Delete" button
3. Confirm the delete dialog
4. Observe the requirement disappears

**Expected Results:**
- ✅ Delete confirmation dialog appears
- ✅ Requirement disappears from grid after confirmation
- ✅ Success alert: "Requirement deleted successfully!"
- ✅ Deleted item doesn't reappear on page refresh
- ✅ No error alerts

### 6. Test API Directly (Advanced)

**Using Browser DevTools Console:**

```javascript
// Test fetchCrops
const api = await import('http://localhost:5173/src/services/api.js');
const crops = await api.fetchCrops();
console.log(crops); // Should show array of crop objects
```

**Using cURL (in terminal):**

```bash
# Get all crops
curl http://localhost:4000/api/crops

# Get all requirements
curl http://localhost:4000/api/requirements

# Create new requirement
curl -X POST http://localhost:4000/api/requirements \
  -H "Content-Type: application/json" \
  -d '{"crop":"Wheat","quantity":100,"unit":"quintals","price":2200,"status":"Active"}'

# Update requirement status (replace ID with actual _id)
curl -X PUT http://localhost:4000/api/requirements/[ID] \
  -H "Content-Type: application/json" \
  -d '{"status":"Inactive"}'

# Delete requirement (replace ID with actual _id)
curl -X DELETE http://localhost:4000/api/requirements/[ID]
```

### 7. Test Error Handling

**Test Network Error:**
1. Stop backend server (Ctrl+C in backend terminal)
2. Try to load FarmerDashboard
3. Check console for error: "Error loading crops: Failed to fetch"
4. ✅ App should not crash

**Test with Empty Database:**
1. Check MongoDB directly or ensure database is empty
2. All pages should show empty states gracefully
3. ✅ Ability to add new requirements works

### 8. Test Responsive Design

**Desktop (Full Width):**
- ✅ 3-column grid layout on FarmerDashboard
- ✅ Table view on RequirementsOverview
- ✅ 3-column card layout on ManageRequirements

**Tablet (768px):**
- ✅ 2-column grid layout
- ✅ Forms adjust width appropriately

**Mobile (< 576px):**
- ✅ Single column layout
- ✅ Table converts to card view
- ✅ Buttons stack vertically
- ✅ Input fields full width

### 9. Authentication Flow Test

**Test Farmer Path:**
1. Go to http://localhost:5173/farmer/login
2. Enter test credentials
3. Should redirect to /farmer/dashboard
4. Should see welcome message with username
5. Logout button should work

**Test Distributor Path:**
1. Go to http://localhost:5173/distributor/login
2. Enter test credentials
3. Should redirect to /distributor/dashboard
4. Logout should redirect to /distributor/login

**Test Protected Routes:**
1. Try accessing /farmer/dashboard without login
2. Should redirect to /farmer/login
3. Try accessing /distributor/dashboard without login
4. Should redirect to /distributor/login

## Debugging Tips

### Check Backend Logs
```bash
# Terminal showing backend should display:
# [timestamp] GET /api/crops 200
# [timestamp] POST /api/requirements 201
# [timestamp] Connection successful
```

### Check Frontend Errors
```bash
# Open browser DevTools (F12 → Console)
# Look for:
# - Network errors (red)
# - API response status codes
# - Component rendering errors
```

### Check Database
```bash
# Open MongoDB client or mongo shell
use agroconnect
db.crops.find()
db.requirements.find()
```

### Reset Database
```bash
# Clear collections (if needed)
cd backend
npm run seed  # or manually delete data
```

## Known Issues & Workarounds

### Issue: "Cannot find module src/services/api"
- **Solution:** Ensure `src/services/api.js` exists
- **Path:** c:\Users\sanja\OneDrive\Desktop\hackthon\src\services\api.js

### Issue: CORS errors in browser console
- **Solution:** Backend CORS is configured, shouldn't happen
- **Check:** Ensure backend is running on port 4000

### Issue: Requirements show but can't create/delete
- **Solution:** Check browser console for error messages
- **Likely Cause:** MongoDB not connected

### Issue: Page shows loading spinner indefinitely
- **Solution:** Check backend is running (`npm run dev` in backend)
- **Fallback:** Open browser DevTools Network tab to see failed request

## Success Criteria ✅

All tests pass when:
1. ✅ Crops load and display from database
2. ✅ Requirements load and display from database
3. ✅ Can create new requirements
4. ✅ Can toggle requirement status
5. ✅ Can delete requirements
6. ✅ Changes persist on page refresh
7. ✅ No console errors
8. ✅ Responsive design works
9. ✅ Authentication flows work
10. ✅ API calls complete successfully (check Network tab)

---

**Test Status:** Ready for full QA
**Last Updated:** 2024
**Environment:** Local Development (localhost:5173 + localhost:4000)
