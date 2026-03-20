# Student Registration Project Documentation

## 1. Project Overview

This project is a full-stack student registration system with:

- A Django REST Framework backend for storing student records.
- A React + Vite frontend for student form submission and admin-side record viewing.
- A PostgreSQL database configured in the backend settings.

The application has two major user flows:

1. Students submit a multi-step registration form.
2. Admin users view submitted records through a dashboard with filters.

## 2. High-Level Architecture

```text
Frontend (React + Vite)
    |
    | HTTP requests
    v
Backend (Django + DRF)
    |
    | ORM
    v
PostgreSQL
```

### Main modules

- `frontend/`: React application.
- `backend/`: Django project.
- `backend/students/`: Core student domain app.
- `DEPLOYMENT.md`: Existing server deployment notes.

## 3. Backend Implementation

### 3.1 Tech stack

- Django `4.2.7`
- Django REST Framework `3.14.0`
- django-cors-headers `4.3.1`
- django-filter `23.5`
- psycopg2-binary `2.9.9`
- python-dotenv `1.1.1`
- Pillow `12.0.0`
- drf-yasg `1.21.10`
- gunicorn `21.2.0`

Source: `backend/requirements.txt`

### 3.2 Backend structure

```text
backend/
|-- manage.py
|-- requirements.txt
|-- schooldata/
|   |-- settings.py
|   |-- urls.py
|   |-- wsgi.py
|-- students/
    |-- admin.py
    |-- apps.py
    |-- models.py
    |-- serializers.py
    |-- urls.py
    |-- views.py
    |-- migrations/
```

### 3.3 Data model

The backend stores student data across one main model and four one-to-one related models.

#### `Student`

- `full_name`
- `father_name`
- `email` (unique)
- `mobile_number`
- `gender`
- `created_at`

#### `AcademicInfo`

- `student` (OneToOne with `Student`)
- `college_code`
- `department`
- `academic_year`
- `year_of_study`
- `cgpa`

#### `CourseInterest`

- `student` (OneToOne with `Student`)
- `reason_for_course` as `JSONField`
- `area_of_interest` as `JSONField`
- `skills_to_develop` as `JSONField`

#### `FuturePlans`

- `student` (OneToOne with `Student`)
- `plan_after_graduation`
- `interested_in_abroad`
- `preferred_country`
- `career_goal_type`

#### `AdditionalInfo`

- `student` (OneToOne with `Student`)
- `internship_completed`
- `interested_in_internship`
- `has_certifications`

Source: `backend/students/models.py`

### 3.4 API design

The backend is implemented with `APIView` classes, not DRF viewsets. Student submission is split into separate endpoints per form section.

Base route:

```text
/api/students/
```

Available routes:

| Method | Endpoint | Purpose |
|---|---|---|
| `POST` | `/api/students/personal/` | Create main student record |
| `POST` | `/api/students/academic/` | Save academic information |
| `POST` | `/api/students/course-interest/` | Save interests and skills |
| `POST` | `/api/students/future-plans/` | Save future planning data |
| `POST` | `/api/students/additional/` | Save internship/certification data |
| `GET` | `/api/students/admin/students/` | Return aggregated student records for admin view |

Sources:

- `backend/students/urls.py`
- `backend/students/views.py`
- `backend/schooldata/urls.py`

### 3.5 Submission flow

The backend expects the frontend to submit data in this order:

1. Create `Student` using `/personal/`
2. Read returned `studentId`
3. Submit `AcademicInfo` using `studentId`
4. Submit `CourseInterest` using `studentId`
5. Submit `FuturePlans` using `studentId`
6. Submit `AdditionalInfo` using `studentId`

This is a staged persistence model rather than a single transaction endpoint.

### 3.6 Validation and backend behavior

- `StudentSerializer` creates the base student record.
- Related serializers mark `student` as read-only and attach it in the view.
- Each related section checks:
  - `student` must be present in request data
  - student must exist
  - duplicate one-to-one data is rejected
- `email` uniqueness is enforced by the database/model layer.

### 3.7 Admin aggregation endpoint

`AdminStudentsView` reads all students and manually builds a response object combining:

- student personal info
- academic info
- future plan info
- additional info

Supported query params in code:

- `search`
- `full_name`
- `mobile`
- `department`
- `year_of_study`
- `career_goal`
- `plan_after_graduation`

Returned object example:

```json
{
  "id": 1,
  "full_name": "A Student",
  "email": "student@example.com",
  "mobile": "9876543210",
  "academic_info": {
    "course": "B.Tech",
    "study_year": "3rd Year",
    "cgpa": 8.2
  },
  "future_plan": {
    "plan_after_graduation": "Higher Studies Abroad",
    "career_goal": "Research Career",
    "abroad_interest": true
  },
  "additional_info": {
    "internship_completed": false,
    "internship_interest": true,
    "certification": false
  }
}
```

### 3.8 Backend configuration

The current backend settings include:

- Installed apps:
  - `rest_framework`
  - `corsheaders`
  - `students`
- Middleware includes `CorsMiddleware`
- Time zone: `Asia/Kolkata`
- Static root: `staticfiles/`
- REST permission class: `AllowAny`

### 3.9 Database configuration

The current code is hardcoded to PostgreSQL in `backend/schooldata/settings.py`:

```python
DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.postgresql',
        'NAME': 'student_form',
        'USER': 'postgres',
        'PASSWORD': '2001',
        'HOST': 'localhost',
        'PORT': '5432',
    }
}
```

Important note:

- `load_dotenv()` is present, but the current `DATABASES` block does not use environment variables.
- `DEBUG` is first read from env and later overridden to `False`.

### 3.10 CORS and security behavior

The settings file contains both specific CORS origins and:

```python
CORS_ALLOW_ALL_ORIGINS = True
```

This means all origins are currently allowed, regardless of the explicit whitelist.

## 4. Frontend Implementation

### 4.1 Tech stack

- React `18.2.0`
- Vite `5.1.0`
- Tailwind CSS `3.4.1`
- React Router DOM `7.13.1`
- Axios `1.13.6`
- lucide-react
- react-icons

Source: `frontend/package.json`

### 4.2 Frontend structure

```text
frontend/
|-- index.html
|-- package.json
|-- vite.config.js
|-- src/
    |-- main.jsx
    |-- App.jsx
    |-- index.css
    |-- routers/
    |   |-- AppRoutes.jsx
    |-- pages/
    |   |-- StudentFormPage.jsx
    |   |-- AdminDashboard.jsx
    |-- components/
    |   |-- admin/
    |   |   |-- AdminFilters.jsx
    |   |   |-- StudentFormModal.jsx
    |   |   |-- StudentTable.jsx
    |   |-- layout/
    |       |-- AdminLayout.jsx
    |       |-- Navbar.jsx
    |       |-- Sidebar.jsx
    |-- data/
        |-- mockstudent.js
```

### 4.3 Frontend routing

Routes implemented in `frontend/src/routers/AppRoutes.jsx`:

| Route | Component |
|---|---|
| `/` | Student registration form |
| `/admin` | Admin layout shell |
| `/admin/dashboard` | Dashboard view |
| `/admin/students` | Students view |
| `/admin/academic-info` | Academic info view |
| `/admin/student-interest` | Interest view |
| `/admin/future-planning` | Future planning view |
| `/admin/additional-info` | Additional info view |

All admin pages currently reuse the same `AdminDashboard` page with different titles and descriptions.

### 4.4 Student form implementation

The student form lives in `frontend/src/pages/StudentFormPage.jsx`.

#### Main form characteristics

- Mobile-number entry screen before the form.
- Multi-step form with 5 sections.
- `useReducer` manages form state.
- `useState` manages UI state like `submitted`, `step`, and `formErrors`.
- Validation is handled both:
  - step-by-step using `handleNext`
  - full-form using `validateForm` before final submit

#### Step breakdown

1. Personal Information
2. Academic Information
3. Course Interest and Skills
4. Future Plans
5. Additional Information

#### Controlled inputs

The file defines reusable presentational components:

- `TextInput`
- `SelectInput`
- `CheckboxGroup`
- `RadioGroup`
- `SectionHeader`
- `Alert`
- `Spinner`

### 4.5 Student form API integration

The student form uses `fetch` and posts sequentially to:

```text
https://justklick.co.in/api/students/personal/
https://justklick.co.in/api/students/academic/
https://justklick.co.in/api/students/course-interest/
https://justklick.co.in/api/students/future-plans/
https://justklick.co.in/api/students/additional/
```

Current base URL in code:

```javascript
const API_BASE_URL = "https://justklick.co.in/api/students"
```

Important note:

- A dynamic `VITE_API_URL` approach is commented out.
- The active implementation is hardcoded for local backend access.

### 4.6 Data transformation in frontend

Before submission, the frontend converts UI values:

- `"Yes"` / `"No"` to booleans for backend boolean fields
- `cgpa` via `parseFloat(...)`

However, the select options for CGPA are percentage labels such as:

- `Below 60%`
- `60-70%`
- `70-80%`

This does not align cleanly with the backend `FloatField` for `cgpa`.

### 4.7 Admin panel implementation

The admin UI is composed of:

- `AdminLayout.jsx`
- `Sidebar.jsx`
- `Navbar.jsx`
- `AdminFilters.jsx`
- `AdminDashboard.jsx`
- `StudentTable.jsx`
- `StudentFormModal.jsx`

#### Layout behavior

- Sidebar collapses on smaller screens.
- Filters are shown as:
  - right sidebar on dashboard route
  - horizontal filter panel on other admin routes
- Outlet context passes `filters` and `userName` to child pages.

#### Admin data loading

`AdminDashboard.jsx`:

- Uses `axios.get(...)` for admin data fetch.
- Builds query params from current filters.
- Calls:

```text
https://justklick.co.in/api/students/admin/students/
```

- Falls back to local mock data if the API request fails.

#### Local fallback mode

When the backend request fails:

- `useLocalData` is set to `true`
- data comes from `frontend/src/data/mockstudent.js`
- filtering and pagination are handled locally in the browser

### 4.8 Admin filtering

`AdminFilters.jsx` supports these filter keys:

- `search`
- `full_name`
- `mobile`
- `cgpa`
- `department`
- `year_of_study`
- `plan_after_graduation`
- `career_goal`
- `abroad_interest`
- `internship_completed`
- `internship_interest`
- `certification`

Not all of these are implemented on the backend.

### 4.9 Admin table and modal

`StudentTable.jsx`:

- displays core student information
- shows academic and future-plan summary
- includes `View / Edit` and `Delete` buttons

`StudentFormModal.jsx`:

- displays full student details in a modal
- supports a local edit mode
- expects an `onSave` callback

Important note:

- `AdminDashboard.jsx` passes `onClose` but does not pass `onSave`.
- Delete uses an HTTP `DELETE` request to `/api/students/admin/students/{id}/`, but that backend endpoint is not implemented in the current Django URLs/views.

## 5. End-to-End Data Flow

### Student submission flow

1. User enters mobile number.
2. Form unlocks after a valid 10-digit Indian mobile number.
3. User completes 5 steps.
4. Frontend validates the entire dataset.
5. Frontend creates the base student record.
6. Backend returns `studentId`.
7. Frontend submits the four related sections one by one.
8. Success popup is shown after final API success.

### Admin viewing flow

1. Admin opens `/admin/...` route.
2. `AdminLayout` initializes filters.
3. `AdminDashboard` fetches aggregated student data.
4. Filter changes trigger re-fetch or local filtering.
5. Table renders student rows.
6. Modal opens for a selected student.

## 6. Setup Instructions

### 6.1 Backend local setup

```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

Backend default URL:

```text
https://justklick.co.in/
```

### 6.2 Frontend local setup

```bash
cd frontend
npm install
npm run dev
```

Frontend default URL:

```text
http://127.0.0.1:5173/
```

## 7. Deployment Summary

The repo already includes deployment notes in `DEPLOYMENT.md` for:

- Gunicorn
- Nginx
- PostgreSQL
- same-domain hosting under `justklick.co.in`

Target deployment shape described there:

- frontend served from `/`
- backend API served from `/api/`
- Django admin served from `/admin/`

## 8. Current Implementation Gaps

These are important if this document is used for handover or maintenance.

### Backend gaps

- No update endpoint for admin editing.
- No delete endpoint for admin deletion.
- No pagination in `AdminStudentsView`, although the frontend expects optional paginated responses.
- `cgpa` is stored as `FloatField`, but the frontend sends label-based ranges.
- settings mix env-based and hardcoded configuration.

### Frontend gaps

- API URLs are hardcoded to `127.0.0.1`.
- admin edit modal has UI for save, but no connected save handler.
- several admin routes reuse the same page rather than dedicated domain pages.
- filter values may not match backend values exactly:
  - `year_of_study` filter uses `1`, `2`, `3`, etc. in the UI
  - backend data stores values like `1st Year`, `2nd Year`
- abroad interest filter includes `Maybe` in the UI, but backend stores `interested_in_abroad` as boolean.

## 9. Recommended Improvements

1. Move database and host configuration fully into environment variables.
2. Replace hardcoded frontend API URLs with `VITE_API_URL`.
3. Convert student submission to a single transactional backend endpoint or DRF viewset.
4. Align `cgpa` data type between frontend and backend.
5. Add admin `GET detail`, `PUT/PATCH`, and `DELETE` endpoints.
6. Add backend pagination, filtering, and serializer-based aggregation.
7. Add authentication for admin routes and API access.
8. Add automated tests for form submission and admin APIs.

## 10. File Reference Map

Key implementation files:

- `backend/schooldata/settings.py`
- `backend/schooldata/urls.py`
- `backend/students/models.py`
- `backend/students/serializers.py`
- `backend/students/views.py`
- `backend/students/urls.py`
- `frontend/src/routers/AppRoutes.jsx`
- `frontend/src/pages/StudentFormPage.jsx`
- `frontend/src/pages/AdminDashboard.jsx`
- `frontend/src/components/layout/AdminLayout.jsx`
- `frontend/src/components/admin/AdminFilters.jsx`
- `frontend/src/components/admin/StudentTable.jsx`
- `frontend/src/components/admin/StudentFormModal.jsx`

## 11. Conclusion

This project is a working student registration platform with a clear separation between submission and admin review. The backend is structured around section-wise student data storage, and the frontend implements both the registration workflow and an admin dashboard shell. The main next step for production readiness is to align the frontend and backend contracts, especially around admin CRUD, filtering, configuration, and data types.
