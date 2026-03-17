



// import { memo, useCallback, useMemo, useReducer, useState } from 'react'


// import { ArrowDown, ChevronLeft, ChevronRight, Check } from "lucide-react"

// // ============================================
// // 1️⃣ Validation Function
// // ============================================
// const validateForm = (data) => {
//   const errors = {}

//   // Personal Info
//   if (!data.fullName.trim()) errors.fullName = "Full Name is required"
//   if (!data.fatherName.trim()) errors.fatherName = "Father's Name is required"
  
//   if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
//   errors.email = "Invalid email format"
// }
//   if (!data.mobileNumber.trim()) {
//     errors.mobileNumber = "Mobile number is required"
  
//   }else if (!/^[6-9]\d{9}$/.test(data.mobileNumber)) {
//   errors.mobileNumber = "Mobile number must start with 6,7,8,9 and be 10 digits"
// }
//   if (!data.gender) errors.gender = "Gender is required"

//   // Academic Info
//   if (!data.collegeCode.trim()) errors.collegeCode = "College code is required"
//   if (!data.department) errors.department = "Department is required"
//   if (!data.academicYear) errors.academicYear = "Academic year is required"
//   if (!data.yearOfStudy) errors.yearOfStudy = "Year of study is required"
//   if (!data.cgpa) errors.cgpa = "CGPA/Percentage is required"

//   // Future Plans
//   if (!data.planAfterGraduation) errors.planAfterGraduation = "Plan after graduation is required"
//   if (!data.interestedInAbroad) errors.interestedInAbroad = "Select if interested in going abroad"
//   if (data.interestedInAbroad === "Yes" && !data.preferredCountry) {
//     errors.preferredCountry = "Preferred country is required"
//   }
//   if (!data.careerGoalType) errors.careerGoalType = "Career goal type is required"

//   // Additional Info
//   if (!data.internshipCompleted) errors.internshipCompleted = "Select if internship completed"
//   if (!data.interestedInInternship) errors.interestedInInternship = "Select if interested in internship"
//   if (!data.hasCertifications) errors.hasCertifications = "Select if has certifications"

//   return errors
// }


// // API Configuration
// // ============================================
// // const API_BASE_URL = import.meta.env.VITE_API_URL ||
// //   (import.meta.env.PROD ? 'https://justklick.co.in/api' : 'http://localhost:8000/api')
// const API_BASE_URL = "http://127.0.0.1:8000/api/students"
// // ============================================
// // Form Reducer - Centralized State Management
// // ============================================
// const formReducer = (state, action) => {
//   switch (action.type) {
//     case 'SET_FIELD':
//       return { ...state, [action.field]: action.value }
//     case 'SET_ARRAY_FIELD': {
//       const { field, value, checked } = action
//       return {
//         ...state,
//         [field]: checked
//           ? [...state[field], value]
//           : state[field].filter(item => item !== value)
//       }
//     }
//     case 'RESET':
//       return { ...action.payload }
//     default:
//       return state
//   }
// }

// // ============================================
// // Initial Form Data
// // ============================================
// const createInitialFormData = (mobileNumber = '') => ({
//   // Personal Information
//   fullName: '',
//   fatherName: '',
//   email: '',
//   mobileNumber,
//   gender: '',

//   // Academic Information
//   collegeCode: '',
//   department: '',
//   academicYear: '',
//   yearOfStudy: '',
//   cgpa: '',

//   // Course Interest & Skills
//   reasonForCourse: [],
//   areaOfInterest: [],
//   skillsToDevelop: [],

//   // Future Plans
//   planAfterGraduation: '',
//   interestedInAbroad: '',
//   preferredCountry: '',
//   careerGoalType: '',

//   // Additional Information
//   internshipCompleted: '',
//   interestedInInternship: '',
//   hasCertifications: ''
// })

// // ============================================
// // Memoized Input Component - True Controlled
// // ============================================
// const TextInput = memo(({
//   name,
//   value,
//   onChange,
//   type = 'text',
//   placeholder,
//   required,
//   className,
//   readOnly,
//   error
// }) => (
//   <div>
//     <input
//       type={type}
//       name={name}
//       value={value}
//       onChange={onChange}
//       placeholder={placeholder}
//       required={required}
//       className={className}
//       readOnly={readOnly}
//     />
//     {error && <p className="text-red-500 text-sm mt-1">{error}</p>}  {/* show error */}
//   </div>
// ))
// TextInput.displayName = 'TextInput'

// const SelectInput = memo(({
//   name,
//   value,
//   onChange,
//   options,
//   required,
//   className,
//   disabled,
//   error
// }) => (
//   <div className="relative">

//     <select
//       name={name}
//       value={value}
//       onChange={onChange}
//       required={required}
//       disabled={disabled}
//       className={`${className} appearance-none pr-10`}
//     >
//       {options.map((option) => (
//         <option key={option.value} value={option.value}>
//           {option.label}
//         </option>
//       ))}
//     </select>

//     {/* Arrow icon */}
//     <ArrowDown
//       size={18}
//       className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none"
//     />

//     {error && (
//       <p className="text-red-500 text-sm mt-1">{error}</p>
//     )}

//   </div>
// ))
// // ============================================
// // Memoized Checkbox Group Component
// // ============================================
// const CheckboxGroup = memo(({
//   label,
//   fieldName,
//   options,
//   selectedValues,
//   onChange
// }) => (
//   <div className="mb-8">
//     <label className="block text-sm font-medium text-gray-700 mb-4">
//       {label} <span className="text-gray-500">(Multiple Selection Allowed)</span>
//     </label>
//     <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
//       {options.map((option) => (
//         <label
//           key={option}
//           className="flex items-center p-3 border border-gray-200 rounded-lg hover:bg-purple-50 cursor-pointer transition duration-200"
//         >
//           <input
//             type="checkbox"
//             value={option}
//             checked={selectedValues.includes(option)}
//             onChange={(e) => onChange(e, fieldName)}
//             className="w-4 h-4 text-purple-600 border-gray-300 rounded focus:ring-purple-500"
//           />
//           <span className="ml-3 text-sm text-gray-700">{option}</span>
//         </label>
//       ))}
//     </div>
//   </div>
// ))
// CheckboxGroup.displayName = 'CheckboxGroup'

// // ============================================
// // Memoized Radio Group Component
// // ============================================

// const RadioGroup = memo(({
//   label,
//   name,
//   options,
//   selectedValue,
//   onChange,
//   required,
//   colorClass = 'orange',
//   error
// }) => {

//   const colorClasses = {
//     orange: 'text-orange-600 focus:ring-orange-500',
//     teal: 'text-teal-600 focus:ring-teal-500'
//   }

//   return (
//     <div>

//       <label className="block text-sm font-medium text-gray-700 mb-3">
//         {label} {required && <span className="text-red-500">*</span>}
//       </label>

//       <div className="flex space-x-8">
//         {options.map((option) => (
//           <label key={option} className="flex items-center cursor-pointer">

//             <input
//               type="radio"
//               name={name}
//               value={option}
//               checked={selectedValue === option}
//               onChange={onChange}
//               required={required}
//               className={`w-4 h-4 border-gray-300 ${colorClasses[colorClass]}`}
//             />

//             <span className="ml-2 text-sm text-gray-700">{option}</span>

//           </label>
//         ))}
//       </div>

//       {error && (
//         <p className="text-red-500 text-sm mt-1">{error}</p>
//       )}

//     </div>
//   )

// })
// RadioGroup.displayName = 'RadioGroup'

// // ============================================
// // Section Header Component
// // ============================================
// const SectionHeader = memo(({ number, title, colorClass }) => {
//   const bgColors = {
//     blue: 'bg-blue-500',
//     green: 'bg-green-500',
//     purple: 'bg-purple-500',
//     orange: 'bg-orange-500',
//     teal: 'bg-teal-500'
//   }

//   return (
//     <div className="flex items-center mb-6">
//       <div className={`w-10 h-10 ${bgColors[colorClass]} rounded-full flex items-center justify-center text-white font-bold mr-3`}>
//         {number}
//       </div>
//       <h2 className="text-2xl font-semibold text-gray-800">{title}</h2>
//     </div>
//   )
// })
// SectionHeader.displayName = 'SectionHeader'

// // ============================================
// // Alert Component
// // ============================================
// const Alert = memo(({ type, message }) => {
//   const styles = {
//     success: 'bg-green-100 border-green-400 text-green-700',
//     error: 'bg-red-100 border-red-400 text-red-700'
//   }

//   const icons = {
//     success: (
//       <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
//         <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
//       </svg>
//     ),
//     error: (
//       <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
//         <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
//       </svg>
//     )
//   }

//   return (
//     <div className={`mb-6 p-4 ${styles[type]} border rounded-lg flex items-center`}>
//       {icons[type]}
//       {message}
//     </div>
//   )
// })
// Alert.displayName = 'Alert'

// // ============================================
// // Loading Spinner Component
// // ============================================
// const Spinner = memo(({ className = 'h-5 w-5' }) => (
//   <svg className={`animate-spin -ml-1 mr-3 ${className} text-white`} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
//     <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
//     <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
//   </svg>
// ))
// Spinner.displayName = 'Spinner'

// // ============================================
// // Login Screen Component (simplified - no OTP)
// // ============================================
// const LoginScreen = memo(({
//   mobileNumber,
//   onMobileChange,
//   onContinue
// }) => (
//   <div className="min-h-screen  flex items-center justify-center py-4 px-4"

//     style={{
//       backgroundImage: "url('https://plus.unsplash.com/premium_photo-1691962725044-d80a7145f7ee?q=80&w=2340&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')",
//       backgroundSize: 'cover',
//       backgroundPosition: 'center',
//       backgroundRepeat: 'no-repeat',
//     }}

//   >
//     <div className="max-w-md w-full">
//       {/* Header */}
//       <div className="text-center mb-8">
//         <div className="w-20 h-20 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
//           <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
//           </svg>
//         </div>
//         <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 mb-2">
//           Student Details Form
//         </h1>
//         <p className="text-white">Enter your mobile number to continue</p>
//       </div>

//       {/* Login Card */}
//       <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
//         <div className="space-y-6">
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">
//               Mobile Number
//             </label>
//             <div className="flex">
//               <span className="inline-flex items-center px-4 bg-gray-100 border border-r-0 border-gray-300 rounded-l-lg text-gray-600">
//                 +91
//               </span>
//               <input
//                 type="tel"
//                 value={mobileNumber}
//                 onChange={onMobileChange}
//                 placeholder="Enter 10-digit mobile number"
//                 className="flex-1 px-4 py-3 border border-gray-300 rounded-r-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200"
//               />
//             </div>
//           </div>

//           <button
//             onClick={onContinue}
//             disabled={mobileNumber.length !== 10}
//             className="w-full py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-lg shadow-lg hover:from-blue-700 hover:to-purple-700 transform hover:scale-105 transition duration-300 focus:outline-none focus:ring-4 focus:ring-blue-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
//           >
//             <span className="flex items-center justify-center">
//               <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
//               </svg>
//               Continue to Form
//             </span>
//           </button>
//         </div>
//       </div>

//     </div>

//     {/* Footer */}

//   </div>
// ))
// LoginScreen.displayName = 'LoginScreen'

// // ============================================
// // Student Form Component (moved outside App)
// // ============================================
// const StudentForm = memo(({
//   formData,
//   submitted,
//   error,
//   isSubmitting,
//   selectOptions,
//   checkboxOptions,
//   inputClass,
//   selectClass,
//   futureSelectClass,
//   onFieldChange,
//   onCheckboxChange,
//   onSubmit,
//   onReset,
//    formErrors,
//     setFormErrors,
//    step,
//   setStep,
//   studentId,
//   setStudentId
// // }) => (
// }) => {
// const handleNext = () => {

//   let errors = {}

//   // STEP 1 validation
//   if (step === 1) {
//     if (!formData.fullName.trim()) errors.fullName = "Full Name is required"

//     if (!formData.fatherName.trim()) errors.fatherName = "Father name is required"

//     // if (!formData.email.trim()) {
//     //   errors.email = "Email is required"
//     // } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
//     //   errors.email = "Invalid email format"
//     // }
//     if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
//   errors.email = "Invalid email format"
// }

//     if (!/^[6-9]\d{9}$/.test(formData.mobileNumber)) {
//       errors.mobileNumber = "Mobile number must start with 6,7,8,9 and be 10 digits"
//     }

//     if (!formData.gender) errors.gender = "Gender is required"
//   }

//   // STEP 2 validation
//   if (step === 2) {
//     if (!formData.collegeCode.trim()) errors.collegeCode = "College code is required"
//     if (!formData.department) errors.department = "Department is required"
//     if (!formData.academicYear) errors.academicYear = "Academic year required"
//     if (!formData.yearOfStudy) errors.yearOfStudy = "Year of study required"
//     if (!formData.cgpa) errors.cgpa = "CGPA required"
//   }

//   // STEP 4 validation
//   if (step === 4) {
//     if (!formData.planAfterGraduation) errors.planAfterGraduation = "Plan required"
//     if (!formData.interestedInAbroad) errors.interestedInAbroad = "Select option"
//     if (!formData.careerGoalType) errors.careerGoalType = "Career goal required"
//   }

//   // STEP 5 validation
//   if (step === 5) {
//     if (!formData.internshipCompleted) errors.internshipCompleted = "Select option"
//     if (!formData.interestedInInternship) errors.interestedInInternship = "Select option"
//     if (!formData.hasCertifications) errors.hasCertifications = "Select option"
//   }

//   if (Object.keys(errors).length > 0) {
//     setFormErrors(errors)
//     return
//   }

//   setFormErrors({})
//   setStep(step + 1)
// }
// return (
  
//   <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 py-8 px-4">
//     <div className="max-w-4xl mx-auto">
//       {/* Header */}
//       <div className="text-center mb-8">
//         <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 mb-2">
//           Student Details Form
//         </h1>
//         <p className="text-gray-600">Please fill in all the required information accurately</p>
//       </div>
// {/* 
//       {submitted && <Alert type="success" message="Form submitted successfully!" />} */}
//       {submitted && (
//   <div className="fixed inset-0 flex items-center justify-center z-50">

//     {/* background blur */}
//     <div className="absolute inset-0 bg-black/40 backdrop-blur-sm"></div>

//     {/* popup card */}
//     <div className="relative bg-white rounded-2xl shadow-2xl p-10 text-center max-w-sm w-full mx-4 animate-popup">

//       {/* success icon */}
//       <div className="flex justify-center mb-6">
//         <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">

//           <svg
//             className="w-10 h-10 text-green-600"
//             viewBox="0 0 52 52"
//             fill="none"
//           >
//             <circle
//               cx="26"
//               cy="26"
//               r="25"
//               stroke="currentColor"
//               strokeWidth="2"
//             />
//             <path
//               fill="none"
//               stroke="currentColor"
//               strokeWidth="4"
//               d="M14 27l7 7 16-16"
//             />
//           </svg>

//         </div>
//       </div>

//       <h2 className="text-2xl font-bold text-gray-800 mb-2">
//         Form Submitted!
//       </h2>

//       <p className="text-gray-500">
//         Your details have been successfully submitted.
//       </p>

//     </div>
//   </div>
// )}
//       {error && <Alert type="error" message={error} />}
// {submitted && (
//   <div className="fixed inset-0 flex items-center justify-center z-50">
 
//     {/* background blur */}
//     <div className="absolute inset-0 bg-black/40 backdrop-blur-sm"></div>
 
//     {/* popup card */}
//     <div className="relative bg-white rounded-2xl shadow-2xl p-10 text-center max-w-sm w-full mx-4 animate-popup">
 
//       {/* success icon */}
//       <div className="flex justify-center mb-6">
//         <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
 
//           <svg
//             className="w-10 h-10 text-green-600 checkmark"
//             viewBox="0 0 52 52"
//             fill="none"
//           >
//             <circle
//               cx="26"
//               cy="26"
//               r="25"
//               stroke="currentColor"
//               strokeWidth="2"
//               className="circle"
//             />
//             <path
//               fill="none"
//               stroke="currentColor"
//               strokeWidth="4"
//               d="M14 27l7 7 16-16"
//               className="check"
//             />
//           </svg>
 
//         </div>
//       </div>
 
//       <h2 className="text-2xl font-bold text-gray-800 mb-2">
//        THANK YOU !
//       </h2>
 
//       <p className="text-gray-500">
//         Your details have been successfully submitted.
//       </p>
 
//     </div>
//   </div>
// )}
//       <form onSubmit={onSubmit} className="space-y-8">
//         {/* Section 1: Personal Information */}
//         {/* <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100"> */}
//         {step === 1 && (
// <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
//           <SectionHeader number={1} title="Personal Information" colorClass="blue" />

//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Full Name <span className="text-red-500">*</span>
//               </label>
//               <TextInput
//                 name="fullName"
//                 value={formData.fullName}
//                 onChange={onFieldChange}
//                 required
//                 className={inputClass}
//                 placeholder="Enter your full name"
//                  error={formErrors.fullName} 
//               />
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Father's Name <span className="text-red-500">*</span>
//               </label>
//               <TextInput
//                 name="fatherName"
//                 value={formData.fatherName}
//                 onChange={onFieldChange}
//                 required
//                 className={inputClass}
//                 placeholder="Enter father's name"
//                 error={formErrors.fatherName} 
//               />
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Email ID 
//                 {/* <span className="text-red-500">*</span> */}
//               </label>
//               <TextInput
//                 type="email"
//                 name="email"
//                 value={formData.email}
//                 onChange={onFieldChange}
//                 // required
//                 className={inputClass}
//                 placeholder="example@email.com"
//                 error={formErrors.email} 
//               />
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Mobile Number <span className="text-red-500">*</span>
//               </label>
//               <TextInput
//                 type="tel"
//                 name="mobileNumber"
//                 value={formData.mobileNumber}
//                 onChange={onFieldChange}
//                 required
//                 className={inputClass}
//                 placeholder="Enter 10-digit mobile number"
//                  error={formErrors.mobileNumber} 
//               />
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-3">
//                 Gender <span className="text-red-500">*</span>
//               </label>
//               <div className="flex space-x-8">
//                 {['Male', 'Female'].map((option) => (
//                   <label key={option} className="flex items-center cursor-pointer">
//                     <input
//                       type="radio"
//                       name="gender"
//                       value={option}
//                       checked={formData.gender === option}
//                       onChange={onFieldChange}
//                       required
//                       className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
//                     />
//                     <span className="ml-2 text-sm text-gray-700">{option}</span>
//                   </label>
//                 ))}
//               </div>
//               {formErrors.gender && (
//   <p className="text-red-500 text-sm mt-1">{formErrors.gender}</p>
// )}
//             </div>
//           </div>
//         </div>
        
// )}

//         {/* Section 2: Academic Information */}
//         {/* <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100"> */}
//         {step === 2 && (
// <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
//           <SectionHeader number={2} title="Academic Information" colorClass="green" />

//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 College Code <span className="text-red-500">*</span>
//               </label>
//               <TextInput
//                 name="collegeCode"
//                 value={formData.collegeCode}
//                 onChange={onFieldChange}
//                 required
//                 className={selectClass}
//                 placeholder="Enter college code"
//                 error={formErrors.collegeCode}
//               />
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Department / Course <span className="text-red-500">*</span>
//               </label>
//               <SelectInput
//                 name="department"
//                 value={formData.department}
//                 onChange={onFieldChange}
//                 options={selectOptions.department}
//                 required
//                 className={selectClass}
//                 error={formErrors.department}
//               />
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Academic Year <span className="text-red-500">*</span>
//               </label>
//               <SelectInput
//                 name="academicYear"
//                 value={formData.academicYear}
//                 onChange={onFieldChange}
//                 options={selectOptions.academicYear}
//                 required
//                 className={selectClass}
//                  error={formErrors.academicYear}
//               />
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Year of Study <span className="text-red-500">*</span>
//               </label>
//               <SelectInput
//                 name="yearOfStudy"
//                 value={formData.yearOfStudy}
//                 onChange={onFieldChange}
//                 options={selectOptions.yearOfStudy}
//                 required
//                 className={selectClass}
//                 error={formErrors.yearOfStudy}
//               />
//             </div>

//             <div className="md:col-span-2">
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Current CGPA / Percentage <span className="text-red-500">*</span>
//               </label>
//               <SelectInput
//                 name="cgpa"
//                 value={formData.cgpa}
//                 onChange={onFieldChange}
//                 options={selectOptions.cgpa}
//                 required
//                 className={selectClass}
//                 error={formErrors.cgpa}
//               />
//             </div>
//           </div>
//         </div>
//       )}

//         {/* Section 3: Course Interest & Skills */}
//         {/* <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100"> */}
//         {step === 3 && (
// <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
//           <SectionHeader number={3} title="Course Interest & Skills" colorClass="purple" />

//           <CheckboxGroup
//             label="Reason for Choosing This Course"
//             fieldName="reasonForCourse"
//             options={checkboxOptions.reasonForCourse}
//             selectedValues={formData.reasonForCourse}
//             onChange={onCheckboxChange}
//           />

//           <CheckboxGroup
//             label="Area of Interest"
//             fieldName="areaOfInterest"
//             options={checkboxOptions.areaOfInterest}
//             selectedValues={formData.areaOfInterest}
//             onChange={onCheckboxChange}
//           />

//           <CheckboxGroup
//             label="Skills Want to Develop"
//             fieldName="skillsToDevelop"
//             options={checkboxOptions.skillsToDevelop}
//             selectedValues={formData.skillsToDevelop}
//             onChange={onCheckboxChange}
//           />
//         </div>
        
// )}

//         {/* Section 4: Future Plans */}
//         {/* <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100"> */}
//         {step === 4 && (
// <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
//           <SectionHeader number={4} title="Future Plans" colorClass="orange" />

//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Plan After Graduation <span className="text-red-500">*</span>
//               </label>
//               <SelectInput
//                 name="planAfterGraduation"
//                 value={formData.planAfterGraduation}
//                 onChange={onFieldChange}
//                 options={selectOptions.planAfterGraduation}
//                 required
//                 className={futureSelectClass}
//                 error={formErrors.planAfterGraduation}
//               />
//             </div>

//             <RadioGroup
//               label="Interested in Going Abroad?"
//               name="interestedInAbroad"
//               options={['Yes', 'No', 'Maybe']}
//               selectedValue={formData.interestedInAbroad}
//               onChange={onFieldChange}
//               required
//               colorClass="orange"
//               error={formErrors.interestedInAbroad}
//             />

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Preferred Country (If Abroad)
//               </label>
//               <SelectInput
//                 name="preferredCountry"
//                 value={formData.preferredCountry}
//                 onChange={onFieldChange}
//                 options={selectOptions.preferredCountry}
//                 className={futureSelectClass}
//                 disabled={formData.interestedInAbroad === 'No'}
//               />
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Career Goal Type <span className="text-red-500">*</span>
//               </label>
//               <SelectInput
//                 name="careerGoalType"
//                 value={formData.careerGoalType}
//                 onChange={onFieldChange}
//                 options={selectOptions.careerGoalType}
//                 required
//                 className={futureSelectClass}
//                   error={formErrors.careerGoalType}

//               />
//             </div>
//           </div>
//         </div>
//         )}

//         {/* Section 5: Additional Information */}
//         {/* <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100"> */}
//         {step === 5 && (
// <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
//           <SectionHeader number={5} title="Additional Information" colorClass="teal" />

//           <div className="space-y-6">
//             <RadioGroup
//               label="Internship Completed?"
//               name="internshipCompleted"
//               options={['Yes', 'No']}
//               selectedValue={formData.internshipCompleted}
//               onChange={onFieldChange}
//               required
//               colorClass="teal"
//             />

//             <RadioGroup
//               label="Interested in Internship Opportunities?"
//               name="interestedInInternship"
//               options={['Yes', 'No']}
//               selectedValue={formData.interestedInInternship}
//               onChange={onFieldChange}
//               required
//               colorClass="teal"
//             />

//             <RadioGroup
//               label="Have Certifications?"
//               name="hasCertifications"
//               options={['Yes', 'No']}
//               selectedValue={formData.hasCertifications}
//               onChange={onFieldChange}
//               required
//               colorClass="teal"
//             />
//           </div>
//         </div>
//         )}

//         {/* Submit and Reset Buttons */}
      
//         <div className="flex justify-between pt-8">

// {step > 1 && (
// <button
// type="button"
// onClick={() => setStep(step - 1)}
// // className="px-6 py-3 bg-gray-300 rounded-lg"
// className="px-6 py-3 bg-gray-300 rounded-lg flex items-center gap-2"
// >
// <ChevronLeft size={18}/>
// Previous
// </button>
// )}

// {step < 5 && (
// <button
// type="button"
// onClick={handleNext}
// // className="px-6 py-3 bg-blue-600 text-white rounded-lg"
// className="px-6 py-3 bg-blue-600 text-white rounded-lg flex items-center gap-2"
// >
// Next
// <ChevronRight size={18}/>
// </button>
// )}

// {step === 5 && (
// <button
// type="submit"
// className="px-6 py-3 bg-green-600 text-white rounded-lg"
// >
// Submit
// </button>
// )}

// </div>
//       </form>

//       {/* Footer */}
//       <div className="text-center text-gray-500 text-sm mt-4">
//         <p>© 2026 Student Details Form. All rights reserved.</p>
//       </div>
//     </div>
//   </div>
// )
// })
// StudentForm.displayName = 'StudentForm'

// // ============================================
// // Main App Component
// // ============================================
// function App({ directOpen = false }) {
//   // ============================================
//   // Mobile Number State
//   // ============================================
//   const [mobileNumber, setMobileNumber] = useState('')

//   // ============================================
//   // Form State with Reducer
//   // ============================================
//   const [formData, dispatchForm] = useReducer(formReducer, createInitialFormData())
//   const [submitted, setSubmitted] = useState(false)
//   const [isSubmitting, setIsSubmitting] = useState(false)
//   const [error, setError] = useState(null)
//   const [formErrors, setFormErrors] = useState({})
//   //
//   const [step, setStep] = useState(1)
//   const [studentId, setStudentId] = useState(null)

//   // ============================================
//   // Memoized Initial Form Data for Reset
//   // ============================================
//   const resetFormData = useMemo(() => createInitialFormData(mobileNumber), [mobileNumber])

//   // ============================================
//   // Stable Event Handlers with useCallback
//   // ============================================
//   const handleFieldChange = useCallback((e) => {
//   let { name, value } = e.target

//   if (name === "fullName" || name === "fatherName") {
//     value = value.replace(/[^a-zA-Z\s]/g, '')
//   }

//   if (name === "mobileNumber") {
//     value = value.replace(/\D/g, '').slice(0, 10)
//   }

//   dispatchForm({
//     type: 'SET_FIELD',
//     field: name,
//     value
//   })
// }, [])

//   const handleCheckboxChange = useCallback((e, fieldName) => {
//     const { value, checked } = e.target
//     dispatchForm({ type: 'SET_ARRAY_FIELD', field: fieldName, value, checked })
//   }, [])

//   const handleMobileChange = useCallback((e) => {
//   let value = e.target.value.replace(/\D/g, '')
//   value = value.slice(0, 10)

//   if (value.length === 1 && !/[6-9]/.test(value)) {
//     return
//   }

//   setMobileNumber(value)
// }, [])

//   const handleContinue = useCallback(() => {
//     if (mobileNumber.length !== 10) {
//       alert('Please enter a valid 10-digit mobile number')
//       return
//     }
//     dispatchForm({ type: 'SET_FIELD', field: 'mobileNumber', value: mobileNumber })
//   }, [mobileNumber])

//   const handleReset = useCallback(() => {
//     dispatchForm({ type: 'RESET', payload: resetFormData })
//   }, [resetFormData])

//   const handleSubmit = useCallback(async (e) => {
//     e.preventDefault()
//     const errors = validateForm(formData)
// setFormErrors(errors) // store errors in state

// // Stop submission if there are any errors
// if (Object.keys(errors).length > 0) {
//   setIsSubmitting(false) // stop the spinner
//   return
// }
//     setIsSubmitting(true)
//     setError(null)

//     try {
//       const transformedData = {
//         ...formData,
//         interestedInAbroad: formData.interestedInAbroad === 'Yes',
//         internshipCompleted: formData.internshipCompleted === 'Yes',
//         interestedInInternship: formData.interestedInInternship === 'Yes',
//         hasCertifications: formData.hasCertifications === 'Yes',
//         cgpa: parseFloat(formData.cgpa) || 0,
//       }
// const personalRes = await fetch(`${API_BASE_URL}/personal/`, {
//   method: 'POST',
//   headers: { 'Content-Type': 'application/json' },
//   body: JSON.stringify({
//     full_name: formData.fullName,
//     father_name: formData.fatherName,
//     email: formData.email,
//     mobile_number: formData.mobileNumber,
//     gender: formData.gender
//   }),
// })


// if (!personalRes.ok) {
//   const errorData = await personalRes.json()

//   if (errorData.email) {
//     setFormErrors(prev => ({
//       ...prev,
//       email: errorData.email[0]
//     }))
//     setIsSubmitting(false)
//     return
//   }

//   throw new Error('Failed to submit personal info')
// }

// const personalData = await personalRes.json()
// const studentId = personalData.studentId


// // 2️⃣ Academic

// const academicRes = await fetch(`${API_BASE_URL}/academic/`, {
//   method: 'POST',
//   headers: { 'Content-Type': 'application/json' },
//   body: JSON.stringify({
//     student: studentId,
//     college_code: formData.collegeCode,
//     department: formData.department,
//     academic_year: formData.academicYear,
//     year_of_study: formData.yearOfStudy,
//     cgpa: parseFloat(formData.cgpa) || 0
//   }),
// })

// if (!academicRes.ok) {
//   const errorData = await academicRes.json()
//   throw new Error(errorData.message || 'Failed to submit academic info')
// }

// // 3️⃣ Course Interest


// const courseRes = await fetch(`${API_BASE_URL}/course-interest/`, {
//   method: 'POST',
//   headers: { 'Content-Type': 'application/json' },
//   body: JSON.stringify({
//     student: studentId,
//     reason_for_course: formData.reasonForCourse,
//     area_of_interest: formData.areaOfInterest,
//     skills_to_develop: formData.skillsToDevelop
//   }),
// })

// if (!courseRes.ok) {
//   const errorData = await courseRes.json()
//   throw new Error(errorData.message || 'Failed to submit course interest info')
// }
// // 4️⃣ Future Plans
// // await fetch(`${API_BASE_URL}/future-plans/`, {

// const futureRes = await fetch(`${API_BASE_URL}/future-plans/`, {
//   method: 'POST',
//   headers: { 'Content-Type': 'application/json' },
//   body: JSON.stringify({
//     student: studentId,
//     plan_after_graduation: formData.planAfterGraduation,
//     interested_in_abroad: formData.interestedInAbroad === 'Yes',
//     preferred_country: formData.preferredCountry,
//     career_goal_type: formData.careerGoalType
//   }),
// })

// if (!futureRes.ok) {
//   const errorData = await futureRes.json()
//   throw new Error(errorData.message || 'Failed to submit future plans info')
// }


// // 5️⃣ Additional Info
// const additionalRes = await fetch(`${API_BASE_URL}/additional/`, {
//   method: 'POST',
//   headers: { 'Content-Type': 'application/json' },
//   body: JSON.stringify({
//     student: studentId,
//     internship_completed: formData.internshipCompleted === 'Yes',
//     interested_in_internship: formData.interestedInInternship === 'Yes',
//     has_certifications: formData.hasCertifications === 'Yes'
//   }),
// })

// if (!additionalRes.ok) {
//   const errorData = await additionalRes.json()
//   throw new Error(errorData.message || 'Failed to submit additional info')
// }
      
//       setSubmitted(true)
//       handleReset()
//       setTimeout(() => setSubmitted(false), 5000)
//     } catch (err) {
//       console.error('Submission error:', err)
//       setError(err.message || 'Failed to submit form. Please try again.')
//     } finally {
//       setIsSubmitting(false)
//     }
//   }, [formData, handleReset])

//   // ============================================
//   // Memoized Options Data
//   // ============================================
//   const selectOptions = useMemo(() => ({
//     department: [
//       { value: '', label:  'Select Course' },
//       { value: 'B.Tech', label: 'B.Tech' },
//       { value: 'B.Sc', label: 'B.Sc' },
//       { value: 'B.Com', label: 'B.Com' },
//       { value: 'BBA', label: 'BBA' },
//       { value: 'BA', label: 'BA' },
//       { value: 'M.Tech', label: 'M.Tech' },
//       { value: 'M.Sc', label: 'M.Sc' },
//       { value: 'MBA', label: 'MBA' },
//       { value: 'MCA', label: 'MCA' },
//       { value: 'Other', label: 'Other' }
//     ],
//     academicYear: [
//       { value: '', label: 'Select Academic Year' },
//       { value: '2023-2024', label: '2023–2024' },
//       { value: '2024-2025', label: '2024–2025' },
//       { value: '2025-2026', label: '2025–2026' },
//       { value: '2026-2027', label: '2026–2027' },
//       { value: 'Other', label: 'Other' }
//     ],
//     yearOfStudy: [
//       { value: '', label: 'Select Year of Study' },
//       { value: '1st Year', label: '1st Year' },
//       { value: '2nd Year', label: '2nd Year' },
//       { value: '3rd Year', label: '3rd Year' },
//       { value: '4th Year', label: '4th Year' },
//       { value: '5th Year', label: '5th Year' }
//     ],
//     cgpa: [
//       { value: '', label: 'Select CGPA / Percentage Range' },
//       { value: 'Below 60%', label: 'Below 60%' },
//       { value: '60-70%', label: '60–70%' },
//       { value: '70-80%', label: '70–80%' },
//       { value: '80-90%', label: '80–90%' },
//       { value: 'Above 90%', label: 'Above 90%' }
//     ],
//     planAfterGraduation: [
//       { value: '', label: 'Select Plan After Graduation' },
//       { value: 'Higher Studies in India', label: 'Higher Studies in India' },
//       { value: 'Higher Studies Abroad', label: 'Higher Studies Abroad' },
//       { value: 'Job in India', label: 'Job in India' },
//       { value: 'Job Abroad', label: 'Job Abroad' },
//       { value: 'Start a Business', label: 'Start a Business' },
//       { value: 'Competitive Exams', label: 'Competitive Exams' },
//       { value: 'Not Decided', label: 'Not Decided' }
//     ],
//     preferredCountry: [
//       { value: '', label: 'Select Preferred Country' },
//       { value: 'USA', label: 'USA' },
//       { value: 'UK', label: 'UK' },
//       { value: 'Canada', label: 'Canada' },
//       { value: 'Australia', label: 'Australia' },
//       { value: 'Germany', label: 'Germany' },
//       { value: 'Other', label: 'Other' }
//     ],
//     careerGoalType: [
//       { value: '', label: 'Select Career Goal Type' },
//       { value: 'Technical Career', label: 'Technical Career' },
//       { value: 'Management Career', label: 'Management Career' },
//       { value: 'Research Career', label: 'Research Career' },
//       { value: 'Government Sector', label: 'Government Sector' },
//       { value: 'Business / Startup', label: 'Business / Startup' },
//       { value: 'Undecided', label: 'Undecided' }
//     ]
//   }), [])

//   const checkboxOptions = useMemo(() => ({
//     reasonForCourse: ['Personal Interest', 'Family Suggestion', 'Job Opportunities', 'Business Purpose', 'Higher Studies Plan', 'Other'],
//     areaOfInterest: ['Core Subjects', 'Research', 'Software / Technical', 'Management', 'Entrepreneurship', 'Government Jobs', 'Private Sector Jobs'],
//     skillsToDevelop: ['Communication Skills', 'Technical Skills', 'Programming', 'Leadership', 'Problem Solving', 'Public Speaking', 'Analytical Skills']
//   }), [])

//   // ============================================
//   // Input Class Names
//   // ============================================
//   const inputBaseClass = "w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:border-transparent transition duration-200"
//   const inputClass = `${inputBaseClass} hover:border-blue-400 focus:ring-blue-500`
//   const selectClass = `${inputBaseClass} hover:border-green-400 focus:ring-green-500 bg-white`
//   const futureSelectClass = `${inputBaseClass} hover:border-orange-400 focus:ring-orange-500 bg-white`

//   // ============================================
//   // Render based on mobile number state
//   // ============================================
//   // const hasEnteredMobile = mobileNumber.length === 10
//   const hasEnteredMobile = /^[6-9]\d{9}$/.test(mobileNumber)
//   const shouldShowForm = directOpen || hasEnteredMobile

//   return shouldShowForm ? (
//     <StudentForm
//       formData={formData}
//       submitted={submitted}
//       error={error}
//       isSubmitting={isSubmitting}
//       selectOptions={selectOptions}
//       checkboxOptions={checkboxOptions}
//       inputClass={inputClass}
//       selectClass={selectClass}
//       futureSelectClass={futureSelectClass}
//       onFieldChange={handleFieldChange}
//       onCheckboxChange={handleCheckboxChange}
//       onSubmit={handleSubmit}
//       onReset={handleReset}
//        formErrors={formErrors}
//         setFormErrors={setFormErrors}

//         step={step}
//     setStep={setStep}
//     studentId={studentId}
//     setStudentId={setStudentId}
//     />
//   ) : (
//     <LoginScreen
//       mobileNumber={mobileNumber}
//       onMobileChange={handleMobileChange}
//       onContinue={handleContinue}
//     />
//   )
// }

// export default App








// import { memo, useCallback, useMemo, useReducer, useState } from 'react'


// import { ArrowDown, ChevronLeft, ChevronRight, Check } from "lucide-react"

// // ============================================
// // 1️⃣ Validation Function
// // ============================================
// const validateForm = (data) => {
//   const errors = {}

//   // Personal Info
//   if (!data.fullName.trim()) errors.fullName = "Full Name is required"
//   if (!data.fatherName.trim()) errors.fatherName = "Father's Name is required"
  
//   if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
//   errors.email = "Invalid email format"
// }
//   if (!data.mobileNumber.trim()) {
//     errors.mobileNumber = "Mobile number is required"
  
//   }else if (!/^[6-9]\d{9}$/.test(data.mobileNumber)) {
//   errors.mobileNumber = "Mobile number must start with 6,7,8,9 and be 10 digits"
// }
//   if (!data.gender) errors.gender = "Gender is required"

//   // Academic Info
//   if (!data.collegeCode.trim()) errors.collegeCode = "College code is required"
//   if (!data.department) errors.department = "Department is required"
//   if (!data.academicYear) errors.academicYear = "Academic year is required"
//   if (!data.yearOfStudy) errors.yearOfStudy = "Year of study is required"
//   if (!data.cgpa) errors.cgpa = "CGPA/Percentage is required"

//   // Future Plans
//   if (!data.planAfterGraduation) errors.planAfterGraduation = "Plan after graduation is required"
//   if (!data.interestedInAbroad) errors.interestedInAbroad = "Select if interested in going abroad"
//   if (data.interestedInAbroad === "Yes" && !data.preferredCountry) {
//     errors.preferredCountry = "Preferred country is required"
//   }
//   if (!data.careerGoalType) errors.careerGoalType = "Career goal type is required"

//   // Additional Info
//   if (!data.internshipCompleted) errors.internshipCompleted = "Select if internship completed"
//   if (!data.interestedInInternship) errors.interestedInInternship = "Select if interested in internship"
//   if (!data.hasCertifications) errors.hasCertifications = "Select if has certifications"

//   return errors
// }


// // API Configuration
// // ============================================
// // const API_BASE_URL = import.meta.env.VITE_API_URL ||
// //   (import.meta.env.PROD ? 'https://justklick.co.in/api' : 'http://localhost:8000/api')
// const API_BASE_URL = "http://127.0.0.1:8000/api/students"
// // ============================================
// // Form Reducer - Centralized State Management
// // ============================================
// const formReducer = (state, action) => {
//   switch (action.type) {
//     case 'SET_FIELD':
//       return { ...state, [action.field]: action.value }
//     case 'SET_ARRAY_FIELD': {
//       const { field, value, checked } = action
//       return {
//         ...state,
//         [field]: checked
//           ? [...state[field], value]
//           : state[field].filter(item => item !== value)
//       }
//     }
//     case 'RESET':
//       return { ...action.payload }
//     default:
//       return state
//   }
// }

// // ============================================
// // Initial Form Data
// // ============================================
// const createInitialFormData = (mobileNumber = '') => ({
//   // Personal Information
//   fullName: '',
//   fatherName: '',
//   email: '',
//   mobileNumber,
//   gender: '',

//   // Academic Information
//   collegeCode: '',
//   department: '',
//   academicYear: '',
//   yearOfStudy: '',
//   cgpa: '',

//   // Course Interest & Skills
//   reasonForCourse: [],
//   areaOfInterest: [],
//   skillsToDevelop: [],

//   // Future Plans
//   planAfterGraduation: '',
//   interestedInAbroad: '',
//   preferredCountry: '',
//   careerGoalType: '',

//   // Additional Information
//   internshipCompleted: '',
//   interestedInInternship: '',
//   hasCertifications: ''
// })

// // ============================================
// // Memoized Input Component - True Controlled
// // ============================================
// const TextInput = memo(({
//   name,
//   value,
//   onChange,
//   type = 'text',
//   placeholder,
//   required,
//   className,
//   readOnly,
//   error
// }) => (
//   <div>
//     <input
//       type={type}
//       name={name}
//       value={value}
//       onChange={onChange}
//       placeholder={placeholder}
//       required={required}
//       className={className}
//       readOnly={readOnly}
//     />
//     {error && <p className="text-red-500 text-sm mt-1">{error}</p>}  {/* show error */}
//   </div>
// ))
// TextInput.displayName = 'TextInput'

// const SelectInput = memo(({
//   name,
//   value,
//   onChange,
//   options,
//   required,
//   className,
//   disabled,
//   error
// }) => (
//   <div className="relative">

//     <select
//       name={name}
//       value={value}
//       onChange={onChange}
//       required={required}
//       disabled={disabled}
//       className={`${className} appearance-none pr-10`}
//     >
//       {options.map((option) => (
//         <option key={option.value} value={option.value}>
//           {option.label}
//         </option>
//       ))}
//     </select>

//     {/* Arrow icon */}
//     <ArrowDown
//       size={18}
//       className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none"
//     />

//     {error && (
//       <p className="text-red-500 text-sm mt-1">{error}</p>
//     )}

//   </div>
// ))
// // ============================================
// // Memoized Checkbox Group Component
// // ============================================
// const CheckboxGroup = memo(({
//   label,
//   fieldName,
//   options,
//   selectedValues,
//   onChange
// }) => (
//   <div className="mb-8">
//     <label className="block text-sm font-medium text-gray-700 mb-4">
//       {label} <span className="text-gray-500">(Multiple Selection Allowed)</span>
//     </label>
//     <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
//       {options.map((option) => (
//         <label
//           key={option}
//           className="flex items-center p-3 border border-gray-200 rounded-lg hover:bg-purple-50 cursor-pointer transition duration-200"
//         >
//           <input
//             type="checkbox"
//             value={option}
//             checked={selectedValues.includes(option)}
//             onChange={(e) => onChange(e, fieldName)}
//             className="w-4 h-4 text-purple-600 border-gray-300 rounded focus:ring-purple-500"
//           />
//           <span className="ml-3 text-sm text-gray-700">{option}</span>
//         </label>
//       ))}
//     </div>
//   </div>
// ))
// CheckboxGroup.displayName = 'CheckboxGroup'

// // ============================================
// // Memoized Radio Group Component
// // ============================================

// const RadioGroup = memo(({
//   label,
//   name,
//   options,
//   selectedValue,
//   onChange,
//   required,
//   colorClass = 'orange',
//   error
// }) => {

//   const colorClasses = {
//     orange: 'text-orange-600 focus:ring-orange-500',
//     teal: 'text-teal-600 focus:ring-teal-500'
//   }

//   return (
//     <div>

//       <label className="block text-sm font-medium text-gray-700 mb-3">
//         {label} {required && <span className="text-red-500">*</span>}
//       </label>

//       <div className="flex space-x-8">
//         {options.map((option) => (
//           <label key={option} className="flex items-center cursor-pointer">

//             <input
//               type="radio"
//               name={name}
//               value={option}
//               checked={selectedValue === option}
//               onChange={onChange}
//               required={required}
//               className={`w-4 h-4 border-gray-300 ${colorClasses[colorClass]}`}
//             />

//             <span className="ml-2 text-sm text-gray-700">{option}</span>

//           </label>
//         ))}
//       </div>

//       {error && (
//         <p className="text-red-500 text-sm mt-1">{error}</p>
//       )}

//     </div>
//   )

// })
// RadioGroup.displayName = 'RadioGroup'

// // ============================================
// // Section Header Component
// // ============================================
// const SectionHeader = memo(({ number, title, colorClass }) => {
//   const bgColors = {
//     blue: 'bg-blue-500',
//     green: 'bg-green-500',
//     purple: 'bg-purple-500',
//     orange: 'bg-orange-500',
//     teal: 'bg-teal-500'
//   }

//   return (
//     <div className="flex items-center mb-6">
//       <div className={`w-10 h-10 ${bgColors[colorClass]} rounded-full flex items-center justify-center text-white font-bold mr-3`}>
//         {number}
//       </div>
//       <h2 className="text-2xl font-semibold text-gray-800">{title}</h2>
//     </div>
//   )
// })
// SectionHeader.displayName = 'SectionHeader'

// // ============================================
// // Alert Component
// // ============================================
// const Alert = memo(({ type, message }) => {
//   const styles = {
//     success: 'bg-green-100 border-green-400 text-green-700',
//     error: 'bg-red-100 border-red-400 text-red-700'
//   }

//   const icons = {
//     success: (
//       <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
//         <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
//       </svg>
//     ),
//     error: (
//       <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
//         <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
//       </svg>
//     )
//   }

//   return (
//     <div className={`mb-6 p-4 ${styles[type]} border rounded-lg flex items-center`}>
//       {icons[type]}
//       {message}
//     </div>
//   )
// })
// Alert.displayName = 'Alert'

// // ============================================
// // Loading Spinner Component
// // ============================================
// const Spinner = memo(({ className = 'h-5 w-5' }) => (
//   <svg className={`animate-spin -ml-1 mr-3 ${className} text-white`} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
//     <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
//     <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
//   </svg>
// ))
// Spinner.displayName = 'Spinner'

// // ============================================
// // Login Screen Component (simplified - no OTP)
// // ============================================
// const LoginScreen = memo(({
//   mobileNumber,
//   onMobileChange,
//   onContinue
// }) => (
//   <div className="min-h-screen  flex items-center justify-center py-4 px-4"

//     style={{
//       backgroundImage: "url('https://plus.unsplash.com/premium_photo-1691962725044-d80a7145f7ee?q=80&w=2340&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')",
//       backgroundSize: 'cover',
//       backgroundPosition: 'center',
//       backgroundRepeat: 'no-repeat',
//     }}

//   >
//     <div className="max-w-md w-full">
//       {/* Header */}
//       <div className="text-center mb-8">
//         <div className="w-20 h-20 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
//           <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
//           </svg>
//         </div>
//         <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 mb-2">
//           Student Details Form
//         </h1>
//         <p className="text-white">Enter your mobile number to continue</p>
//       </div>

//       {/* Login Card */}
//       <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
//         <div className="space-y-6">
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">
//               Mobile Number
//             </label>
//             <div className="flex">
//               <span className="inline-flex items-center px-4 bg-gray-100 border border-r-0 border-gray-300 rounded-l-lg text-gray-600">
//                 +91
//               </span>
//               <input
//                 type="tel"
//                 value={mobileNumber}
//                 onChange={onMobileChange}
//                 placeholder="Enter 10-digit mobile number"
//                 className="flex-1 px-4 py-3 border border-gray-300 rounded-r-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200"
//               />
//             </div>
//           </div>

//           <button
//             onClick={onContinue}
//             disabled={mobileNumber.length !== 10}
//             className="w-full py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-lg shadow-lg hover:from-blue-700 hover:to-purple-700 transform hover:scale-105 transition duration-300 focus:outline-none focus:ring-4 focus:ring-blue-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
//           >
//             <span className="flex items-center justify-center">
//               <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
//               </svg>
//               Continue to Form
//             </span>
//           </button>
//         </div>
//       </div>

//     </div>

//     {/* Footer */}

//   </div>
// ))
// LoginScreen.displayName = 'LoginScreen'

// // ============================================
// // Student Form Component (moved outside App)
// // ============================================
// const StudentForm = memo(({
//   formData,
//   submitted,
//   error,
//   isSubmitting,
//   selectOptions,
//   checkboxOptions,
//   inputClass,
//   selectClass,
//   futureSelectClass,
//   onFieldChange,
//   onCheckboxChange,
//   onSubmit,
//   onReset,
//    formErrors,
//     setFormErrors,
//    step,
//   setStep,
//   studentId,
//   setStudentId
// // }) => (
// }) => {
// const handleNext = () => {

//   let errors = {}

//   // STEP 1 validation
//   if (step === 1) {
//     if (!formData.fullName.trim()) errors.fullName = "Full Name is required"

//     if (!formData.fatherName.trim()) errors.fatherName = "Father name is required"

//     // if (!formData.email.trim()) {
//     //   errors.email = "Email is required"
//     // } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
//     //   errors.email = "Invalid email format"
//     // }
//     if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
//   errors.email = "Invalid email format"
// }

//     if (!/^[6-9]\d{9}$/.test(formData.mobileNumber)) {
//       errors.mobileNumber = "Mobile number must start with 6,7,8,9 and be 10 digits"
//     }

//     if (!formData.gender) errors.gender = "Gender is required"
//   }

//   // STEP 2 validation
//   if (step === 2) {
//     if (!formData.collegeCode.trim()) errors.collegeCode = "College code is required"
//     if (!formData.department) errors.department = "Department is required"
//     if (!formData.academicYear) errors.academicYear = "Academic year required"
//     if (!formData.yearOfStudy) errors.yearOfStudy = "Year of study required"
//     if (!formData.cgpa) errors.cgpa = "CGPA required"
//   }

//   // STEP 4 validation
//   if (step === 4) {
//     if (!formData.planAfterGraduation) errors.planAfterGraduation = "Plan required"
//     if (!formData.interestedInAbroad) errors.interestedInAbroad = "Select option"
//     if (!formData.careerGoalType) errors.careerGoalType = "Career goal required"
//   }

//   // STEP 5 validation
//   if (step === 5) {
//     if (!formData.internshipCompleted) errors.internshipCompleted = "Select option"
//     if (!formData.interestedInInternship) errors.interestedInInternship = "Select option"
//     if (!formData.hasCertifications) errors.hasCertifications = "Select option"
//   }

//   if (Object.keys(errors).length > 0) {
//     setFormErrors(errors)
//     return
//   }

//   setFormErrors({})
//   setStep(step + 1)
// }
// return (
  
//   <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 py-8 px-4">
//     <div className="max-w-4xl mx-auto">
//       {/* Header */}
//       <div className="text-center mb-8">
//         <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 mb-2">
//           Student Details Form
//         </h1>
//         <p className="text-gray-600">Please fill in all the required information accurately</p>
//       </div>
// {/* 
//       {submitted && <Alert type="success" message="Form submitted successfully!" />} */}
//       {submitted && (
//   <div className="fixed inset-0 flex items-center justify-center z-50">

//     {/* background blur */}
//     <div className="absolute inset-0 bg-black/40 backdrop-blur-sm"></div>

//     {/* popup card */}
//     <div className="relative bg-white rounded-2xl shadow-2xl p-10 text-center max-w-sm w-full mx-4 animate-popup">

//       {/* success icon */}
//       <div className="flex justify-center mb-6">
//         <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">

//           <svg
//             className="w-10 h-10 text-green-600"
//             viewBox="0 0 52 52"
//             fill="none"
//           >
//             <circle
//               cx="26"
//               cy="26"
//               r="25"
//               stroke="currentColor"
//               strokeWidth="2"
//             />
//             <path
//               fill="none"
//               stroke="currentColor"
//               strokeWidth="4"
//               d="M14 27l7 7 16-16"
//             />
//           </svg>

//         </div>
//       </div>

//       <h2 className="text-2xl font-bold text-gray-800 mb-2">
//         Form Submitted!
//       </h2>

//       <p className="text-gray-500">
//         Your details have been successfully submitted.
//       </p>

//     </div>
//   </div>
// )}
//       {error && <Alert type="error" message={error} />}
// {submitted && (
//   <div className="fixed inset-0 flex items-center justify-center z-50">
 
//     {/* background blur */}
//     <div className="absolute inset-0 bg-black/40 backdrop-blur-sm"></div>
 
//     {/* popup card */}
//     <div className="relative bg-white rounded-2xl shadow-2xl p-10 text-center max-w-sm w-full mx-4 animate-popup">
 
//       {/* success icon */}
//       <div className="flex justify-center mb-6">
//         <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
 
//           <svg
//             className="w-10 h-10 text-green-600 checkmark"
//             viewBox="0 0 52 52"
//             fill="none"
//           >
//             <circle
//               cx="26"
//               cy="26"
//               r="25"
//               stroke="currentColor"
//               strokeWidth="2"
//               className="circle"
//             />
//             <path
//               fill="none"
//               stroke="currentColor"
//               strokeWidth="4"
//               d="M14 27l7 7 16-16"
//               className="check"
//             />
//           </svg>
 
//         </div>
//       </div>
 
//       <h2 className="text-2xl font-bold text-gray-800 mb-2">
//        THANK YOU !
//       </h2>
 
//       <p className="text-gray-500">
//         Your details have been successfully submitted.
//       </p>
 
//     </div>
//   </div>
// )}
//       <form onSubmit={onSubmit} className="space-y-8">
//         {/* Section 1: Personal Information */}
//         {/* <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100"> */}
//         {step === 1 && (
// <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
//           <SectionHeader number={1} title="Personal Information" colorClass="blue" />

//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Full Name <span className="text-red-500">*</span>
//               </label>
//               <TextInput
//                 name="fullName"
//                 value={formData.fullName}
//                 onChange={onFieldChange}
//                 required
//                 className={inputClass}
//                 placeholder="Enter your full name"
//                  error={formErrors.fullName} 
//               />
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Father's Name <span className="text-red-500">*</span>
//               </label>
//               <TextInput
//                 name="fatherName"
//                 value={formData.fatherName}
//                 onChange={onFieldChange}
//                 required
//                 className={inputClass}
//                 placeholder="Enter father's name"
//                 error={formErrors.fatherName} 
//               />
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Email ID 
//                 {/* <span className="text-red-500">*</span> */}
//               </label>
//               <TextInput
//                 type="email"
//                 name="email"
//                 value={formData.email}
//                 onChange={onFieldChange}
//                 // required
//                 className={inputClass}
//                 placeholder="example@email.com"
//                 error={formErrors.email} 
//               />
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Mobile Number <span className="text-red-500">*</span>
//               </label>
//               <TextInput
//                 type="tel"
//                 name="mobileNumber"
//                 value={formData.mobileNumber}
//                 onChange={onFieldChange}
//                 required
//                 className={inputClass}
//                 placeholder="Enter 10-digit mobile number"
//                  error={formErrors.mobileNumber} 
//               />
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-3">
//                 Gender <span className="text-red-500">*</span>
//               </label>
//               <div className="flex space-x-8">
//                 {['Male', 'Female'].map((option) => (
//                   <label key={option} className="flex items-center cursor-pointer">
//                     <input
//                       type="radio"
//                       name="gender"
//                       value={option}
//                       checked={formData.gender === option}
//                       onChange={onFieldChange}
//                       required
//                       className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
//                     />
//                     <span className="ml-2 text-sm text-gray-700">{option}</span>
//                   </label>
//                 ))}
//               </div>
//               {formErrors.gender && (
//   <p className="text-red-500 text-sm mt-1">{formErrors.gender}</p>
// )}
//             </div>
//           </div>
//         </div>
        
// )}

//         {/* Section 2: Academic Information */}
//         {/* <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100"> */}
//         {step === 2 && (
// <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
//           <SectionHeader number={2} title="Academic Information" colorClass="green" />

//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 College Code <span className="text-red-500">*</span>
//               </label>
//               <TextInput
//                 name="collegeCode"
//                 value={formData.collegeCode}
//                 onChange={onFieldChange}
//                 required
//                 className={selectClass}
//                 placeholder="Enter college code"
//                 error={formErrors.collegeCode}
//               />
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Department / Course <span className="text-red-500">*</span>
//               </label>
//               <SelectInput
//                 name="department"
//                 value={formData.department}
//                 onChange={onFieldChange}
//                 options={selectOptions.department}
//                 required
//                 className={selectClass}
//                 error={formErrors.department}
//               />
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Academic Year <span className="text-red-500">*</span>
//               </label>
//               <SelectInput
//                 name="academicYear"
//                 value={formData.academicYear}
//                 onChange={onFieldChange}
//                 options={selectOptions.academicYear}
//                 required
//                 className={selectClass}
//                  error={formErrors.academicYear}
//               />
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Year of Study <span className="text-red-500">*</span>
//               </label>
//               <SelectInput
//                 name="yearOfStudy"
//                 value={formData.yearOfStudy}
//                 onChange={onFieldChange}
//                 options={selectOptions.yearOfStudy}
//                 required
//                 className={selectClass}
//                 error={formErrors.yearOfStudy}
//               />
//             </div>

//             <div className="md:col-span-2">
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Current CGPA / Percentage <span className="text-red-500">*</span>
//               </label>
//               <SelectInput
//                 name="cgpa"
//                 value={formData.cgpa}
//                 onChange={onFieldChange}
//                 options={selectOptions.cgpa}
//                 required
//                 className={selectClass}
//                 error={formErrors.cgpa}
//               />
//             </div>
//           </div>
//         </div>
//       )}

//         {/* Section 3: Course Interest & Skills */}
//         {/* <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100"> */}
//         {step === 3 && (
// <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
//           <SectionHeader number={3} title="Course Interest & Skills" colorClass="purple" />

//           <CheckboxGroup
//             label="Reason for Choosing This Course"
//             fieldName="reasonForCourse"
//             options={checkboxOptions.reasonForCourse}
//             selectedValues={formData.reasonForCourse}
//             onChange={onCheckboxChange}
//           />

//           <CheckboxGroup
//             label="Area of Interest"
//             fieldName="areaOfInterest"
//             options={checkboxOptions.areaOfInterest}
//             selectedValues={formData.areaOfInterest}
//             onChange={onCheckboxChange}
//           />

//           <CheckboxGroup
//             label="Skills Want to Develop"
//             fieldName="skillsToDevelop"
//             options={checkboxOptions.skillsToDevelop}
//             selectedValues={formData.skillsToDevelop}
//             onChange={onCheckboxChange}
//           />
//         </div>
        
// )}

//         {/* Section 4: Future Plans */}
//         {/* <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100"> */}
//         {step === 4 && (
// <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
//           <SectionHeader number={4} title="Future Plans" colorClass="orange" />

//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Plan After Graduation <span className="text-red-500">*</span>
//               </label>
//               <SelectInput
//                 name="planAfterGraduation"
//                 value={formData.planAfterGraduation}
//                 onChange={onFieldChange}
//                 options={selectOptions.planAfterGraduation}
//                 required
//                 className={futureSelectClass}
//                 error={formErrors.planAfterGraduation}
//               />
//             </div>

//             <RadioGroup
//               label="Interested in Going Abroad?"
//               name="interestedInAbroad"
//               options={['Yes', 'No', 'Maybe']}
//               selectedValue={formData.interestedInAbroad}
//               onChange={onFieldChange}
//               required
//               colorClass="orange"
//               error={formErrors.interestedInAbroad}
//             />

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Preferred Country (If Abroad)
//               </label>
//               <SelectInput
//                 name="preferredCountry"
//                 value={formData.preferredCountry}
//                 onChange={onFieldChange}
//                 options={selectOptions.preferredCountry}
//                 className={futureSelectClass}
//                 disabled={formData.interestedInAbroad === 'No'}
//               />
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Career Goal Type <span className="text-red-500">*</span>
//               </label>
//               <SelectInput
//                 name="careerGoalType"
//                 value={formData.careerGoalType}
//                 onChange={onFieldChange}
//                 options={selectOptions.careerGoalType}
//                 required
//                 className={futureSelectClass}
//                   error={formErrors.careerGoalType}

//               />
//             </div>
//           </div>
//         </div>
//         )}

//         {/* Section 5: Additional Information */}
//         {/* <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100"> */}
//         {step === 5 && (
// <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
//           <SectionHeader number={5} title="Additional Information" colorClass="teal" />

//           <div className="space-y-6">
//             <RadioGroup
//               label="Internship Completed?"
//               name="internshipCompleted"
//               options={['Yes', 'No']}
//               selectedValue={formData.internshipCompleted}
//               onChange={onFieldChange}
//               required
//               colorClass="teal"
//             />

//             <RadioGroup
//               label="Interested in Internship Opportunities?"
//               name="interestedInInternship"
//               options={['Yes', 'No']}
//               selectedValue={formData.interestedInInternship}
//               onChange={onFieldChange}
//               required
//               colorClass="teal"
//             />

//             <RadioGroup
//               label="Have Certifications?"
//               name="hasCertifications"
//               options={['Yes', 'No']}
//               selectedValue={formData.hasCertifications}
//               onChange={onFieldChange}
//               required
//               colorClass="teal"
//             />
//           </div>
//         </div>
//         )}

//         {/* Submit and Reset Buttons */}
      
//         <div className="flex justify-between pt-8">

// {step > 1 && (
// <button
// type="button"
// onClick={() => setStep(step - 1)}
// // className="px-6 py-3 bg-gray-300 rounded-lg"
// className="px-6 py-3 bg-gray-300 rounded-lg flex items-center gap-2"
// >
// <ChevronLeft size={18}/>
// Previous
// </button>
// )}

// {step < 5 && (
// <button
// type="button"
// onClick={handleNext}
// // className="px-6 py-3 bg-blue-600 text-white rounded-lg"
// className="px-6 py-3 bg-blue-600 text-white rounded-lg flex items-center gap-2"
// >
// Next
// <ChevronRight size={18}/>
// </button>
// )}

// {step === 5 && (
// <button
// type="submit"
// className="px-6 py-3 bg-green-600 text-white rounded-lg"
// >
// Submit
// </button>
// )}

// </div>
//       </form>

//       {/* Footer */}
//       <div className="text-center text-gray-500 text-sm mt-4">
//         <p>© 2026 Student Details Form. All rights reserved.</p>
//       </div>
//     </div>
//   </div>
// )
// })
// StudentForm.displayName = 'StudentForm'

// // ============================================
// // Main App Component
// // ============================================
// function App({ directOpen = false }) {
//   // ============================================
//   // Mobile Number State
//   // ============================================
//   const [mobileNumber, setMobileNumber] = useState('')
//   const [showForm, setShowForm] = useState(false)

//   // ============================================
//   // Form State with Reducer
//   // ============================================
//   const [formData, dispatchForm] = useReducer(formReducer, createInitialFormData())
//   const [submitted, setSubmitted] = useState(false)
//   const [isSubmitting, setIsSubmitting] = useState(false)
//   const [error, setError] = useState(null)
//   const [formErrors, setFormErrors] = useState({})
//   //
//   const [step, setStep] = useState(1)
//   const [studentId, setStudentId] = useState(null)

//   // ============================================
//   // Memoized Initial Form Data for Reset
//   // ============================================
//   const resetFormData = useMemo(() => createInitialFormData(mobileNumber), [mobileNumber])

//   // ============================================
//   // Stable Event Handlers with useCallback
//   // ============================================
//   const handleFieldChange = useCallback((e) => {
//   let { name, value } = e.target

//   if (name === "fullName" || name === "fatherName") {
//     value = value.replace(/[^a-zA-Z\s]/g, '')
//   }

//   if (name === "mobileNumber") {
//     value = value.replace(/\D/g, '').slice(0, 10)
//   }

//   dispatchForm({
//     type: 'SET_FIELD',
//     field: name,
//     value
//   })
// }, [])

//   const handleCheckboxChange = useCallback((e, fieldName) => {
//     const { value, checked } = e.target
//     dispatchForm({ type: 'SET_ARRAY_FIELD', field: fieldName, value, checked })
//   }, [])

//   const handleMobileChange = useCallback((e) => {
//   let value = e.target.value.replace(/\D/g, '')
//   value = value.slice(0, 10)

//   if (value.length === 1 && !/[6-9]/.test(value)) {
//     return
//   }

//   setMobileNumber(value)
// }, [])

//   // const handleContinue = useCallback(() => {
//   //   if (mobileNumber.length !== 10) {
//   //     alert('Please enter a valid 10-digit mobile number')
//   //     return
//   //   }
//   //   dispatchForm({ type: 'SET_FIELD', field: 'mobileNumber', value: mobileNumber })
//   // }, [mobileNumber])

// //   const handleContinue = useCallback(() => {

// //   if (!/^[6-9]\d{9}$/.test(mobileNumber)) {
// //     alert('Please enter a valid mobile number')
// //     return
// //   }

// //   dispatchForm({
// //     type: 'SET_FIELD',
// //     field: 'mobileNumber',
// //     value: mobileNumber
// //   })

// //   setShowForm(true)

// // }, [mobileNumber])
// const handleContinue = useCallback(async () => {

//   if (!/^[6-9]\d{9}$/.test(mobileNumber)) {
//     alert("Please enter a valid mobile number")
//     return
//   }

//   try {

//     const res = await fetch("http://127.0.0.1:8000/api/students/send-otp/", {
//   method: "POST",
//   headers: {
//     "Content-Type": "application/json"
//   },
//   body: JSON.stringify({
//     phone: mobileNumber
//   })
// })

//     const data = await res.json()

//     if (!res.ok) {
//       throw new Error(data.message || "Failed to send OTP")
//     }

//     alert("OTP sent successfully")

//     dispatchForm({
//       type: "SET_FIELD",
//       field: "mobileNumber",
//       value: mobileNumber
//     })

//     // next step will be OTP screen
//     setShowForm(true)

//   } catch (err) {
//     console.error(err)
//     alert("Failed to send OTP")
//   }

// }, [mobileNumber])

//   const handleReset = useCallback(() => {
//     dispatchForm({ type: 'RESET', payload: resetFormData })
//   }, [resetFormData])

//   const handleSubmit = useCallback(async (e) => {
//     e.preventDefault()
//     const errors = validateForm(formData)
// setFormErrors(errors) // store errors in state

// // Stop submission if there are any errors
// if (Object.keys(errors).length > 0) {
//   setIsSubmitting(false) // stop the spinner
//   return
// }
//     setIsSubmitting(true)
//     setError(null)

//     try {
//       const transformedData = {
//         ...formData,
//         interestedInAbroad: formData.interestedInAbroad === 'Yes',
//         internshipCompleted: formData.internshipCompleted === 'Yes',
//         interestedInInternship: formData.interestedInInternship === 'Yes',
//         hasCertifications: formData.hasCertifications === 'Yes',
//         cgpa: parseFloat(formData.cgpa) || 0,
//       }
// const personalRes = await fetch(`${API_BASE_URL}/personal/`, {
//   method: 'POST',
//   headers: { 'Content-Type': 'application/json' },
//   body: JSON.stringify({
//     full_name: formData.fullName,
//     father_name: formData.fatherName,
//     email: formData.email,
//     mobile_number: formData.mobileNumber,
//     gender: formData.gender
//   }),
// })


// if (!personalRes.ok) {
//   const errorData = await personalRes.json()

//   if (errorData.email) {
//     setFormErrors(prev => ({
//       ...prev,
//       email: errorData.email[0]
//     }))
//     setIsSubmitting(false)
//     return
//   }

//   throw new Error('Failed to submit personal info')
// }

// const personalData = await personalRes.json()
// const studentId = personalData.studentId


// // 2️⃣ Academic

// const academicRes = await fetch(`${API_BASE_URL}/academic/`, {
//   method: 'POST',
//   headers: { 'Content-Type': 'application/json' },
//   body: JSON.stringify({
//     student: studentId,
//     college_code: formData.collegeCode,
//     department: formData.department,
//     academic_year: formData.academicYear,
//     year_of_study: formData.yearOfStudy,
//     cgpa: parseFloat(formData.cgpa) || 0
//   }),
// })

// if (!academicRes.ok) {
//   const errorData = await academicRes.json()
//   throw new Error(errorData.message || 'Failed to submit academic info')
// }

// // 3️⃣ Course Interest


// const courseRes = await fetch(`${API_BASE_URL}/course-interest/`, {
//   method: 'POST',
//   headers: { 'Content-Type': 'application/json' },
//   body: JSON.stringify({
//     student: studentId,
//     reason_for_course: formData.reasonForCourse,
//     area_of_interest: formData.areaOfInterest,
//     skills_to_develop: formData.skillsToDevelop
//   }),
// })

// if (!courseRes.ok) {
//   const errorData = await courseRes.json()
//   throw new Error(errorData.message || 'Failed to submit course interest info')
// }
// // 4️⃣ Future Plans
// // await fetch(`${API_BASE_URL}/future-plans/`, {

// const futureRes = await fetch(`${API_BASE_URL}/future-plans/`, {
//   method: 'POST',
//   headers: { 'Content-Type': 'application/json' },
//   body: JSON.stringify({
//     student: studentId,
//     plan_after_graduation: formData.planAfterGraduation,
//     interested_in_abroad: formData.interestedInAbroad === 'Yes',
//     preferred_country: formData.preferredCountry,
//     career_goal_type: formData.careerGoalType
//   }),
// })

// if (!futureRes.ok) {
//   const errorData = await futureRes.json()
//   throw new Error(errorData.message || 'Failed to submit future plans info')
// }


// // 5️⃣ Additional Info
// const additionalRes = await fetch(`${API_BASE_URL}/additional/`, {
//   method: 'POST',
//   headers: { 'Content-Type': 'application/json' },
//   body: JSON.stringify({
//     student: studentId,
//     internship_completed: formData.internshipCompleted === 'Yes',
//     interested_in_internship: formData.interestedInInternship === 'Yes',
//     has_certifications: formData.hasCertifications === 'Yes'
//   }),
// })

// if (!additionalRes.ok) {
//   const errorData = await additionalRes.json()
//   throw new Error(errorData.message || 'Failed to submit additional info')
// }
      
//       setSubmitted(true)
//       handleReset()
//       setTimeout(() => setSubmitted(false), 5000)
//     } catch (err) {
//       console.error('Submission error:', err)
//       setError(err.message || 'Failed to submit form. Please try again.')
//     } finally {
//       setIsSubmitting(false)
//     }
//   }, [formData, handleReset])

//   // ============================================
//   // Memoized Options Data
//   // ============================================
//   const selectOptions = useMemo(() => ({
//     department: [
//       { value: '', label:  'Select Course' },
//       { value: 'B.Tech', label: 'B.Tech' },
//       { value: 'B.Sc', label: 'B.Sc' },
//       { value: 'B.Com', label: 'B.Com' },
//       { value: 'BBA', label: 'BBA' },
//       { value: 'BA', label: 'BA' },
//       { value: 'M.Tech', label: 'M.Tech' },
//       { value: 'M.Sc', label: 'M.Sc' },
//       { value: 'MBA', label: 'MBA' },
//       { value: 'MCA', label: 'MCA' },
//       { value: 'Other', label: 'Other' }
//     ],
//     academicYear: [
//       { value: '', label: 'Select Academic Year' },
//       { value: '2023-2024', label: '2023–2024' },
//       { value: '2024-2025', label: '2024–2025' },
//       { value: '2025-2026', label: '2025–2026' },
//       { value: '2026-2027', label: '2026–2027' },
//       { value: 'Other', label: 'Other' }
//     ],
//     yearOfStudy: [
//       { value: '', label: 'Select Year of Study' },
//       { value: '1st Year', label: '1st Year' },
//       { value: '2nd Year', label: '2nd Year' },
//       { value: '3rd Year', label: '3rd Year' },
//       { value: '4th Year', label: '4th Year' },
//       { value: '5th Year', label: '5th Year' }
//     ],
//     cgpa: [
//       { value: '', label: 'Select CGPA / Percentage Range' },
//       { value: 'Below 60%', label: 'Below 60%' },
//       { value: '60-70%', label: '60–70%' },
//       { value: '70-80%', label: '70–80%' },
//       { value: '80-90%', label: '80–90%' },
//       { value: 'Above 90%', label: 'Above 90%' }
//     ],
//     planAfterGraduation: [
//       { value: '', label: 'Select Plan After Graduation' },
//       { value: 'Higher Studies in India', label: 'Higher Studies in India' },
//       { value: 'Higher Studies Abroad', label: 'Higher Studies Abroad' },
//       { value: 'Job in India', label: 'Job in India' },
//       { value: 'Job Abroad', label: 'Job Abroad' },
//       { value: 'Start a Business', label: 'Start a Business' },
//       { value: 'Competitive Exams', label: 'Competitive Exams' },
//       { value: 'Not Decided', label: 'Not Decided' }
//     ],
//     preferredCountry: [
//       { value: '', label: 'Select Preferred Country' },
//       { value: 'USA', label: 'USA' },
//       { value: 'UK', label: 'UK' },
//       { value: 'Canada', label: 'Canada' },
//       { value: 'Australia', label: 'Australia' },
//       { value: 'Germany', label: 'Germany' },
//       { value: 'Other', label: 'Other' }
//     ],
//     careerGoalType: [
//       { value: '', label: 'Select Career Goal Type' },
//       { value: 'Technical Career', label: 'Technical Career' },
//       { value: 'Management Career', label: 'Management Career' },
//       { value: 'Research Career', label: 'Research Career' },
//       { value: 'Government Sector', label: 'Government Sector' },
//       { value: 'Business / Startup', label: 'Business / Startup' },
//       { value: 'Undecided', label: 'Undecided' }
//     ]
//   }), [])

//   const checkboxOptions = useMemo(() => ({
//     reasonForCourse: ['Personal Interest', 'Family Suggestion', 'Job Opportunities', 'Business Purpose', 'Higher Studies Plan', 'Other'],
//     areaOfInterest: ['Core Subjects', 'Research', 'Software / Technical', 'Management', 'Entrepreneurship', 'Government Jobs', 'Private Sector Jobs'],
//     skillsToDevelop: ['Communication Skills', 'Technical Skills', 'Programming', 'Leadership', 'Problem Solving', 'Public Speaking', 'Analytical Skills']
//   }), [])

//   // ============================================
//   // Input Class Names
//   // ============================================
//   const inputBaseClass = "w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:border-transparent transition duration-200"
//   const inputClass = `${inputBaseClass} hover:border-blue-400 focus:ring-blue-500`
//   const selectClass = `${inputBaseClass} hover:border-green-400 focus:ring-green-500 bg-white`
//   const futureSelectClass = `${inputBaseClass} hover:border-orange-400 focus:ring-orange-500 bg-white`

//   // ============================================
//   // Render based on mobile number state
//   // ============================================
//   // const hasEnteredMobile = mobileNumber.length === 10
//   // const hasEnteredMobile = /^[6-9]\d{9}$/.test(mobileNumber)
//   // const shouldShowForm = directOpen || hasEnteredMobile
//   const shouldShowForm = directOpen || showForm

//   return shouldShowForm ? (
//     <StudentForm
//       formData={formData}
//       submitted={submitted}
//       error={error}
//       isSubmitting={isSubmitting}
//       selectOptions={selectOptions}
//       checkboxOptions={checkboxOptions}
//       inputClass={inputClass}
//       selectClass={selectClass}
//       futureSelectClass={futureSelectClass}
//       onFieldChange={handleFieldChange}
//       onCheckboxChange={handleCheckboxChange}
//       onSubmit={handleSubmit}
//       onReset={handleReset}
//        formErrors={formErrors}
//         setFormErrors={setFormErrors}

//         step={step}
//     setStep={setStep}
//     studentId={studentId}
//     setStudentId={setStudentId}
//     />
//   ) : (
//     <LoginScreen
//       mobileNumber={mobileNumber}
//       onMobileChange={handleMobileChange}
//       onContinue={handleContinue}
//     />
//   )
// }

// export default App













// import { memo, useCallback, useMemo, useReducer, useState } from 'react'


// import { ArrowDown, ChevronLeft, ChevronRight, Check } from "lucide-react"

// // ============================================
// // 1️⃣ Validation Function
// // ============================================
// const validateForm = (data) => {
//   const errors = {}

//   // Personal Info
//   if (!data.fullName.trim()) errors.fullName = "Full Name is required"
//   if (!data.fatherName.trim()) errors.fatherName = "Father's Name is required"
  
//   if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
//   errors.email = "Invalid email format"
// }
//   if (!data.mobileNumber.trim()) {
//     errors.mobileNumber = "Mobile number is required"
  
//   }else if (!/^[6-9]\d{9}$/.test(data.mobileNumber)) {
//   errors.mobileNumber = "Mobile number must start with 6,7,8,9 and be 10 digits"
// }
//   if (!data.gender) errors.gender = "Gender is required"

//   // Academic Info
//   if (!data.collegeCode.trim()) errors.collegeCode = "College code is required"
//   if (!data.department) errors.department = "Department is required"
//   if (!data.academicYear) errors.academicYear = "Academic year is required"
//   if (!data.yearOfStudy) errors.yearOfStudy = "Year of study is required"
//   if (!data.cgpa) errors.cgpa = "CGPA/Percentage is required"

//   // Future Plans
//   if (!data.planAfterGraduation) errors.planAfterGraduation = "Plan after graduation is required"
//   if (!data.interestedInAbroad) errors.interestedInAbroad = "Select if interested in going abroad"
//   if (data.interestedInAbroad === "Yes" && !data.preferredCountry) {
//     errors.preferredCountry = "Preferred country is required"
//   }
//   if (!data.careerGoalType) errors.careerGoalType = "Career goal type is required"

//   // Additional Info
//   if (!data.internshipCompleted) errors.internshipCompleted = "Select if internship completed"
//   if (!data.interestedInInternship) errors.interestedInInternship = "Select if interested in internship"
//   if (!data.hasCertifications) errors.hasCertifications = "Select if has certifications"

//   return errors
// }


// // API Configuration
// // ============================================
// // const API_BASE_URL = import.meta.env.VITE_API_URL ||
// //   (import.meta.env.PROD ? 'https://justklick.co.in/api' : 'http://localhost:8000/api')
// const API_BASE_URL = "http://127.0.0.1:8000/api/students"
// // ============================================
// // Form Reducer - Centralized State Management
// // ============================================
// const formReducer = (state, action) => {
//   switch (action.type) {
//     case 'SET_FIELD':
//       return { ...state, [action.field]: action.value }
//     case 'SET_ARRAY_FIELD': {
//       const { field, value, checked } = action
//       return {
//         ...state,
//         [field]: checked
//           ? [...state[field], value]
//           : state[field].filter(item => item !== value)
//       }
//     }
//     case 'RESET':
//       return { ...action.payload }
//     default:
//       return state
//   }
// }

// // ============================================
// // Initial Form Data
// // ============================================
// const createInitialFormData = (mobileNumber = '') => ({
//   // Personal Information
//   fullName: '',
//   fatherName: '',
//   email: '',
//   mobileNumber,
//   gender: '',

//   // Academic Information
//   collegeCode: '',
//   department: '',
//   academicYear: '',
//   yearOfStudy: '',
//   cgpa: '',

//   // Course Interest & Skills
//   reasonForCourse: [],
//   areaOfInterest: [],
//   skillsToDevelop: [],

//   // Future Plans
//   planAfterGraduation: '',
//   interestedInAbroad: '',
//   preferredCountry: '',
//   careerGoalType: '',

//   // Additional Information
//   internshipCompleted: '',
//   interestedInInternship: '',
//   hasCertifications: ''
// })

// // ============================================
// // Memoized Input Component - True Controlled
// // ============================================
// const TextInput = memo(({
//   name,
//   value,
//   onChange,
//   type = 'text',
//   placeholder,
//   required,
//   className,
//   readOnly,
//   error
// }) => (
//   <div>
//     <input
//       type={type}
//       name={name}
//       value={value}
//       onChange={onChange}
//       placeholder={placeholder}
//       required={required}
//       className={className}
//       readOnly={readOnly}
//     />
//     {error && <p className="text-red-500 text-sm mt-1">{error}</p>}  {/* show error */}
//   </div>
// ))
// TextInput.displayName = 'TextInput'

// const SelectInput = memo(({
//   name,
//   value,
//   onChange,
//   options,
//   required,
//   className,
//   disabled,
//   error
// }) => (
//   <div className="relative">

//     <select
//       name={name}
//       value={value}
//       onChange={onChange}
//       required={required}
//       disabled={disabled}
//       className={`${className} appearance-none pr-10`}
//     >
//       {options.map((option) => (
//         <option key={option.value} value={option.value}>
//           {option.label}
//         </option>
//       ))}
//     </select>

//     {/* Arrow icon */}
//     <ArrowDown
//       size={18}
//       className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none"
//     />

//     {error && (
//       <p className="text-red-500 text-sm mt-1">{error}</p>
//     )}

//   </div>
// ))
// // ============================================
// // Memoized Checkbox Group Component
// // ============================================
// const CheckboxGroup = memo(({
//   label,
//   fieldName,
//   options,
//   selectedValues,
//   onChange
// }) => (
//   <div className="mb-8">
//     <label className="block text-sm font-medium text-gray-700 mb-4">
//       {label} <span className="text-gray-500">(Multiple Selection Allowed)</span>
//     </label>
//     <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
//       {options.map((option) => (
//         <label
//           key={option}
//           className="flex items-center p-3 border border-gray-200 rounded-lg hover:bg-purple-50 cursor-pointer transition duration-200"
//         >
//           <input
//             type="checkbox"
//             value={option}
//             checked={selectedValues.includes(option)}
//             onChange={(e) => onChange(e, fieldName)}
//             className="w-4 h-4 text-purple-600 border-gray-300 rounded focus:ring-purple-500"
//           />
//           <span className="ml-3 text-sm text-gray-700">{option}</span>
//         </label>
//       ))}
//     </div>
//   </div>
// ))
// CheckboxGroup.displayName = 'CheckboxGroup'

// // ============================================
// // Memoized Radio Group Component
// // ============================================

// const RadioGroup = memo(({
//   label,
//   name,
//   options,
//   selectedValue,
//   onChange,
//   required,
//   colorClass = 'orange',
//   error
// }) => {

//   const colorClasses = {
//     orange: 'text-orange-600 focus:ring-orange-500',
//     teal: 'text-teal-600 focus:ring-teal-500'
//   }

//   return (
//     <div>

//       <label className="block text-sm font-medium text-gray-700 mb-3">
//         {label} {required && <span className="text-red-500">*</span>}
//       </label>

//       <div className="flex space-x-8">
//         {options.map((option) => (
//           <label key={option} className="flex items-center cursor-pointer">

//             <input
//               type="radio"
//               name={name}
//               value={option}
//               checked={selectedValue === option}
//               onChange={onChange}
//               required={required}
//               className={`w-4 h-4 border-gray-300 ${colorClasses[colorClass]}`}
//             />

//             <span className="ml-2 text-sm text-gray-700">{option}</span>

//           </label>
//         ))}
//       </div>

//       {error && (
//         <p className="text-red-500 text-sm mt-1">{error}</p>
//       )}

//     </div>
//   )

// })
// RadioGroup.displayName = 'RadioGroup'

// // ============================================
// // Section Header Component
// // ============================================
// const SectionHeader = memo(({ number, title, colorClass }) => {
//   const bgColors = {
//     blue: 'bg-blue-500',
//     green: 'bg-green-500',
//     purple: 'bg-purple-500',
//     orange: 'bg-orange-500',
//     teal: 'bg-teal-500'
//   }

//   return (
//     <div className="flex items-center mb-6">
//       <div className={`w-10 h-10 ${bgColors[colorClass]} rounded-full flex items-center justify-center text-white font-bold mr-3`}>
//         {number}
//       </div>
//       <h2 className="text-2xl font-semibold text-gray-800">{title}</h2>
//     </div>
//   )
// })
// SectionHeader.displayName = 'SectionHeader'

// // ============================================
// // Alert Component
// // ============================================
// const Alert = memo(({ type, message }) => {
//   const styles = {
//     success: 'bg-green-100 border-green-400 text-green-700',
//     error: 'bg-red-100 border-red-400 text-red-700'
//   }

//   const icons = {
//     success: (
//       <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
//         <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
//       </svg>
//     ),
//     error: (
//       <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
//         <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
//       </svg>
//     )
//   }

//   return (
//     <div className={`mb-6 p-4 ${styles[type]} border rounded-lg flex items-center`}>
//       {icons[type]}
//       {message}
//     </div>
//   )
// })
// Alert.displayName = 'Alert'

// // ============================================
// // Loading Spinner Component
// // ============================================
// const Spinner = memo(({ className = 'h-5 w-5' }) => (
//   <svg className={`animate-spin -ml-1 mr-3 ${className} text-white`} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
//     <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
//     <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
//   </svg>
// ))
// Spinner.displayName = 'Spinner'

// // ============================================
// // Login Screen Component (simplified - no OTP)
// // ============================================
// const LoginScreen = memo(({
//   mobileNumber,
//   onMobileChange,
//   onContinue,
//   otp,
//   setOtp,
//   showOtpInput,
//   onVerify
// }) => (
//   <div className="min-h-screen  flex items-center justify-center py-4 px-4"

//     style={{
//       backgroundImage: "url('https://plus.unsplash.com/premium_photo-1691962725044-d80a7145f7ee?q=80&w=2340&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')",
//       backgroundSize: 'cover',
//       backgroundPosition: 'center',
//       backgroundRepeat: 'no-repeat',
//     }}

//   >
//     <div className="max-w-md w-full">
//       {/* Header */}
//       <div className="text-center mb-8">
//         <div className="w-20 h-20 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
//           <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
//           </svg>
//         </div>
//         <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 mb-2">
//           Student Details Form
//         </h1>
//         <p className="text-white">Enter your mobile number to continue</p>
//       </div>

//       {/* Login Card */}
//       <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
//         <div className="space-y-6">
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">
//               Mobile Number
//             </label>
//             <div className="flex">
//               <span className="inline-flex items-center px-4 bg-gray-100 border border-r-0 border-gray-300 rounded-l-lg text-gray-600">
//                 +91
//               </span>
//               <input
//                 type="tel"
//                 value={mobileNumber}
//                 onChange={onMobileChange}
//                 placeholder="Enter 10-digit mobile number"
//                 className="flex-1 px-4 py-3 border border-gray-300 rounded-r-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200"
//               />
//               {showOtpInput && (
//   <div className="mt-4">
//     <label className="block text-sm font-medium text-gray-700 mb-2">
//       Enter OTP
//     </label>

//     <input
//       type="text"
//       value={otp}
//       maxLength={6}
//       // onChange={(e) => setOtp(e.target.value)}
//       onChange={(e) => {
//     const value = e.target.value.replace(/\D/g, "").slice(0, 6)
//     setOtp(value)
//   }}
//       placeholder="Enter OTP"
//       className="w-full px-4 py-3 border border-gray-300 rounded-lg"
//     />
//   </div>
// )}
//             </div>
//           </div>

//           {/* <button
//             onClick={onContinue} */}
//             <button
//   onClick={showOtpInput ? onVerify : onContinue}
//             disabled={mobileNumber.length !== 10}
//             className="w-full py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-lg shadow-lg hover:from-blue-700 hover:to-purple-700 transform hover:scale-105 transition duration-300 focus:outline-none focus:ring-4 focus:ring-blue-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
//           >
//             <span className="flex items-center justify-center">
//               <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
//               </svg>
//               Continue to Form
//             </span>
//           </button>
//         </div>
//       </div>

//     </div>

//     {/* Footer */}

//   </div>
// ))
// LoginScreen.displayName = 'LoginScreen'

// // ============================================
// // Student Form Component (moved outside App)
// // ============================================
// const StudentForm = memo(({
//   formData,
//   submitted,
//   error,
//   isSubmitting,
//   selectOptions,
//   checkboxOptions,
//   inputClass,
//   selectClass,
//   futureSelectClass,
//   onFieldChange,
//   onCheckboxChange,
//   onSubmit,
//   onReset,
//    formErrors,
//     setFormErrors,
//    step,
//   setStep,
//   studentId,
//   setStudentId
// // }) => (
// }) => {
// const handleNext = () => {

//   let errors = {}

//   // STEP 1 validation
//   if (step === 1) {
//     if (!formData.fullName.trim()) errors.fullName = "Full Name is required"

//     if (!formData.fatherName.trim()) errors.fatherName = "Father name is required"

//     if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
//   errors.email = "Invalid email format"
// }

//     if (!/^[6-9]\d{9}$/.test(formData.mobileNumber)) {
//       errors.mobileNumber = "Mobile number must start with 6,7,8,9 and be 10 digits"
//     }

//     if (!formData.gender) errors.gender = "Gender is required"
//   }

//   // STEP 2 validation
//   if (step === 2) {
//     if (!formData.collegeCode.trim()) errors.collegeCode = "College code is required"
//     if (!formData.department) errors.department = "Department is required"
//     if (!formData.academicYear) errors.academicYear = "Academic year required"
//     if (!formData.yearOfStudy) errors.yearOfStudy = "Year of study required"
//     if (!formData.cgpa) errors.cgpa = "CGPA required"
//   }

//   // STEP 4 validation
//   if (step === 4) {
//     if (!formData.planAfterGraduation) errors.planAfterGraduation = "Plan required"
//     if (!formData.interestedInAbroad) errors.interestedInAbroad = "Select option"
//     if (!formData.careerGoalType) errors.careerGoalType = "Career goal required"
//   }

//   // STEP 5 validation
//   if (step === 5) {
//     if (!formData.internshipCompleted) errors.internshipCompleted = "Select option"
//     if (!formData.interestedInInternship) errors.interestedInInternship = "Select option"
//     if (!formData.hasCertifications) errors.hasCertifications = "Select option"
//   }

//   if (Object.keys(errors).length > 0) {
//     setFormErrors(errors)
//     return
//   }

//   setFormErrors({})
//   setStep(step + 1)
// }
// return (
  
//   <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 py-8 px-4">
//     <div className="max-w-4xl mx-auto">
//       {/* Header */}
//       <div className="text-center mb-8">
//         <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 mb-2">
//           Student Details Form
//         </h1>
//         <p className="text-gray-600">Please fill in all the required information accurately</p>
//       </div>
// {/* 
//       {submitted && <Alert type="success" message="Form submitted successfully!" />} */}
//       {submitted && (
//   <div className="fixed inset-0 flex items-center justify-center z-50">

//     {/* background blur */}
//     <div className="absolute inset-0 bg-black/40 backdrop-blur-sm"></div>

//     {/* popup card */}
//     <div className="relative bg-white rounded-2xl shadow-2xl p-10 text-center max-w-sm w-full mx-4 animate-popup">

//       {/* success icon */}
//       <div className="flex justify-center mb-6">
//         <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">

//           <svg
//             className="w-10 h-10 text-green-600"
//             viewBox="0 0 52 52"
//             fill="none"
//           >
//             <circle
//               cx="26"
//               cy="26"
//               r="25"
//               stroke="currentColor"
//               strokeWidth="2"
//             />
//             <path
//               fill="none"
//               stroke="currentColor"
//               strokeWidth="4"
//               d="M14 27l7 7 16-16"
//             />
//           </svg>

//         </div>
//       </div>

//       <h2 className="text-2xl font-bold text-gray-800 mb-2">
//         Form Submitted!
//       </h2>

//       <p className="text-gray-500">
//         Your details have been successfully submitted.
//       </p>

//     </div>
//   </div>
// )}
//       {error && <Alert type="error" message={error} />}
// {submitted && (
//   <div className="fixed inset-0 flex items-center justify-center z-50">
 
//     {/* background blur */}
//     <div className="absolute inset-0 bg-black/40 backdrop-blur-sm"></div>
 
//     {/* popup card */}
//     <div className="relative bg-white rounded-2xl shadow-2xl p-10 text-center max-w-sm w-full mx-4 animate-popup">
 
//       {/* success icon */}
//       <div className="flex justify-center mb-6">
//         <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
 
//           <svg
//             className="w-10 h-10 text-green-600 checkmark"
//             viewBox="0 0 52 52"
//             fill="none"
//           >
//             <circle
//               cx="26"
//               cy="26"
//               r="25"
//               stroke="currentColor"
//               strokeWidth="2"
//               className="circle"
//             />
//             <path
//               fill="none"
//               stroke="currentColor"
//               strokeWidth="4"
//               d="M14 27l7 7 16-16"
//               className="check"
//             />
//           </svg>
 
//         </div>
//       </div>
 
//       <h2 className="text-2xl font-bold text-gray-800 mb-2">
//        THANK YOU !
//       </h2>
 
//       <p className="text-gray-500">
//         Your details have been successfully submitted.
//       </p>
 
//     </div>
//   </div>
// )}
//       <form onSubmit={onSubmit} className="space-y-8">
//         {/* Section 1: Personal Information */}
//         {/* <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100"> */}
//         {step === 1 && (
// <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
//           <SectionHeader number={1} title="Personal Information" colorClass="blue" />

//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Full Name <span className="text-red-500">*</span>
//               </label>
//               <TextInput
//                 name="fullName"
//                 value={formData.fullName}
//                 onChange={onFieldChange}
//                 required
//                 className={inputClass}
//                 placeholder="Enter your full name"
//                  error={formErrors.fullName} 
//               />
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Father's Name <span className="text-red-500">*</span>
//               </label>
//               <TextInput
//                 name="fatherName"
//                 value={formData.fatherName}
//                 onChange={onFieldChange}
//                 required
//                 className={inputClass}
//                 placeholder="Enter father's name"
//                 error={formErrors.fatherName} 
//               />
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Email ID 
//                 {/* <span className="text-red-500">*</span> */}
//               </label>
//               <TextInput
//                 type="email"
//                 name="email"
//                 value={formData.email}
//                 onChange={onFieldChange}
//                 // required
//                 className={inputClass}
//                 placeholder="example@email.com"
//                 error={formErrors.email} 
//               />
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Mobile Number <span className="text-red-500">*</span>
//               </label>
//               <TextInput
//                 type="tel"
//                 name="mobileNumber"
//                 value={formData.mobileNumber}
//                 onChange={onFieldChange}
//                 required
//                 className={inputClass}
//                 placeholder="Enter 10-digit mobile number"
//                  error={formErrors.mobileNumber} 
//               />
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-3">
//                 Gender <span className="text-red-500">*</span>
//               </label>
//               <div className="flex space-x-8">
//                 {['Male', 'Female'].map((option) => (
//                   <label key={option} className="flex items-center cursor-pointer">
//                     <input
//                       type="radio"
//                       name="gender"
//                       value={option}
//                       checked={formData.gender === option}
//                       onChange={onFieldChange}
//                       required
//                       className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
//                     />
//                     <span className="ml-2 text-sm text-gray-700">{option}</span>
//                   </label>
//                 ))}
//               </div>
//               {formErrors.gender && (
//   <p className="text-red-500 text-sm mt-1">{formErrors.gender}</p>
// )}
//             </div>
//           </div>
//         </div>
        
// )}

//         {/* Section 2: Academic Information */}
//         {/* <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100"> */}
//         {step === 2 && (
// <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
//           <SectionHeader number={2} title="Academic Information" colorClass="green" />

//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 College Code <span className="text-red-500">*</span>
//               </label>
//               <TextInput
//                 name="collegeCode"
//                 value={formData.collegeCode}
//                 onChange={onFieldChange}
//                 required
//                 className={selectClass}
//                 placeholder="Enter college code"
//                 error={formErrors.collegeCode}
//               />
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Department / Course <span className="text-red-500">*</span>
//               </label>
//               <SelectInput
//                 name="department"
//                 value={formData.department}
//                 onChange={onFieldChange}
//                 options={selectOptions.department}
//                 required
//                 className={selectClass}
//                 error={formErrors.department}
//               />
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Academic Year <span className="text-red-500">*</span>
//               </label>
//               <SelectInput
//                 name="academicYear"
//                 value={formData.academicYear}
//                 onChange={onFieldChange}
//                 options={selectOptions.academicYear}
//                 required
//                 className={selectClass}
//                  error={formErrors.academicYear}
//               />
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Year of Study <span className="text-red-500">*</span>
//               </label>
//               <SelectInput
//                 name="yearOfStudy"
//                 value={formData.yearOfStudy}
//                 onChange={onFieldChange}
//                 options={selectOptions.yearOfStudy}
//                 required
//                 className={selectClass}
//                 error={formErrors.yearOfStudy}
//               />
//             </div>

//             <div className="md:col-span-2">
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Current CGPA / Percentage <span className="text-red-500">*</span>
//               </label>
//               <SelectInput
//                 name="cgpa"
//                 value={formData.cgpa}
//                 onChange={onFieldChange}
//                 options={selectOptions.cgpa}
//                 required
//                 className={selectClass}
//                 error={formErrors.cgpa}
//               />
//             </div>
//           </div>
//         </div>
//       )}

//         {/* Section 3: Course Interest & Skills */}
//         {/* <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100"> */}
//         {step === 3 && (
// <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
//           <SectionHeader number={3} title="Course Interest & Skills" colorClass="purple" />

//           <CheckboxGroup
//             label="Reason for Choosing This Course"
//             fieldName="reasonForCourse"
//             options={checkboxOptions.reasonForCourse}
//             selectedValues={formData.reasonForCourse}
//             onChange={onCheckboxChange}
//           />

//           <CheckboxGroup
//             label="Area of Interest"
//             fieldName="areaOfInterest"
//             options={checkboxOptions.areaOfInterest}
//             selectedValues={formData.areaOfInterest}
//             onChange={onCheckboxChange}
//           />

//           <CheckboxGroup
//             label="Skills Want to Develop"
//             fieldName="skillsToDevelop"
//             options={checkboxOptions.skillsToDevelop}
//             selectedValues={formData.skillsToDevelop}
//             onChange={onCheckboxChange}
//           />
//         </div>
        
// )}

//         {/* Section 4: Future Plans */}
//         {/* <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100"> */}
//         {step === 4 && (
// <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
//           <SectionHeader number={4} title="Future Plans" colorClass="orange" />

//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Plan After Graduation <span className="text-red-500">*</span>
//               </label>
//               <SelectInput
//                 name="planAfterGraduation"
//                 value={formData.planAfterGraduation}
//                 onChange={onFieldChange}
//                 options={selectOptions.planAfterGraduation}
//                 required
//                 className={futureSelectClass}
//                 error={formErrors.planAfterGraduation}
//               />
//             </div>

//             <RadioGroup
//               label="Interested in Going Abroad?"
//               name="interestedInAbroad"
//               options={['Yes', 'No', 'Maybe']}
//               selectedValue={formData.interestedInAbroad}
//               onChange={onFieldChange}
//               required
//               colorClass="orange"
//               error={formErrors.interestedInAbroad}
//             />

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Preferred Country (If Abroad)
//               </label>
//               <SelectInput
//                 name="preferredCountry"
//                 value={formData.preferredCountry}
//                 onChange={onFieldChange}
//                 options={selectOptions.preferredCountry}
//                 className={futureSelectClass}
//                 disabled={formData.interestedInAbroad === 'No'}
//               />
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Career Goal Type <span className="text-red-500">*</span>
//               </label>
//               <SelectInput
//                 name="careerGoalType"
//                 value={formData.careerGoalType}
//                 onChange={onFieldChange}
//                 options={selectOptions.careerGoalType}
//                 required
//                 className={futureSelectClass}
//                   error={formErrors.careerGoalType}

//               />
//             </div>
//           </div>
//         </div>
//         )}

//         {/* Section 5: Additional Information */}
//         {/* <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100"> */}
//         {step === 5 && (
// <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
//           <SectionHeader number={5} title="Additional Information" colorClass="teal" />

//           <div className="space-y-6">
//             <RadioGroup
//               label="Internship Completed?"
//               name="internshipCompleted"
//               options={['Yes', 'No']}
//               selectedValue={formData.internshipCompleted}
//               onChange={onFieldChange}
//               required
//               colorClass="teal"
//             />

//             <RadioGroup
//               label="Interested in Internship Opportunities?"
//               name="interestedInInternship"
//               options={['Yes', 'No']}
//               selectedValue={formData.interestedInInternship}
//               onChange={onFieldChange}
//               required
//               colorClass="teal"
//             />

//             <RadioGroup
//               label="Have Certifications?"
//               name="hasCertifications"
//               options={['Yes', 'No']}
//               selectedValue={formData.hasCertifications}
//               onChange={onFieldChange}
//               required
//               colorClass="teal"
//             />
//           </div>
//         </div>
//         )}

//         {/* Submit and Reset Buttons */}
      
//         <div className="flex justify-between pt-8">

// {step > 1 && (
// <button
// type="button"
// onClick={() => setStep(step - 1)}
// // className="px-6 py-3 bg-gray-300 rounded-lg"
// className="px-6 py-3 bg-gray-300 rounded-lg flex items-center gap-2"
// >
// <ChevronLeft size={18}/>
// Previous
// </button>
// )}

// {step < 5 && (
// <button
// type="button"
// onClick={handleNext}
// // className="px-6 py-3 bg-blue-600 text-white rounded-lg"
// className="px-6 py-3 bg-blue-600 text-white rounded-lg flex items-center gap-2"
// >
// Next
// <ChevronRight size={18}/>
// </button>
// )}

// {step === 5 && (
// <button
// type="submit"
// className="px-6 py-3 bg-green-600 text-white rounded-lg"
// >
// Submit
// </button>
// )}

// </div>
//       </form>

//       {/* Footer */}
//       <div className="text-center text-gray-500 text-sm mt-4">
//         <p>© 2026 Student Details Form. All rights reserved.</p>
//       </div>
//     </div>
//   </div>
// )
// })
// StudentForm.displayName = 'StudentForm'

// const OtpScreen = ({ otp, setOtp, onVerify }) => {

//   return (
//     <div className="min-h-screen flex items-center justify-center">

//       <div className="bg-white p-8 rounded-xl shadow-lg w-96">

//         <h2 className="text-xl font-bold mb-4 text-center">
//           Enter OTP
//         </h2>

//         <input
//           type="text"
//           value={otp}
//           // onChange={(e)=>setOtp(e.target.value)}
//           maxLength={6}
//   onChange={(e) => {
//     const value = e.target.value.replace(/\D/g, "").slice(0,6)
//     setOtp(value)
//   }}
//           placeholder="Enter OTP"
//           className="w-full border p-3 rounded mb-4"
//         />

//         <button
//           onClick={onVerify}
//           className="w-full bg-blue-600 text-white p-3 rounded"
//         >
//           Verify OTP
//         </button>

//       </div>

//     </div>
//   )
// }

// // ============================================
// // Main App Component
// // ============================================
// function App({ directOpen = false }) {
//   // ============================================
//   // Mobile Number State
//   // ============================================
//   const [mobileNumber, setMobileNumber] = useState('')
//   const [showForm, setShowForm] = useState(false)
  
//     // OTP states (ADD HERE)
//   const [otp, setOtp] = useState("")
//   const [showOtpInput, setShowOtpInput] = useState(false)
//   // ============================================
//   // Form State with Reducer
//   // ============================================
//   const [formData, dispatchForm] = useReducer(formReducer, createInitialFormData())
//   const [submitted, setSubmitted] = useState(false)
//   const [isSubmitting, setIsSubmitting] = useState(false)
//   const [error, setError] = useState(null)
//   const [formErrors, setFormErrors] = useState({})
//   //
//   const [step, setStep] = useState(1)
//   const [studentId, setStudentId] = useState(null)

//   // ============================================
//   // Memoized Initial Form Data for Reset
//   // ============================================
//   const resetFormData = useMemo(() => createInitialFormData(mobileNumber), [mobileNumber])

//   // ============================================
//   // Stable Event Handlers with useCallback
//   // ============================================
//   const handleFieldChange = useCallback((e) => {
//   let { name, value } = e.target

//   if (name === "fullName" || name === "fatherName") {
//     value = value.replace(/[^a-zA-Z\s]/g, '')
//   }

//   if (name === "mobileNumber") {
//     value = value.replace(/\D/g, '').slice(0, 10)
//   }

//   dispatchForm({
//     type: 'SET_FIELD',
//     field: name,
//     value
//   })
// }, [])

//   const handleCheckboxChange = useCallback((e, fieldName) => {
//     const { value, checked } = e.target
//     dispatchForm({ type: 'SET_ARRAY_FIELD', field: fieldName, value, checked })
//   }, [])

//   const handleMobileChange = useCallback((e) => {
//   let value = e.target.value.replace(/\D/g, '')
//   value = value.slice(0, 10)

//   if (value.length === 1 && !/[6-9]/.test(value)) {
//     return
//   }

//   setMobileNumber(value)
// }, [])

//   // const handleContinue = useCallback(() => {
//   //   if (mobileNumber.length !== 10) {
//   //     alert('Please enter a valid 10-digit mobile number')
//   //     return
//   //   }
//   //   dispatchForm({ type: 'SET_FIELD', field: 'mobileNumber', value: mobileNumber })
//   // }, [mobileNumber])

// //   const handleContinue = useCallback(() => {

// //   if (!/^[6-9]\d{9}$/.test(mobileNumber)) {
// //     alert('Please enter a valid mobile number')
// //     return
// //   }

// //   dispatchForm({
// //     type: 'SET_FIELD',
// //     field: 'mobileNumber',
// //     value: mobileNumber
// //   })

// //   setShowForm(true)

// // }, [mobileNumber])
// const handleContinue = useCallback(async () => {

//   if (!/^[6-9]\d{9}$/.test(mobileNumber)) {
//     alert("Please enter a valid mobile number")
//     return
//   }

//   try {

//     const res = await fetch("http://127.0.0.1:8000/api/students/send-otp/", {
//   method: "POST",
//   headers: {
//     "Content-Type": "application/json"
//   },
//   body: JSON.stringify({
//     phone: mobileNumber
//   })
// })

//     const data = await res.json()

//     if (!res.ok) {
//       throw new Error(data.message || "Failed to send OTP")
//     }

//     alert("OTP sent successfully")

//     dispatchForm({
//       type: "SET_FIELD",
//       field: "mobileNumber",
//       value: mobileNumber
//     })

//     // next step will be OTP screen
//     // setShowForm(true)
//     setShowOtpInput(true)

//   } catch (err) {
//     console.error(err)
//     alert("Failed to send OTP")
//   }

// }, [mobileNumber])
// // STEP 3 (ADD HERE)
// // const handleVerifyOtp = () => {

// //   if (otp.length !== 6) {
// //     alert("Enter valid OTP")
// //     return
// //   }

// //   setShowOtpInput(false)
// //   setShowForm(true)

// // }
// const handleVerifyOtp = async () => {

//   if (otp.length !== 6) {
//     alert("Enter valid OTP")
//     return
//   }

//   try {

//     const res = await fetch(
//       "http://127.0.0.1:8000/api/students/verify-otp/",
//       {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json"
//         },
//         body: JSON.stringify({
//           phone: mobileNumber,
//           otp: otp
//         })
//       }
//     )

//     const data = await res.json()

//     if (!res.ok) {
//       alert(data.message || "Invalid OTP")
//       return
//     }

//     alert("OTP verified successfully")

//     setShowOtpInput(false)
//     setShowForm(true)

//   } catch (error) {

//     console.error(error)
//     alert("OTP verification failed")

//   }

// }

//   const handleReset = useCallback(() => {
//     dispatchForm({ type: 'RESET', payload: resetFormData })
//   }, [resetFormData])

//   const handleSubmit = useCallback(async (e) => {
//     e.preventDefault()
//     const errors = validateForm(formData)
// setFormErrors(errors) // store errors in state

// // Stop submission if there are any errors
// if (Object.keys(errors).length > 0) {
//   setIsSubmitting(false) // stop the spinner
//   return
// }
//     setIsSubmitting(true)
//     setError(null)

//     try {
//       const transformedData = {
//         ...formData,
//         interestedInAbroad: formData.interestedInAbroad === 'Yes',
//         internshipCompleted: formData.internshipCompleted === 'Yes',
//         interestedInInternship: formData.interestedInInternship === 'Yes',
//         hasCertifications: formData.hasCertifications === 'Yes',
//         cgpa: parseFloat(formData.cgpa) || 0,
//       }
// const personalRes = await fetch(`${API_BASE_URL}/personal/`, {
//   method: 'POST',
//   headers: { 'Content-Type': 'application/json' },
//   body: JSON.stringify({
//     full_name: formData.fullName,
//     father_name: formData.fatherName,
//     email: formData.email,
//     mobile_number: formData.mobileNumber,
//     gender: formData.gender
//   }),
// })


// if (!personalRes.ok) {
//   const errorData = await personalRes.json()

//   if (errorData.email) {
//     setFormErrors(prev => ({
//       ...prev,
//       email: errorData.email[0]
//     }))
//     setIsSubmitting(false)
//     return
//   }

//   throw new Error('Failed to submit personal info')
// }

// const personalData = await personalRes.json()
// const studentId = personalData.studentId


// // 2️⃣ Academic

// const academicRes = await fetch(`${API_BASE_URL}/academic/`, {
//   method: 'POST',
//   headers: { 'Content-Type': 'application/json' },
//   body: JSON.stringify({
//     student: studentId,
//     college_code: formData.collegeCode,
//     department: formData.department,
//     academic_year: formData.academicYear,
//     year_of_study: formData.yearOfStudy,
//     cgpa: parseFloat(formData.cgpa) || 0
//   }),
// })

// if (!academicRes.ok) {
//   const errorData = await academicRes.json()
//   throw new Error(errorData.message || 'Failed to submit academic info')
// }

// // 3️⃣ Course Interest


// const courseRes = await fetch(`${API_BASE_URL}/course-interest/`, {
//   method: 'POST',
//   headers: { 'Content-Type': 'application/json' },
//   body: JSON.stringify({
//     student: studentId,
//     reason_for_course: formData.reasonForCourse,
//     area_of_interest: formData.areaOfInterest,
//     skills_to_develop: formData.skillsToDevelop
//   }),
// })

// if (!courseRes.ok) {
//   const errorData = await courseRes.json()
//   throw new Error(errorData.message || 'Failed to submit course interest info')
// }
// // 4️⃣ Future Plans
// // await fetch(`${API_BASE_URL}/future-plans/`, {

// const futureRes = await fetch(`${API_BASE_URL}/future-plans/`, {
//   method: 'POST',
//   headers: { 'Content-Type': 'application/json' },
//   body: JSON.stringify({
//     student: studentId,
//     plan_after_graduation: formData.planAfterGraduation,
//     interested_in_abroad: formData.interestedInAbroad === 'Yes',
//     preferred_country: formData.preferredCountry,
//     career_goal_type: formData.careerGoalType
//   }),
// })

// if (!futureRes.ok) {
//   const errorData = await futureRes.json()
//   throw new Error(errorData.message || 'Failed to submit future plans info')
// }


// // 5️⃣ Additional Info
// const additionalRes = await fetch(`${API_BASE_URL}/additional/`, {
//   method: 'POST',
//   headers: { 'Content-Type': 'application/json' },
//   body: JSON.stringify({
//     student: studentId,
//     internship_completed: formData.internshipCompleted === 'Yes',
//     interested_in_internship: formData.interestedInInternship === 'Yes',
//     has_certifications: formData.hasCertifications === 'Yes'
//   }),
// })

// if (!additionalRes.ok) {
//   const errorData = await additionalRes.json()
//   throw new Error(errorData.message || 'Failed to submit additional info')
// }
      
//       setSubmitted(true)
//       handleReset()
//       setTimeout(() => setSubmitted(false), 5000)
//     } catch (err) {
//       console.error('Submission error:', err)
//       setError(err.message || 'Failed to submit form. Please try again.')
//     } finally {
//       setIsSubmitting(false)
//     }
//   }, [formData, handleReset])

//   // ============================================
//   // Memoized Options Data
//   // ============================================
//   const selectOptions = useMemo(() => ({
//     department: [
//       { value: '', label:  'Select Course' },
//       { value: 'B.Tech', label: 'B.Tech' },
//       { value: 'B.Sc', label: 'B.Sc' },
//       { value: 'B.Com', label: 'B.Com' },
//       { value: 'BBA', label: 'BBA' },
//       { value: 'BA', label: 'BA' },
//       { value: 'M.Tech', label: 'M.Tech' },
//       { value: 'M.Sc', label: 'M.Sc' },
//       { value: 'MBA', label: 'MBA' },
//       { value: 'MCA', label: 'MCA' },
//       { value: 'Other', label: 'Other' }
//     ],
//     academicYear: [
//       { value: '', label: 'Select Academic Year' },
//       { value: '2023-2024', label: '2023–2024' },
//       { value: '2024-2025', label: '2024–2025' },
//       { value: '2025-2026', label: '2025–2026' },
//       { value: '2026-2027', label: '2026–2027' },
//       { value: 'Other', label: 'Other' }
//     ],
//     yearOfStudy: [
//       { value: '', label: 'Select Year of Study' },
//       { value: '1st Year', label: '1st Year' },
//       { value: '2nd Year', label: '2nd Year' },
//       { value: '3rd Year', label: '3rd Year' },
//       { value: '4th Year', label: '4th Year' },
//       { value: '5th Year', label: '5th Year' }
//     ],
//     cgpa: [
//       { value: '', label: 'Select CGPA / Percentage Range' },
//       { value: 'Below 60%', label: 'Below 60%' },
//       { value: '60-70%', label: '60–70%' },
//       { value: '70-80%', label: '70–80%' },
//       { value: '80-90%', label: '80–90%' },
//       { value: 'Above 90%', label: 'Above 90%' }
//     ],
//     planAfterGraduation: [
//       { value: '', label: 'Select Plan After Graduation' },
//       { value: 'Higher Studies in India', label: 'Higher Studies in India' },
//       { value: 'Higher Studies Abroad', label: 'Higher Studies Abroad' },
//       { value: 'Job in India', label: 'Job in India' },
//       { value: 'Job Abroad', label: 'Job Abroad' },
//       { value: 'Start a Business', label: 'Start a Business' },
//       { value: 'Competitive Exams', label: 'Competitive Exams' },
//       { value: 'Not Decided', label: 'Not Decided' }
//     ],
//     preferredCountry: [
//       { value: '', label: 'Select Preferred Country' },
//       { value: 'USA', label: 'USA' },
//       { value: 'UK', label: 'UK' },
//       { value: 'Canada', label: 'Canada' },
//       { value: 'Australia', label: 'Australia' },
//       { value: 'Germany', label: 'Germany' },
//       { value: 'Other', label: 'Other' }
//     ],
//     careerGoalType: [
//       { value: '', label: 'Select Career Goal Type' },
//       { value: 'Technical Career', label: 'Technical Career' },
//       { value: 'Management Career', label: 'Management Career' },
//       { value: 'Research Career', label: 'Research Career' },
//       { value: 'Government Sector', label: 'Government Sector' },
//       { value: 'Business / Startup', label: 'Business / Startup' },
//       { value: 'Undecided', label: 'Undecided' }
//     ]
//   }), [])

//   const checkboxOptions = useMemo(() => ({
//     reasonForCourse: ['Personal Interest', 'Family Suggestion', 'Job Opportunities', 'Business Purpose', 'Higher Studies Plan', 'Other'],
//     areaOfInterest: ['Core Subjects', 'Research', 'Software / Technical', 'Management', 'Entrepreneurship', 'Government Jobs', 'Private Sector Jobs'],
//     skillsToDevelop: ['Communication Skills', 'Technical Skills', 'Programming', 'Leadership', 'Problem Solving', 'Public Speaking', 'Analytical Skills']
//   }), [])

//   // ============================================
//   // Input Class Names
//   // ============================================
//   const inputBaseClass = "w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:border-transparent transition duration-200"
//   const inputClass = `${inputBaseClass} hover:border-blue-400 focus:ring-blue-500`
//   const selectClass = `${inputBaseClass} hover:border-green-400 focus:ring-green-500 bg-white`
//   const futureSelectClass = `${inputBaseClass} hover:border-orange-400 focus:ring-orange-500 bg-white`

//   // ============================================
//   // Render based on mobile number state
//   // ============================================
//   // const hasEnteredMobile = mobileNumber.length === 10
//   // const hasEnteredMobile = /^[6-9]\d{9}$/.test(mobileNumber)
//   // const shouldShowForm = directOpen || hasEnteredMobile
//   const shouldShowForm = directOpen || showForm
  

//   return shouldShowForm ? (
//     <StudentForm
//       formData={formData}
//       submitted={submitted}
//       error={error}
//       isSubmitting={isSubmitting}
//       selectOptions={selectOptions}
//       checkboxOptions={checkboxOptions}
//       inputClass={inputClass}
//       selectClass={selectClass}
//       futureSelectClass={futureSelectClass}
//       onFieldChange={handleFieldChange}
//       onCheckboxChange={handleCheckboxChange}
//       onSubmit={handleSubmit}
//       onReset={handleReset}
//        formErrors={formErrors}
//         setFormErrors={setFormErrors}

//         step={step}
//     setStep={setStep}
//     studentId={studentId}
//     setStudentId={setStudentId}
//     />
//   ) : (
//     <LoginScreen
//       mobileNumber={mobileNumber}
//       onMobileChange={handleMobileChange}
//       onContinue={handleContinue}
//       otp={otp}
//   setOtp={setOtp}
//   showOtpInput={showOtpInput}
//   onVerify={handleVerifyOtp}
//     />
//   ) 
// }

// export default App





// import { memo, useCallback, useMemo, useReducer, useState, useEffect } from 'react'


// import { ArrowDown, ChevronLeft, ChevronRight, Check } from "lucide-react"

// // ============================================
// // 1️⃣ Validation Function
// // ============================================
// const validateForm = (data) => {
//   const errors = {}

//   // Personal Info
//   if (!data.fullName.trim()) errors.fullName = "Full Name is required"
//   if (!data.fatherName.trim()) errors.fatherName = "Father's Name is required"
  
//   if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
//   errors.email = "Invalid email format"
// }
//   if (!data.mobileNumber.trim()) {
//     errors.mobileNumber = "Mobile number is required"
  
//   }else if (!/^[6-9]\d{9}$/.test(data.mobileNumber)) {
//   errors.mobileNumber = "Mobile number must start with 6,7,8,9 and be 10 digits"
// }
//   if (!data.gender) errors.gender = "Gender is required"

//   // Academic Info
//   if (!data.collegeCode.trim()) errors.collegeCode = "College code is required"
//   if (!data.department) errors.department = "Department is required"
//   if (!data.academicYear) errors.academicYear = "Academic year is required"
//   if (!data.yearOfStudy) errors.yearOfStudy = "Year of study is required"
//   if (!data.cgpa) errors.cgpa = "CGPA/Percentage is required"

//   // Future Plans
//   if (!data.planAfterGraduation) errors.planAfterGraduation = "Plan after graduation is required"
//   if (!data.interestedInAbroad) errors.interestedInAbroad = "Select if interested in going abroad"
//   if (data.interestedInAbroad === "Yes" && !data.preferredCountry) {
//     errors.preferredCountry = "Preferred country is required"
//   }
//   if (!data.careerGoalType) errors.careerGoalType = "Career goal type is required"

//   // Additional Info
//   if (!data.internshipCompleted) errors.internshipCompleted = "Select if internship completed"
//   if (!data.interestedInInternship) errors.interestedInInternship = "Select if interested in internship"
//   if (!data.hasCertifications) errors.hasCertifications = "Select if has certifications"

//   return errors
// }


// // API Configuration
// // ============================================
// // const API_BASE_URL = import.meta.env.VITE_API_URL ||
// //   (import.meta.env.PROD ? 'https://justklick.co.in/api' : 'http://localhost:8000/api')
// const API_BASE_URL = "http://127.0.0.1:8000/api/students"
// // ============================================
// // Form Reducer - Centralized State Management
// // ============================================
// const formReducer = (state, action) => {
//   switch (action.type) {
//     case 'SET_FIELD':
//       return { ...state, [action.field]: action.value }
//     case 'SET_ARRAY_FIELD': {
//       const { field, value, checked } = action
//       return {
//         ...state,
//         [field]: checked
//           ? [...state[field], value]
//           : state[field].filter(item => item !== value)
//       }
//     }
//     case 'RESET':
//       return { ...action.payload }
//     default:
//       return state
//   }
// }

// // ============================================
// // Initial Form Data
// // ============================================
// const createInitialFormData = (mobileNumber = '') => ({
//   // Personal Information
//   fullName: '',
//   fatherName: '',
//   email: '',
//   mobileNumber,
//   gender: '',

//   // Academic Information
//   collegeCode: '',
//   department: '',
//   academicYear: '',
//   yearOfStudy: '',
//   cgpa: '',

//   // Course Interest & Skills
//   reasonForCourse: [],
//   areaOfInterest: [],
//   skillsToDevelop: [],

//   // Future Plans
//   planAfterGraduation: '',
//   interestedInAbroad: '',
//   preferredCountry: '',
//   careerGoalType: '',

//   // Additional Information
//   internshipCompleted: '',
//   interestedInInternship: '',
//   hasCertifications: ''
// })

// // ============================================
// // Memoized Input Component - True Controlled
// // ============================================
// const TextInput = memo(({
//   name,
//   value,
//   onChange,
//   type = 'text',
//   placeholder,
//   required,
//   className,
//   readOnly,
//   error
// }) => (
//   <div>
//     <input
//       type={type}
//       name={name}
//       value={value}
//       onChange={onChange}
//       placeholder={placeholder}
//       required={required}
//       className={className}
//       readOnly={readOnly}
//     />
//     {error && <p className="text-red-500 text-sm mt-1">{error}</p>}  {/* show error */}
//   </div>
// ))
// TextInput.displayName = 'TextInput'

// const SelectInput = memo(({
//   name,
//   value,
//   onChange,
//   options,
//   required,
//   className,
//   disabled,
//   error
// }) => (
//   <div className="relative">

//     <select
//       name={name}
//       value={value}
//       onChange={onChange}
//       required={required}
//       disabled={disabled}
//       className={`${className} appearance-none pr-10`}
//     >
//       {options.map((option) => (
//         <option key={option.value} value={option.value}>
//           {option.label}
//         </option>
//       ))}
//     </select>

//     {/* Arrow icon */}
//     <ArrowDown
//       size={18}
//       className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none"
//     />

//     {error && (
//       <p className="text-red-500 text-sm mt-1">{error}</p>
//     )}

//   </div>
// ))
// // ============================================
// // Memoized Checkbox Group Component
// // ============================================
// const CheckboxGroup = memo(({
//   label,
//   fieldName,
//   options,
//   selectedValues,
//   onChange
// }) => (
//   <div className="mb-8">
//     <label className="block text-sm font-medium text-gray-700 mb-4">
//       {label} <span className="text-gray-500">(Multiple Selection Allowed)</span>
//     </label>
//     <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
//       {options.map((option) => (
//         <label
//           key={option}
//           className="flex items-center p-3 border border-gray-200 rounded-lg hover:bg-purple-50 cursor-pointer transition duration-200"
//         >
//           <input
//             type="checkbox"
//             value={option}
//             checked={selectedValues.includes(option)}
//             onChange={(e) => onChange(e, fieldName)}
//             className="w-4 h-4 text-purple-600 border-gray-300 rounded focus:ring-purple-500"
//           />
//           <span className="ml-3 text-sm text-gray-700">{option}</span>
//         </label>
//       ))}
//     </div>
//   </div>
// ))
// CheckboxGroup.displayName = 'CheckboxGroup'

// // ============================================
// // Memoized Radio Group Component
// // ============================================

// const RadioGroup = memo(({
//   label,
//   name,
//   options,
//   selectedValue,
//   onChange,
//   required,
//   colorClass = 'orange',
//   error
// }) => {

//   const colorClasses = {
//     orange: 'text-orange-600 focus:ring-orange-500',
//     teal: 'text-teal-600 focus:ring-teal-500'
//   }

//   return (
//     <div>

//       <label className="block text-sm font-medium text-gray-700 mb-3">
//         {label} {required && <span className="text-red-500">*</span>}
//       </label>

//       <div className="flex space-x-8">
//         {options.map((option) => (
//           <label key={option} className="flex items-center cursor-pointer">

//             <input
//               type="radio"
//               name={name}
//               value={option}
//               checked={selectedValue === option}
//               onChange={onChange}
//               required={required}
//               className={`w-4 h-4 border-gray-300 ${colorClasses[colorClass]}`}
//             />

//             <span className="ml-2 text-sm text-gray-700">{option}</span>

//           </label>
//         ))}
//       </div>

//       {error && (
//         <p className="text-red-500 text-sm mt-1">{error}</p>
//       )}

//     </div>
//   )

// })
// RadioGroup.displayName = 'RadioGroup'

// // ============================================
// // Section Header Component
// // ============================================
// const SectionHeader = memo(({ number, title, colorClass }) => {
//   const bgColors = {
//     blue: 'bg-blue-500',
//     green: 'bg-green-500',
//     purple: 'bg-purple-500',
//     orange: 'bg-orange-500',
//     teal: 'bg-teal-500'
//   }

//   return (
//     <div className="flex items-center mb-6">
//       <div className={`w-10 h-10 ${bgColors[colorClass]} rounded-full flex items-center justify-center text-white font-bold mr-3`}>
//         {number}
//       </div>
//       <h2 className="text-2xl font-semibold text-gray-800">{title}</h2>
//     </div>
//   )
// })
// SectionHeader.displayName = 'SectionHeader'

// // ============================================
// // Alert Component
// // ============================================
// const Alert = memo(({ type, message }) => {
//   const styles = {
//     success: 'bg-green-100 border-green-400 text-green-700',
//     error: 'bg-red-100 border-red-400 text-red-700'
//   }

//   const icons = {
//     success: (
//       <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
//         <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
//       </svg>
//     ),
//     error: (
//       <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
//         <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
//       </svg>
//     )
//   }

//   return (
//     <div className={`mb-6 p-4 ${styles[type]} border rounded-lg flex items-center`}>
//       {icons[type]}
//       {message}
//     </div>
//   )
// })
// Alert.displayName = 'Alert'

// // ============================================
// // Loading Spinner Component
// // ============================================
// const Spinner = memo(({ className = 'h-5 w-5' }) => (
//   <svg className={`animate-spin -ml-1 mr-3 ${className} text-white`} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
//     <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
//     <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
//   </svg>
// ))
// Spinner.displayName = 'Spinner'

// // ============================================
// // Login Screen Component (simplified - no OTP)
// // ============================================
// const LoginScreen = memo(({
//   mobileNumber,
//   onMobileChange,
//   onContinue,
//   otp,
//   setOtp,
//   showOtpInput,
//   onVerify,
//    otpTimer,
//   canResend
// }) => (
//   <div className="min-h-screen  flex items-center justify-center py-4 px-4"

//     style={{
//       backgroundImage: "url('https://plus.unsplash.com/premium_photo-1691962725044-d80a7145f7ee?q=80&w=2340&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')",
//       backgroundSize: 'cover',
//       backgroundPosition: 'center',
//       backgroundRepeat: 'no-repeat',
//     }}

//   >
//     <div className="max-w-md w-full">
//       {/* Header */}
//       <div className="text-center mb-8">
//         <div className="w-20 h-20 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
//           <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
//           </svg>
//         </div>
//         <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 mb-2">
//           Student Details Form
//         </h1>
//         <p className="text-white">Enter your mobile number to continue</p>
//       </div>

//       {/* Login Card */}
//       <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
//         <div className="space-y-6">
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">
//               Mobile Number
//             </label>
//             <div className="flex">
//               <span className="inline-flex items-center px-4 bg-gray-100 border border-r-0 border-gray-300 rounded-l-lg text-gray-600">
//                 +91
//               </span>
//               <input
//                 type="tel"
//                 value={mobileNumber}
//                 onChange={onMobileChange}
//                 placeholder="Enter 10-digit mobile number"
//                 className="flex-1 px-4 py-3 border border-gray-300 rounded-r-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200"
//               />
//               {showOtpInput && (
//   <div className="mt-4">
//     <div className="mt-2 text-center">

//   {!canResend ? (
//     <p className="text-gray-500 text-sm">
//       Resend OTP in {otpTimer}s
//     </p>
//   ) : (
//     <button
//       onClick={onContinue}
//       className="text-blue-600 text-sm font-semibold hover:underline"
//     >
//       Resend OTP
//     </button>
//   )}

// </div>
//     <label className="block text-sm font-medium text-gray-700 mb-2">
//       Enter OTP
//     </label>

//     <input
//       type="text"
//       value={otp}
//       maxLength={6}
//       // onChange={(e) => setOtp(e.target.value)}
//       onChange={(e) => {
//     const value = e.target.value.replace(/\D/g, "").slice(0, 6)
//     setOtp(value)
//   }}
//       placeholder="Enter OTP"
//       className="w-full px-4 py-3 border border-gray-300 rounded-lg"
//     />
//   </div>
// )}
//             </div>
//           </div>

//           {/* <button
//             onClick={onContinue} */}
//             <button
//   onClick={showOtpInput ? onVerify : onContinue}
//             disabled={mobileNumber.length !== 10}
//             className="w-full py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-lg shadow-lg hover:from-blue-700 hover:to-purple-700 transform hover:scale-105 transition duration-300 focus:outline-none focus:ring-4 focus:ring-blue-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
//           >
//             <span className="flex items-center justify-center">
//               <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
//               </svg>
//               Continue to Form
//             </span>
//           </button>
//         </div>
//       </div>

//     </div>

//     {/* Footer */}

//   </div>
// ))
// LoginScreen.displayName = 'LoginScreen'

// // ============================================
// // Student Form Component (moved outside App)
// // ============================================
// const StudentForm = memo(({
//   formData,
//   submitted,
//   error,
//   isSubmitting,
//   selectOptions,
//   checkboxOptions,
//   inputClass,
//   selectClass,
//   futureSelectClass,
//   onFieldChange,
//   onCheckboxChange,
//   onSubmit,
//   onReset,
//    formErrors,
//     setFormErrors,
//    step,
//   setStep,
//   studentId,
//   setStudentId
// // }) => (
// }) => {
// const handleNext = () => {

//   let errors = {}

//   // STEP 1 validation
//   if (step === 1) {
//     if (!formData.fullName.trim()) errors.fullName = "Full Name is required"

//     if (!formData.fatherName.trim()) errors.fatherName = "Father name is required"

//     if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
//   errors.email = "Invalid email format"
// }

//     if (!/^[6-9]\d{9}$/.test(formData.mobileNumber)) {
//       errors.mobileNumber = "Mobile number must start with 6,7,8,9 and be 10 digits"
//     }

//     if (!formData.gender) errors.gender = "Gender is required"
//   }

//   // STEP 2 validation
//   if (step === 2) {
//     if (!formData.collegeCode.trim()) errors.collegeCode = "College code is required"
//     if (!formData.department) errors.department = "Department is required"
//     if (!formData.academicYear) errors.academicYear = "Academic year required"
//     if (!formData.yearOfStudy) errors.yearOfStudy = "Year of study required"
//     if (!formData.cgpa) errors.cgpa = "CGPA required"
//   }

//   // STEP 4 validation
//   if (step === 4) {
//     if (!formData.planAfterGraduation) errors.planAfterGraduation = "Plan required"
//     if (!formData.interestedInAbroad) errors.interestedInAbroad = "Select option"
//     if (!formData.careerGoalType) errors.careerGoalType = "Career goal required"
//   }

//   // STEP 5 validation
//   if (step === 5) {
//     if (!formData.internshipCompleted) errors.internshipCompleted = "Select option"
//     if (!formData.interestedInInternship) errors.interestedInInternship = "Select option"
//     if (!formData.hasCertifications) errors.hasCertifications = "Select option"
//   }

//   if (Object.keys(errors).length > 0) {
//     setFormErrors(errors)
//     return
//   }

//   setFormErrors({})
//   setStep(step + 1)
// }
// return (
  
//   <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 py-8 px-4">
//     <div className="max-w-4xl mx-auto">
//       {/* Header */}
//       <div className="text-center mb-8">
//         <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 mb-2">
//           Student Details Form
//         </h1>
//         <p className="text-gray-600">Please fill in all the required information accurately</p>
//       </div>
// {/* 
//       {submitted && <Alert type="success" message="Form submitted successfully!" />} */}
//       {submitted && (
//   <div className="fixed inset-0 flex items-center justify-center z-50">

//     {/* background blur */}
//     <div className="absolute inset-0 bg-black/40 backdrop-blur-sm"></div>

//     {/* popup card */}
//     <div className="relative bg-white rounded-2xl shadow-2xl p-10 text-center max-w-sm w-full mx-4 animate-popup">

//       {/* success icon */}
//       <div className="flex justify-center mb-6">
//         <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">

//           <svg
//             className="w-10 h-10 text-green-600"
//             viewBox="0 0 52 52"
//             fill="none"
//           >
//             <circle
//               cx="26"
//               cy="26"
//               r="25"
//               stroke="currentColor"
//               strokeWidth="2"
//             />
//             <path
//               fill="none"
//               stroke="currentColor"
//               strokeWidth="4"
//               d="M14 27l7 7 16-16"
//             />
//           </svg>

//         </div>
//       </div>

//       <h2 className="text-2xl font-bold text-gray-800 mb-2">
//         Form Submitted!
//       </h2>

//       <p className="text-gray-500">
//         Your details have been successfully submitted.
//       </p>

//     </div>
//   </div>
// )}
//       {error && <Alert type="error" message={error} />}
// {submitted && (
//   <div className="fixed inset-0 flex items-center justify-center z-50">
 
//     {/* background blur */}
//     <div className="absolute inset-0 bg-black/40 backdrop-blur-sm"></div>
 
//     {/* popup card */}
//     <div className="relative bg-white rounded-2xl shadow-2xl p-10 text-center max-w-sm w-full mx-4 animate-popup">
 
//       {/* success icon */}
//       <div className="flex justify-center mb-6">
//         <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
 
//           <svg
//             className="w-10 h-10 text-green-600 checkmark"
//             viewBox="0 0 52 52"
//             fill="none"
//           >
//             <circle
//               cx="26"
//               cy="26"
//               r="25"
//               stroke="currentColor"
//               strokeWidth="2"
//               className="circle"
//             />
//             <path
//               fill="none"
//               stroke="currentColor"
//               strokeWidth="4"
//               d="M14 27l7 7 16-16"
//               className="check"
//             />
//           </svg>
 
//         </div>
//       </div>
 
//       <h2 className="text-2xl font-bold text-gray-800 mb-2">
//        THANK YOU !
//       </h2>
 
//       <p className="text-gray-500">
//         Your details have been successfully submitted.
//       </p>
 
//     </div>
//   </div>
// )}
//       <form onSubmit={onSubmit} className="space-y-8">
//         {/* Section 1: Personal Information */}
//         {/* <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100"> */}
//         {step === 1 && (
// <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
//           <SectionHeader number={1} title="Personal Information" colorClass="blue" />

//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Full Name <span className="text-red-500">*</span>
//               </label>
//               <TextInput
//                 name="fullName"
//                 value={formData.fullName}
//                 onChange={onFieldChange}
//                 required
//                 className={inputClass}
//                 placeholder="Enter your full name"
//                  error={formErrors.fullName} 
//               />
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Father's Name <span className="text-red-500">*</span>
//               </label>
//               <TextInput
//                 name="fatherName"
//                 value={formData.fatherName}
//                 onChange={onFieldChange}
//                 required
//                 className={inputClass}
//                 placeholder="Enter father's name"
//                 error={formErrors.fatherName} 
//               />
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Email ID 
//                 {/* <span className="text-red-500">*</span> */}
//               </label>
//               <TextInput
//                 type="email"
//                 name="email"
//                 value={formData.email}
//                 onChange={onFieldChange}
//                 // required
//                 className={inputClass}
//                 placeholder="example@email.com"
//                 error={formErrors.email} 
//               />
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Mobile Number <span className="text-red-500">*</span>
//               </label>
//               <TextInput
//                 type="tel"
//                 name="mobileNumber"
//                 value={formData.mobileNumber}
//                 onChange={onFieldChange}
//                 required
//                 className={inputClass}
//                 placeholder="Enter 10-digit mobile number"
//                  error={formErrors.mobileNumber} 
//               />
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-3">
//                 Gender <span className="text-red-500">*</span>
//               </label>
//               <div className="flex space-x-8">
//                 {['Male', 'Female'].map((option) => (
//                   <label key={option} className="flex items-center cursor-pointer">
//                     <input
//                       type="radio"
//                       name="gender"
//                       value={option}
//                       checked={formData.gender === option}
//                       onChange={onFieldChange}
//                       required
//                       className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
//                     />
//                     <span className="ml-2 text-sm text-gray-700">{option}</span>
//                   </label>
//                 ))}
//               </div>
//               {formErrors.gender && (
//   <p className="text-red-500 text-sm mt-1">{formErrors.gender}</p>
// )}
//             </div>
//           </div>
//         </div>
        
// )}

//         {/* Section 2: Academic Information */}
//         {/* <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100"> */}
//         {step === 2 && (
// <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
//           <SectionHeader number={2} title="Academic Information" colorClass="green" />

//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 College Code <span className="text-red-500">*</span>
//               </label>
//               <TextInput
//                 name="collegeCode"
//                 value={formData.collegeCode}
//                 onChange={onFieldChange}
//                 required
//                 className={selectClass}
//                 placeholder="Enter college code"
//                 error={formErrors.collegeCode}
//               />
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Department / Course <span className="text-red-500">*</span>
//               </label>
//               <SelectInput
//                 name="department"
//                 value={formData.department}
//                 onChange={onFieldChange}
//                 options={selectOptions.department}
//                 required
//                 className={selectClass}
//                 error={formErrors.department}
//               />
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Academic Year <span className="text-red-500">*</span>
//               </label>
//               <SelectInput
//                 name="academicYear"
//                 value={formData.academicYear}
//                 onChange={onFieldChange}
//                 options={selectOptions.academicYear}
//                 required
//                 className={selectClass}
//                  error={formErrors.academicYear}
//               />
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Year of Study <span className="text-red-500">*</span>
//               </label>
//               <SelectInput
//                 name="yearOfStudy"
//                 value={formData.yearOfStudy}
//                 onChange={onFieldChange}
//                 options={selectOptions.yearOfStudy}
//                 required
//                 className={selectClass}
//                 error={formErrors.yearOfStudy}
//               />
//             </div>

//             <div className="md:col-span-2">
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Current CGPA / Percentage <span className="text-red-500">*</span>
//               </label>
//               <SelectInput
//                 name="cgpa"
//                 value={formData.cgpa}
//                 onChange={onFieldChange}
//                 options={selectOptions.cgpa}
//                 required
//                 className={selectClass}
//                 error={formErrors.cgpa}
//               />
//             </div>
//           </div>
//         </div>
//       )}

//         {/* Section 3: Course Interest & Skills */}
//         {/* <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100"> */}
//         {step === 3 && (
// <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
//           <SectionHeader number={3} title="Course Interest & Skills" colorClass="purple" />

//           <CheckboxGroup
//             label="Reason for Choosing This Course"
//             fieldName="reasonForCourse"
//             options={checkboxOptions.reasonForCourse}
//             selectedValues={formData.reasonForCourse}
//             onChange={onCheckboxChange}
//           />

//           <CheckboxGroup
//             label="Area of Interest"
//             fieldName="areaOfInterest"
//             options={checkboxOptions.areaOfInterest}
//             selectedValues={formData.areaOfInterest}
//             onChange={onCheckboxChange}
//           />

//           <CheckboxGroup
//             label="Skills Want to Develop"
//             fieldName="skillsToDevelop"
//             options={checkboxOptions.skillsToDevelop}
//             selectedValues={formData.skillsToDevelop}
//             onChange={onCheckboxChange}
//           />
//         </div>
        
// )}

//         {/* Section 4: Future Plans */}
//         {/* <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100"> */}
//         {step === 4 && (
// <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
//           <SectionHeader number={4} title="Future Plans" colorClass="orange" />

//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Plan After Graduation <span className="text-red-500">*</span>
//               </label>
//               <SelectInput
//                 name="planAfterGraduation"
//                 value={formData.planAfterGraduation}
//                 onChange={onFieldChange}
//                 options={selectOptions.planAfterGraduation}
//                 required
//                 className={futureSelectClass}
//                 error={formErrors.planAfterGraduation}
//               />
//             </div>

//             <RadioGroup
//               label="Interested in Going Abroad?"
//               name="interestedInAbroad"
//               options={['Yes', 'No', 'Maybe']}
//               selectedValue={formData.interestedInAbroad}
//               onChange={onFieldChange}
//               required
//               colorClass="orange"
//               error={formErrors.interestedInAbroad}
//             />

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Preferred Country (If Abroad)
//               </label>
//               <SelectInput
//                 name="preferredCountry"
//                 value={formData.preferredCountry}
//                 onChange={onFieldChange}
//                 options={selectOptions.preferredCountry}
//                 className={futureSelectClass}
//                 disabled={formData.interestedInAbroad === 'No'}
//               />
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Career Goal Type <span className="text-red-500">*</span>
//               </label>
//               <SelectInput
//                 name="careerGoalType"
//                 value={formData.careerGoalType}
//                 onChange={onFieldChange}
//                 options={selectOptions.careerGoalType}
//                 required
//                 className={futureSelectClass}
//                   error={formErrors.careerGoalType}

//               />
//             </div>
//           </div>
//         </div>
//         )}

//         {/* Section 5: Additional Information */}
//         {/* <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100"> */}
//         {step === 5 && (
// <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
//           <SectionHeader number={5} title="Additional Information" colorClass="teal" />

//           <div className="space-y-6">
//             <RadioGroup
//               label="Internship Completed?"
//               name="internshipCompleted"
//               options={['Yes', 'No']}
//               selectedValue={formData.internshipCompleted}
//               onChange={onFieldChange}
//               required
//               colorClass="teal"
//             />

//             <RadioGroup
//               label="Interested in Internship Opportunities?"
//               name="interestedInInternship"
//               options={['Yes', 'No']}
//               selectedValue={formData.interestedInInternship}
//               onChange={onFieldChange}
//               required
//               colorClass="teal"
//             />

//             <RadioGroup
//               label="Have Certifications?"
//               name="hasCertifications"
//               options={['Yes', 'No']}
//               selectedValue={formData.hasCertifications}
//               onChange={onFieldChange}
//               required
//               colorClass="teal"
//             />
//           </div>
//         </div>
//         )}

//         {/* Submit and Reset Buttons */}
      
//         <div className="flex justify-between pt-8">

// {step > 1 && (
// <button
// type="button"
// onClick={() => setStep(step - 1)}
// // className="px-6 py-3 bg-gray-300 rounded-lg"
// className="px-6 py-3 bg-gray-300 rounded-lg flex items-center gap-2"
// >
// <ChevronLeft size={18}/>
// Previous
// </button>
// )}

// {step < 5 && (
// <button
// type="button"
// onClick={handleNext}
// // className="px-6 py-3 bg-blue-600 text-white rounded-lg"
// className="px-6 py-3 bg-blue-600 text-white rounded-lg flex items-center gap-2"
// >
// Next
// <ChevronRight size={18}/>
// </button>
// )}

// {step === 5 && (
// <button
// type="submit"
// className="px-6 py-3 bg-green-600 text-white rounded-lg"
// >
// Submit
// </button>
// )}

// </div>
//       </form>

//       {/* Footer */}
//       <div className="text-center text-gray-500 text-sm mt-4">
//         <p>© 2026 Student Details Form. All rights reserved.</p>
//       </div>
//     </div>
//   </div>
// )
// })
// StudentForm.displayName = 'StudentForm'

// const OtpScreen = ({ otp, setOtp, onVerify }) => {

//   return (
//     <div className="min-h-screen flex items-center justify-center">

//       <div className="bg-white p-8 rounded-xl shadow-lg w-96">

//         <h2 className="text-xl font-bold mb-4 text-center">
//           Enter OTP
//         </h2>

//         <input
//           type="text"
//           value={otp}
//           // onChange={(e)=>setOtp(e.target.value)}
//           maxLength={6}
//   onChange={(e) => {
//     const value = e.target.value.replace(/\D/g, "").slice(0,6)
//     setOtp(value)
//   }}
//           placeholder="Enter OTP"
//           className="w-full border p-3 rounded mb-4"
//         />

//         <button
//           onClick={onVerify}
//           className="w-full bg-blue-600 text-white p-3 rounded"
//         >
//           Verify OTP
//         </button>

//       </div>

//     </div>
//   )
// }

// // ============================================
// // Main App Component
// // ============================================
// function App({ directOpen = false }) {
//   // ============================================
//   // Mobile Number State
//   // ============================================
//   const [mobileNumber, setMobileNumber] = useState('')
//   const [showForm, setShowForm] = useState(false)
  
//     // OTP states (ADD HERE)
//   const [otp, setOtp] = useState("")
//   const [showOtpInput, setShowOtpInput] = useState(false)
//     // ✅ ADD HERE
//   const [otpTimer, setOtpTimer] = useState(60)
//   const [canResend, setCanResend] = useState(false)
//   // 👇 ADD THIS BLOCK HERE
//   useEffect(() => {

//     // if (!showOtpInput) return
//       if (!showOtpInput || otpTimer === 0) return

//     const interval = setInterval(() => {

//       setOtpTimer((prev) => {

//         if (prev <= 1) {
//           clearInterval(interval)
//           setCanResend(true)
//           return 0
//         }

//         return prev - 1
//       })

//     }, 1000)

//     return () => clearInterval(interval)
// }, [showOtpInput, otpTimer])
//   // ============================================
//   // Form State with Reducer
//   // ============================================
//   const [formData, dispatchForm] = useReducer(formReducer, createInitialFormData())
//   const [submitted, setSubmitted] = useState(false)
//   const [isSubmitting, setIsSubmitting] = useState(false)
//   const [error, setError] = useState(null)
//   const [formErrors, setFormErrors] = useState({})
//   //
//   const [step, setStep] = useState(1)
//   const [studentId, setStudentId] = useState(null)

//   // ============================================
//   // Memoized Initial Form Data for Reset
//   // ============================================
//   const resetFormData = useMemo(() => createInitialFormData(mobileNumber), [mobileNumber])

//   // ============================================
//   // Stable Event Handlers with useCallback
//   // ============================================
//   const handleFieldChange = useCallback((e) => {
//   let { name, value } = e.target

//   if (name === "fullName" || name === "fatherName") {
//     value = value.replace(/[^a-zA-Z\s]/g, '')
//   }

//   if (name === "mobileNumber") {
//     value = value.replace(/\D/g, '').slice(0, 10)
//   }

//   dispatchForm({
//     type: 'SET_FIELD',
//     field: name,
//     value
//   })
// }, [])

//   const handleCheckboxChange = useCallback((e, fieldName) => {
//     const { value, checked } = e.target
//     dispatchForm({ type: 'SET_ARRAY_FIELD', field: fieldName, value, checked })
//   }, [])

//   const handleMobileChange = useCallback((e) => {
//   let value = e.target.value.replace(/\D/g, '')
//   value = value.slice(0, 10)

//   if (value.length === 1 && !/[6-9]/.test(value)) {
//     return
//   }

//   setMobileNumber(value)
// }, [])

//   // const handleContinue = useCallback(() => {
//   //   if (mobileNumber.length !== 10) {
//   //     alert('Please enter a valid 10-digit mobile number')
//   //     return
//   //   }
//   //   dispatchForm({ type: 'SET_FIELD', field: 'mobileNumber', value: mobileNumber })
//   // }, [mobileNumber])

// //   const handleContinue = useCallback(() => {

// //   if (!/^[6-9]\d{9}$/.test(mobileNumber)) {
// //     alert('Please enter a valid mobile number')
// //     return
// //   }

// //   dispatchForm({
// //     type: 'SET_FIELD',
// //     field: 'mobileNumber',
// //     value: mobileNumber
// //   })

// //   setShowForm(true)

// // }, [mobileNumber])
// const handleContinue = useCallback(async () => {

//   if (!/^[6-9]\d{9}$/.test(mobileNumber)) {
//     alert("Please enter a valid mobile number")
//     return
//   }

//   try {

//     const res = await fetch("http://127.0.0.1:8000/api/students/send-otp/", {
//   method: "POST",
//   headers: {
//     "Content-Type": "application/json"
//   },
//   body: JSON.stringify({
//     phone: mobileNumber
//   })
// })

//     const data = await res.json()

//     if (!res.ok) {
//       throw new Error(data.message || "Failed to send OTP")
//     }

//     alert("OTP sent successfully")

//     dispatchForm({
//       type: "SET_FIELD",
//       field: "mobileNumber",
//       value: mobileNumber
//     })

//     // next step will be OTP screen
//     // setShowForm(true)
//     setShowOtpInput(true)
//     setOtpTimer(60)
// setCanResend(false)

//   } catch (err) {
//     console.error(err)
//     alert("Failed to send OTP")
//   }

// }, [mobileNumber])
// // STEP 3 (ADD HERE)
// // const handleVerifyOtp = () => {

// //   if (otp.length !== 6) {
// //     alert("Enter valid OTP")
// //     return
// //   }

// //   setShowOtpInput(false)
// //   setShowForm(true)

// // }
// const handleVerifyOtp = async () => {

//   if (otp.length !== 6) {
//     alert("Enter valid OTP")
//     return
//   }

//   try {

//     const res = await fetch(
//       "http://127.0.0.1:8000/api/students/verify-otp/",
//       {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json"
//         },
//         body: JSON.stringify({
//           phone: mobileNumber,
//           otp: otp
//         })
//       }
//     )

//     const data = await res.json()

//     if (!res.ok) {
//       alert(data.message || "Invalid OTP")
//       return
//     }

//     alert("OTP verified successfully")

//     setShowOtpInput(false)
//     setShowForm(true)

//   } catch (error) {

//     console.error(error)
//     alert("OTP verification failed")

//   }

// }

//   const handleReset = useCallback(() => {
//     dispatchForm({ type: 'RESET', payload: resetFormData })
//   }, [resetFormData])

//   const handleSubmit = useCallback(async (e) => {
//     e.preventDefault()
//     const errors = validateForm(formData)
// setFormErrors(errors) // store errors in state

// // Stop submission if there are any errors
// if (Object.keys(errors).length > 0) {
//   setIsSubmitting(false) // stop the spinner
//   return
// }
//     setIsSubmitting(true)
//     setError(null)

//     try {
//       const transformedData = {
//         ...formData,
//         interestedInAbroad: formData.interestedInAbroad === 'Yes',
//         internshipCompleted: formData.internshipCompleted === 'Yes',
//         interestedInInternship: formData.interestedInInternship === 'Yes',
//         hasCertifications: formData.hasCertifications === 'Yes',
//         cgpa: parseFloat(formData.cgpa) || 0,
//       }
// const personalRes = await fetch(`${API_BASE_URL}/personal/`, {
//   method: 'POST',
//   headers: { 'Content-Type': 'application/json' },
//   body: JSON.stringify({
//     full_name: formData.fullName,
//     father_name: formData.fatherName,
//     email: formData.email,
//     mobile_number: formData.mobileNumber,
//     gender: formData.gender
//   }),
// })


// if (!personalRes.ok) {
//   const errorData = await personalRes.json()

//   if (errorData.email) {
//     setFormErrors(prev => ({
//       ...prev,
//       email: errorData.email[0]
//     }))
//     setIsSubmitting(false)
//     return
//   }

//   throw new Error('Failed to submit personal info')
// }

// const personalData = await personalRes.json()
// const studentId = personalData.studentId


// // 2️⃣ Academic

// const academicRes = await fetch(`${API_BASE_URL}/academic/`, {
//   method: 'POST',
//   headers: { 'Content-Type': 'application/json' },
//   body: JSON.stringify({
//     student: studentId,
//     college_code: formData.collegeCode,
//     department: formData.department,
//     academic_year: formData.academicYear,
//     year_of_study: formData.yearOfStudy,
//     cgpa: parseFloat(formData.cgpa) || 0
//   }),
// })

// if (!academicRes.ok) {
//   const errorData = await academicRes.json()
//   throw new Error(errorData.message || 'Failed to submit academic info')
// }

// // 3️⃣ Course Interest


// const courseRes = await fetch(`${API_BASE_URL}/course-interest/`, {
//   method: 'POST',
//   headers: { 'Content-Type': 'application/json' },
//   body: JSON.stringify({
//     student: studentId,
//     reason_for_course: formData.reasonForCourse,
//     area_of_interest: formData.areaOfInterest,
//     skills_to_develop: formData.skillsToDevelop
//   }),
// })

// if (!courseRes.ok) {
//   const errorData = await courseRes.json()
//   throw new Error(errorData.message || 'Failed to submit course interest info')
// }
// // 4️⃣ Future Plans
// // await fetch(`${API_BASE_URL}/future-plans/`, {

// const futureRes = await fetch(`${API_BASE_URL}/future-plans/`, {
//   method: 'POST',
//   headers: { 'Content-Type': 'application/json' },
//   body: JSON.stringify({
//     student: studentId,
//     plan_after_graduation: formData.planAfterGraduation,
//     interested_in_abroad: formData.interestedInAbroad === 'Yes',
//     preferred_country: formData.preferredCountry,
//     career_goal_type: formData.careerGoalType
//   }),
// })

// if (!futureRes.ok) {
//   const errorData = await futureRes.json()
//   throw new Error(errorData.message || 'Failed to submit future plans info')
// }


// // 5️⃣ Additional Info
// const additionalRes = await fetch(`${API_BASE_URL}/additional/`, {
//   method: 'POST',
//   headers: { 'Content-Type': 'application/json' },
//   body: JSON.stringify({
//     student: studentId,
//     internship_completed: formData.internshipCompleted === 'Yes',
//     interested_in_internship: formData.interestedInInternship === 'Yes',
//     has_certifications: formData.hasCertifications === 'Yes'
//   }),
// })

// if (!additionalRes.ok) {
//   const errorData = await additionalRes.json()
//   throw new Error(errorData.message || 'Failed to submit additional info')
// }
      
//       setSubmitted(true)
//       handleReset()
//       setTimeout(() => setSubmitted(false), 5000)
//     } catch (err) {
//       console.error('Submission error:', err)
//       setError(err.message || 'Failed to submit form. Please try again.')
//     } finally {
//       setIsSubmitting(false)
//     }
//   }, [formData, handleReset])

//   // ============================================
//   // Memoized Options Data
//   // ============================================
//   const selectOptions = useMemo(() => ({
//     department: [
//       { value: '', label:  'Select Course' },
//       { value: 'B.Tech', label: 'B.Tech' },
//       { value: 'B.Sc', label: 'B.Sc' },
//       { value: 'B.Com', label: 'B.Com' },
//       { value: 'BBA', label: 'BBA' },
//       { value: 'BA', label: 'BA' },
//       { value: 'M.Tech', label: 'M.Tech' },
//       { value: 'M.Sc', label: 'M.Sc' },
//       { value: 'MBA', label: 'MBA' },
//       { value: 'MCA', label: 'MCA' },
//       { value: 'Other', label: 'Other' }
//     ],
//     academicYear: [
//       { value: '', label: 'Select Academic Year' },
//       { value: '2023-2024', label: '2023–2024' },
//       { value: '2024-2025', label: '2024–2025' },
//       { value: '2025-2026', label: '2025–2026' },
//       { value: '2026-2027', label: '2026–2027' },
//       { value: 'Other', label: 'Other' }
//     ],
//     yearOfStudy: [
//       { value: '', label: 'Select Year of Study' },
//       { value: '1st Year', label: '1st Year' },
//       { value: '2nd Year', label: '2nd Year' },
//       { value: '3rd Year', label: '3rd Year' },
//       { value: '4th Year', label: '4th Year' },
//       { value: '5th Year', label: '5th Year' }
//     ],
//     cgpa: [
//       { value: '', label: 'Select CGPA / Percentage Range' },
//       { value: 'Below 60%', label: 'Below 60%' },
//       { value: '60-70%', label: '60–70%' },
//       { value: '70-80%', label: '70–80%' },
//       { value: '80-90%', label: '80–90%' },
//       { value: 'Above 90%', label: 'Above 90%' }
//     ],
//     planAfterGraduation: [
//       { value: '', label: 'Select Plan After Graduation' },
//       { value: 'Higher Studies in India', label: 'Higher Studies in India' },
//       { value: 'Higher Studies Abroad', label: 'Higher Studies Abroad' },
//       { value: 'Job in India', label: 'Job in India' },
//       { value: 'Job Abroad', label: 'Job Abroad' },
//       { value: 'Start a Business', label: 'Start a Business' },
//       { value: 'Competitive Exams', label: 'Competitive Exams' },
//       { value: 'Not Decided', label: 'Not Decided' }
//     ],
//     preferredCountry: [
//       { value: '', label: 'Select Preferred Country' },
//       { value: 'USA', label: 'USA' },
//       { value: 'UK', label: 'UK' },
//       { value: 'Canada', label: 'Canada' },
//       { value: 'Australia', label: 'Australia' },
//       { value: 'Germany', label: 'Germany' },
//       { value: 'Other', label: 'Other' }
//     ],
//     careerGoalType: [
//       { value: '', label: 'Select Career Goal Type' },
//       { value: 'Technical Career', label: 'Technical Career' },
//       { value: 'Management Career', label: 'Management Career' },
//       { value: 'Research Career', label: 'Research Career' },
//       { value: 'Government Sector', label: 'Government Sector' },
//       { value: 'Business / Startup', label: 'Business / Startup' },
//       { value: 'Undecided', label: 'Undecided' }
//     ]
//   }), [])

//   const checkboxOptions = useMemo(() => ({
//     reasonForCourse: ['Personal Interest', 'Family Suggestion', 'Job Opportunities', 'Business Purpose', 'Higher Studies Plan', 'Other'],
//     areaOfInterest: ['Core Subjects', 'Research', 'Software / Technical', 'Management', 'Entrepreneurship', 'Government Jobs', 'Private Sector Jobs'],
//     skillsToDevelop: ['Communication Skills', 'Technical Skills', 'Programming', 'Leadership', 'Problem Solving', 'Public Speaking', 'Analytical Skills']
//   }), [])

//   // ============================================
//   // Input Class Names
//   // ============================================
//   const inputBaseClass = "w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:border-transparent transition duration-200"
//   const inputClass = `${inputBaseClass} hover:border-blue-400 focus:ring-blue-500`
//   const selectClass = `${inputBaseClass} hover:border-green-400 focus:ring-green-500 bg-white`
//   const futureSelectClass = `${inputBaseClass} hover:border-orange-400 focus:ring-orange-500 bg-white`

//   // ============================================
//   // Render based on mobile number state
//   // ============================================
//   // const hasEnteredMobile = mobileNumber.length === 10
//   // const hasEnteredMobile = /^[6-9]\d{9}$/.test(mobileNumber)
//   // const shouldShowForm = directOpen || hasEnteredMobile
//   const shouldShowForm = directOpen || showForm
  

//   return shouldShowForm ? (
//     <StudentForm
//       formData={formData}
//       submitted={submitted}
//       error={error}
//       isSubmitting={isSubmitting}
//       selectOptions={selectOptions}
//       checkboxOptions={checkboxOptions}
//       inputClass={inputClass}
//       selectClass={selectClass}
//       futureSelectClass={futureSelectClass}
//       onFieldChange={handleFieldChange}
//       onCheckboxChange={handleCheckboxChange}
//       onSubmit={handleSubmit}
//       onReset={handleReset}
//        formErrors={formErrors}
//         setFormErrors={setFormErrors}

//         step={step}
//     setStep={setStep}
//     studentId={studentId}
//     setStudentId={setStudentId}
//     />
//   ) : (
//     <LoginScreen
//       mobileNumber={mobileNumber}
//       onMobileChange={handleMobileChange}
//       onContinue={handleContinue}
//       otp={otp}
//   setOtp={setOtp}
//   showOtpInput={showOtpInput}
//   onVerify={handleVerifyOtp}
//   otpTimer={otpTimer}
//   canResend={canResend}
//     />
//   ) 
// }

// export default App




// import { memo, useCallback, useMemo, useReducer, useState, useEffect } from 'react'


// import { ArrowDown, ChevronLeft, ChevronRight, Check } from "lucide-react"

// // ============================================
// // 1️⃣ Validation Function
// // ============================================
// const validateForm = (data) => {
//   const errors = {}

//   // Personal Info
//   if (!data.fullName.trim()) errors.fullName = "Full Name is required"
//   if (!data.fatherName.trim()) errors.fatherName = "Father's Name is required"
  
//   if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
//   errors.email = "Invalid email format"
// }
//   if (!data.mobileNumber.trim()) {
//     errors.mobileNumber = "Mobile number is required"
  
//   }else if (!/^[6-9]\d{9}$/.test(data.mobileNumber)) {
//   errors.mobileNumber = "Mobile number must start with 6,7,8,9 and be 10 digits"
// }
//   if (!data.gender) errors.gender = "Gender is required"

//   // Academic Info
//   if (!data.collegeCode.trim()) errors.collegeCode = "College code is required"
//   if (!data.department) errors.department = "Department is required"
//   if (!data.academicYear) errors.academicYear = "Academic year is required"
//   if (!data.yearOfStudy) errors.yearOfStudy = "Year of study is required"
//   if (!data.cgpa) errors.cgpa = "CGPA/Percentage is required"

//   // Future Plans
//   if (!data.planAfterGraduation) errors.planAfterGraduation = "Plan after graduation is required"
//   if (!data.interestedInAbroad) errors.interestedInAbroad = "Select if interested in going abroad"
//   if (data.interestedInAbroad === "Yes" && !data.preferredCountry) {
//     errors.preferredCountry = "Preferred country is required"
//   }
//   if (!data.careerGoalType) errors.careerGoalType = "Career goal type is required"

//   // Additional Info
//   if (!data.internshipCompleted) errors.internshipCompleted = "Select if internship completed"
//   if (!data.interestedInInternship) errors.interestedInInternship = "Select if interested in internship"
//   if (!data.hasCertifications) errors.hasCertifications = "Select if has certifications"

//   return errors
// }


// // API Configuration
// // ============================================
// // const API_BASE_URL = import.meta.env.VITE_API_URL ||
// //   (import.meta.env.PROD ? 'https://justklick.co.in/api' : 'http://localhost:8000/api')
// const API_BASE_URL = "http://127.0.0.1:8000/api/students"
// // ============================================
// // Form Reducer - Centralized State Management
// // ============================================
// const formReducer = (state, action) => {
//   switch (action.type) {
//     case 'SET_FIELD':
//       return { ...state, [action.field]: action.value }
//     case 'SET_ARRAY_FIELD': {
//       const { field, value, checked } = action
//       return {
//         ...state,
//         [field]: checked
//           ? [...state[field], value]
//           : state[field].filter(item => item !== value)
//       }
//     }
//     case 'RESET':
//       return { ...action.payload }
//     default:
//       return state
//   }
// }

// // ============================================
// // Initial Form Data
// // ============================================
// const createInitialFormData = (mobileNumber = '') => ({
//   // Personal Information
//   fullName: '',
//   fatherName: '',
//   email: '',
//   mobileNumber,
//   gender: '',

//   // Academic Information
//   collegeCode: '',
//   department: '',
//   academicYear: '',
//   yearOfStudy: '',
//   cgpa: '',

//   // Course Interest & Skills
//   reasonForCourse: [],
//   areaOfInterest: [],
//   skillsToDevelop: [],

//   // Future Plans
//   planAfterGraduation: '',
//   interestedInAbroad: '',
//   preferredCountry: '',
//   careerGoalType: '',

//   // Additional Information
//   internshipCompleted: '',
//   interestedInInternship: '',
//   hasCertifications: ''
// })

// // ============================================
// // Memoized Input Component - True Controlled
// // ============================================
// const TextInput = memo(({
//   name,
//   value,
//   onChange,
//   type = 'text',
//   placeholder,
//   required,
//   className,
//   readOnly,
//   error
// }) => (
//   <div>
//     <input
//       type={type}
//       name={name}
//       value={value}
//       onChange={onChange}
//       placeholder={placeholder}
//       required={required}
//       className={className}
//       readOnly={readOnly}
//     />
//     {error && <p className="text-red-500 text-sm mt-1">{error}</p>}  {/* show error */}
//   </div>
// ))
// TextInput.displayName = 'TextInput'

// const SelectInput = memo(({
//   name,
//   value,
//   onChange,
//   options,
//   required,
//   className,
//   disabled,
//   error
// }) => (
//   <div className="relative">

//     <select
//       name={name}
//       value={value}
//       onChange={onChange}
//       required={required}
//       disabled={disabled}
//       className={`${className} appearance-none pr-10`}
//     >
//       {options.map((option) => (
//         <option key={option.value} value={option.value}>
//           {option.label}
//         </option>
//       ))}
//     </select>

//     {/* Arrow icon */}
//     <ArrowDown
//       size={18}
//       className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none"
//     />

//     {error && (
//       <p className="text-red-500 text-sm mt-1">{error}</p>
//     )}

//   </div>
// ))
// // ============================================
// // Memoized Checkbox Group Component
// // ============================================
// const CheckboxGroup = memo(({
//   label,
//   fieldName,
//   options,
//   selectedValues,
//   onChange
// }) => (
//   <div className="mb-8">
//     <label className="block text-sm font-medium text-gray-700 mb-4">
//       {label} <span className="text-gray-500">(Multiple Selection Allowed)</span>
//     </label>
//     <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
//       {options.map((option) => (
//         <label
//           key={option}
//           className="flex items-center p-3 border border-gray-200 rounded-lg hover:bg-purple-50 cursor-pointer transition duration-200"
//         >
//           <input
//             type="checkbox"
//             value={option}
//             checked={selectedValues.includes(option)}
//             onChange={(e) => onChange(e, fieldName)}
//             className="w-4 h-4 text-purple-600 border-gray-300 rounded focus:ring-purple-500"
//           />
//           <span className="ml-3 text-sm text-gray-700">{option}</span>
//         </label>
//       ))}
//     </div>
//   </div>
// ))
// CheckboxGroup.displayName = 'CheckboxGroup'

// // ============================================
// // Memoized Radio Group Component
// // ============================================

// const RadioGroup = memo(({
//   label,
//   name,
//   options,
//   selectedValue,
//   onChange,
//   required,
//   colorClass = 'orange',
//   error
// }) => {

//   const colorClasses = {
//     orange: 'text-orange-600 focus:ring-orange-500',
//     teal: 'text-teal-600 focus:ring-teal-500'
//   }

//   return (
//     <div>

//       <label className="block text-sm font-medium text-gray-700 mb-3">
//         {label} {required && <span className="text-red-500">*</span>}
//       </label>

//       <div className="flex space-x-8">
//         {options.map((option) => (
//           <label key={option} className="flex items-center cursor-pointer">

//             <input
//               type="radio"
//               name={name}
//               value={option}
//               checked={selectedValue === option}
//               onChange={onChange}
//               required={required}
//               className={`w-4 h-4 border-gray-300 ${colorClasses[colorClass]}`}
//             />

//             <span className="ml-2 text-sm text-gray-700">{option}</span>

//           </label>
//         ))}
//       </div>

//       {error && (
//         <p className="text-red-500 text-sm mt-1">{error}</p>
//       )}

//     </div>
//   )

// })
// RadioGroup.displayName = 'RadioGroup'

// // ============================================
// // Section Header Component
// // ============================================
// const SectionHeader = memo(({ number, title, colorClass }) => {
//   const bgColors = {
//     blue: 'bg-blue-500',
//     green: 'bg-green-500',
//     purple: 'bg-purple-500',
//     orange: 'bg-orange-500',
//     teal: 'bg-teal-500'
//   }

//   return (
//     <div className="flex items-center mb-6">
//       <div className={`w-10 h-10 ${bgColors[colorClass]} rounded-full flex items-center justify-center text-white font-bold mr-3`}>
//         {number}
//       </div>
//       <h2 className="text-2xl font-semibold text-gray-800">{title}</h2>
//     </div>
//   )
// })
// SectionHeader.displayName = 'SectionHeader'

// // ============================================
// // Alert Component
// // ============================================
// const Alert = memo(({ type, message }) => {
//   const styles = {
//     success: 'bg-green-100 border-green-400 text-green-700',
//     error: 'bg-red-100 border-red-400 text-red-700'
//   }

//   const icons = {
//     success: (
//       <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
//         <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
//       </svg>
//     ),
//     error: (
//       <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
//         <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
//       </svg>
//     )
//   }

//   return (
//     <div className={`mb-6 p-4 ${styles[type]} border rounded-lg flex items-center`}>
//       {icons[type]}
//       {message}
//     </div>
//   )
// })
// Alert.displayName = 'Alert'

// // ============================================
// // Loading Spinner Component
// // ============================================
// const Spinner = memo(({ className = 'h-5 w-5' }) => (
//   <svg className={`animate-spin -ml-1 mr-3 ${className} text-white`} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
//     <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
//     <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
//   </svg>
// ))
// Spinner.displayName = 'Spinner'

// // ============================================
// // Login Screen Component (simplified - no OTP)
// // ============================================
// const LoginScreen = memo(({
//   mobileNumber,
//   onMobileChange,
//   onContinue,
//   otp,
//   setOtp,
//   showOtpInput,
//   onVerify,
//    otpTimer,
//   canResend
// }) => (
//   <div className="min-h-screen  flex items-center justify-center py-4 px-4"

//     style={{
//       backgroundImage: "url('https://plus.unsplash.com/premium_photo-1691962725044-d80a7145f7ee?q=80&w=2340&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')",
//       backgroundSize: 'cover',
//       backgroundPosition: 'center',
//       backgroundRepeat: 'no-repeat',
//     }}

//   >
//     <div className="max-w-md w-full">
//       {/* Header */}
//       <div className="text-center mb-8">
//         <div className="w-20 h-20 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
//           <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
//           </svg>
//         </div>
//         <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 mb-2">
//           Student Details Form
//         </h1>
//         <p className="text-white">Enter your mobile number to continue</p>
//       </div>

//       {/* Login Card */}
//       <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
//         <div className="space-y-6">
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">
//               Mobile Number
//             </label>
//             <div className="flex">
//               <span className="inline-flex items-center px-4 bg-gray-100 border border-r-0 border-gray-300 rounded-l-lg text-gray-600">
//                 +91
//               </span>
//               <input
//                 type="tel"
//                 value={mobileNumber}
//                 onChange={onMobileChange}
//                 placeholder="Enter 10-digit mobile number"
//                 className="flex-1 px-4 py-3 border border-gray-300 rounded-r-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200"
//               />
//               {showOtpInput && (
//   <div className="mt-4">
//     <div className="mt-2 text-center">

//   {!canResend ? (
//     <p className="text-gray-500 text-sm">
//       Resend OTP in {otpTimer}s
//     </p>
//   ) : (
//     <button
//       onClick={onContinue}
//       className="text-blue-600 text-sm font-semibold hover:underline"
//     >
//       Resend OTP
//     </button>
//   )}

// </div>
//     <label className="block text-sm font-medium text-gray-700 mb-2">
//       Enter OTP
//     </label>

//     <input
//       type="text"
//       value={otp}
//       maxLength={6}
    
//       onChange={(e) => {
//     const value = e.target.value.replace(/\D/g, "").slice(0, 6)
//     setOtp(value)
//   }}
//       placeholder="Enter OTP"
//       className="w-full px-4 py-3 border border-gray-300 rounded-lg"
//     />
//   </div>
// )}
//             </div>
//           </div>

//             <button
//   onClick={showOtpInput ? onVerify : onContinue}
//             disabled={mobileNumber.length !== 10}
//             className="w-full py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-lg shadow-lg hover:from-blue-700 hover:to-purple-700 transform hover:scale-105 transition duration-300 focus:outline-none focus:ring-4 focus:ring-blue-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
//           >
//             <span className="flex items-center justify-center">
//               <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
//               </svg>
//               Continue to Form
//             </span>
//           </button>
//         </div>
//       </div>

//     </div>

//     {/* Footer */}

//   </div>
// ))
// LoginScreen.displayName = 'LoginScreen'

// // ============================================
// // Student Form Component (moved outside App)
// // ============================================
// const StudentForm = memo(({
//   formData,
//   submitted,
//   error,
//   isSubmitting,
//   selectOptions,
//   checkboxOptions,
//   inputClass,
//   selectClass,
//   futureSelectClass,
//   onFieldChange,
//   onCheckboxChange,
//   onSubmit,
//   onReset,
//    formErrors,
//     setFormErrors,
//    step,
//   setStep,
//   studentId,
//   setStudentId
// // }) => (
// }) => {
// const handleNext = () => {

//   let errors = {}

//   // STEP 1 validation
//   if (step === 1) {
//     if (!formData.fullName.trim()) errors.fullName = "Full Name is required"

//     if (!formData.fatherName.trim()) errors.fatherName = "Father name is required"

//     if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
//   errors.email = "Invalid email format"
// }

//     if (!/^[6-9]\d{9}$/.test(formData.mobileNumber)) {
//       errors.mobileNumber = "Mobile number must start with 6,7,8,9 and be 10 digits"
//     }

//     if (!formData.gender) errors.gender = "Gender is required"
//   }

//   // STEP 2 validation
//   if (step === 2) {
//     if (!formData.collegeCode.trim()) errors.collegeCode = "College code is required"
//     if (!formData.department) errors.department = "Department is required"
//     if (!formData.academicYear) errors.academicYear = "Academic year required"
//     if (!formData.yearOfStudy) errors.yearOfStudy = "Year of study required"
//     if (!formData.cgpa) errors.cgpa = "CGPA required"
//   }

//   // STEP 4 validation
//   if (step === 4) {
//     if (!formData.planAfterGraduation) errors.planAfterGraduation = "Plan required"
//     if (!formData.interestedInAbroad) errors.interestedInAbroad = "Select option"
//     if (!formData.careerGoalType) errors.careerGoalType = "Career goal required"
//   }

//   // STEP 5 validation
//   if (step === 5) {
//     if (!formData.internshipCompleted) errors.internshipCompleted = "Select option"
//     if (!formData.interestedInInternship) errors.interestedInInternship = "Select option"
//     if (!formData.hasCertifications) errors.hasCertifications = "Select option"
//   }

//   if (Object.keys(errors).length > 0) {
//     setFormErrors(errors)
//     return
//   }

//   setFormErrors({})
//   setStep(step + 1)
// }
// return (
  
//   <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 py-8 px-4">
//     <div className="max-w-4xl mx-auto">
//       {/* Header */}
//       <div className="text-center mb-8">
//         <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 mb-2">
//           Student Details Form
//         </h1>
//         <p className="text-gray-600">Please fill in all the required information accurately</p>
//       </div>
// {/* 
//       {submitted && <Alert type="success" message="Form submitted successfully!" />} */}
//       {submitted && (
//   <div className="fixed inset-0 flex items-center justify-center z-50">

//     {/* background blur */}
//     <div className="absolute inset-0 bg-black/40 backdrop-blur-sm"></div>

//     {/* popup card */}
//     <div className="relative bg-white rounded-2xl shadow-2xl p-10 text-center max-w-sm w-full mx-4 animate-popup">

//       {/* success icon */}
//       <div className="flex justify-center mb-6">
//         <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">

//           <svg
//             className="w-10 h-10 text-green-600"
//             viewBox="0 0 52 52"
//             fill="none"
//           >
//             <circle
//               cx="26"
//               cy="26"
//               r="25"
//               stroke="currentColor"
//               strokeWidth="2"
//             />
//             <path
//               fill="none"
//               stroke="currentColor"
//               strokeWidth="4"
//               d="M14 27l7 7 16-16"
//             />
//           </svg>

//         </div>
//       </div>

//       <h2 className="text-2xl font-bold text-gray-800 mb-2">
//         Form Submitted!
//       </h2>

//       <p className="text-gray-500">
//         Your details have been successfully submitted.
//       </p>

//     </div>
//   </div>
// )}
//       {error && <Alert type="error" message={error} />}
// {submitted && (
//   <div className="fixed inset-0 flex items-center justify-center z-50">
 
//     {/* background blur */}
//     <div className="absolute inset-0 bg-black/40 backdrop-blur-sm"></div>
 
//     {/* popup card */}
//     <div className="relative bg-white rounded-2xl shadow-2xl p-10 text-center max-w-sm w-full mx-4 animate-popup">
 
//       {/* success icon */}
//       <div className="flex justify-center mb-6">
//         <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
 
//           <svg
//             className="w-10 h-10 text-green-600 checkmark"
//             viewBox="0 0 52 52"
//             fill="none"
//           >
//             <circle
//               cx="26"
//               cy="26"
//               r="25"
//               stroke="currentColor"
//               strokeWidth="2"
//               className="circle"
//             />
//             <path
//               fill="none"
//               stroke="currentColor"
//               strokeWidth="4"
//               d="M14 27l7 7 16-16"
//               className="check"
//             />
//           </svg>
 
//         </div>
//       </div>
 
//       <h2 className="text-2xl font-bold text-gray-800 mb-2">
//        THANK YOU !
//       </h2>
 
//       <p className="text-gray-500">
//         Your details have been successfully submitted.
//       </p>
 
//     </div>
//   </div>
// )}
//       <form onSubmit={onSubmit} className="space-y-8">
//         {/* Section 1: Personal Information */}
       
//         {step === 1 && (
// <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
//           <SectionHeader number={1} title="Personal Information" colorClass="blue" />

//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Full Name <span className="text-red-500">*</span>
//               </label>
//               <TextInput
//                 name="fullName"
//                 value={formData.fullName}
//                 onChange={onFieldChange}
//                 required
//                 className={inputClass}
//                 placeholder="Enter your full name"
//                  error={formErrors.fullName} 
//               />
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Father's Name <span className="text-red-500">*</span>
//               </label>
//               <TextInput
//                 name="fatherName"
//                 value={formData.fatherName}
//                 onChange={onFieldChange}
//                 required
//                 className={inputClass}
//                 placeholder="Enter father's name"
//                 error={formErrors.fatherName} 
//               />
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Email ID 
               
//               </label>
//               <TextInput
//                 type="email"
//                 name="email"
//                 value={formData.email}
//                 onChange={onFieldChange}
//                 // required
//                 className={inputClass}
//                 placeholder="example@email.com"
//                 error={formErrors.email} 
//               />
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Mobile Number <span className="text-red-500">*</span>
//               </label>
//               <TextInput
//                 type="tel"
//                 name="mobileNumber"
//                 value={formData.mobileNumber}
//                 onChange={onFieldChange}
//                 required
//                 className={inputClass}
//                 placeholder="Enter 10-digit mobile number"
//                  error={formErrors.mobileNumber} 
//               />
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-3">
//                 Gender <span className="text-red-500">*</span>
//               </label>
//               <div className="flex space-x-8">
//                 {['Male', 'Female'].map((option) => (
//                   <label key={option} className="flex items-center cursor-pointer">
//                     <input
//                       type="radio"
//                       name="gender"
//                       value={option}
//                       checked={formData.gender === option}
//                       onChange={onFieldChange}
//                       required
//                       className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
//                     />
//                     <span className="ml-2 text-sm text-gray-700">{option}</span>
//                   </label>
//                 ))}
//               </div>
//               {formErrors.gender && (
//   <p className="text-red-500 text-sm mt-1">{formErrors.gender}</p>
// )}
//             </div>
//           </div>
//         </div>
        
// )}

//         {/* Section 2: Academic Information */}
      
//         {step === 2 && (
// <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
//           <SectionHeader number={2} title="Academic Information" colorClass="green" />

//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 College Code <span className="text-red-500">*</span>
//               </label>
//               <TextInput
//                 name="collegeCode"
//                 value={formData.collegeCode}
//                 onChange={onFieldChange}
//                 required
//                 className={selectClass}
//                 placeholder="Enter college code"
//                 error={formErrors.collegeCode}
//               />
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Department / Course <span className="text-red-500">*</span>
//               </label>
//               <SelectInput
//                 name="department"
//                 value={formData.department}
//                 onChange={onFieldChange}
//                 options={selectOptions.department}
//                 required
//                 className={selectClass}
//                 error={formErrors.department}
//               />
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Academic Year <span className="text-red-500">*</span>
//               </label>
//               <SelectInput
//                 name="academicYear"
//                 value={formData.academicYear}
//                 onChange={onFieldChange}
//                 options={selectOptions.academicYear}
//                 required
//                 className={selectClass}
//                  error={formErrors.academicYear}
//               />
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Year of Study <span className="text-red-500">*</span>
//               </label>
//               <SelectInput
//                 name="yearOfStudy"
//                 value={formData.yearOfStudy}
//                 onChange={onFieldChange}
//                 options={selectOptions.yearOfStudy}
//                 required
//                 className={selectClass}
//                 error={formErrors.yearOfStudy}
//               />
//             </div>

//             <div className="md:col-span-2">
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Current CGPA / Percentage <span className="text-red-500">*</span>
//               </label>
//               <SelectInput
//                 name="cgpa"
//                 value={formData.cgpa}
//                 onChange={onFieldChange}
//                 options={selectOptions.cgpa}
//                 required
//                 className={selectClass}
//                 error={formErrors.cgpa}
//               />
//             </div>
//           </div>
//         </div>
//       )}

//         {/* Section 3: Course Interest & Skills */}
      
//         {step === 3 && (
// <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
//           <SectionHeader number={3} title="Course Interest & Skills" colorClass="purple" />

//           <CheckboxGroup
//             label="Reason for Choosing This Course"
//             fieldName="reasonForCourse"
//             options={checkboxOptions.reasonForCourse}
//             selectedValues={formData.reasonForCourse}
//             onChange={onCheckboxChange}
//           />

//           <CheckboxGroup
//             label="Area of Interest"
//             fieldName="areaOfInterest"
//             options={checkboxOptions.areaOfInterest}
//             selectedValues={formData.areaOfInterest}
//             onChange={onCheckboxChange}
//           />

//           <CheckboxGroup
//             label="Skills Want to Develop"
//             fieldName="skillsToDevelop"
//             options={checkboxOptions.skillsToDevelop}
//             selectedValues={formData.skillsToDevelop}
//             onChange={onCheckboxChange}
//           />
//         </div>
        
// )}

//         {/* Section 4: Future Plans */}
//         {/* <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100"> */}
//         {step === 4 && (
// <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
//           <SectionHeader number={4} title="Future Plans" colorClass="orange" />

//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Plan After Graduation <span className="text-red-500">*</span>
//               </label>
//               <SelectInput
//                 name="planAfterGraduation"
//                 value={formData.planAfterGraduation}
//                 onChange={onFieldChange}
//                 options={selectOptions.planAfterGraduation}
//                 required
//                 className={futureSelectClass}
//                 error={formErrors.planAfterGraduation}
//               />
//             </div>

//             <RadioGroup
//               label="Interested in Going Abroad?"
//               name="interestedInAbroad"
//               options={['Yes', 'No', 'Maybe']}
//               selectedValue={formData.interestedInAbroad}
//               onChange={onFieldChange}
//               required
//               colorClass="orange"
//               error={formErrors.interestedInAbroad}
//             />

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Preferred Country (If Abroad)
//               </label>
//               <SelectInput
//                 name="preferredCountry"
//                 value={formData.preferredCountry}
//                 onChange={onFieldChange}
//                 options={selectOptions.preferredCountry}
//                 className={futureSelectClass}
//                 disabled={formData.interestedInAbroad === 'No'}
//               />
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Career Goal Type <span className="text-red-500">*</span>
//               </label>
//               <SelectInput
//                 name="careerGoalType"
//                 value={formData.careerGoalType}
//                 onChange={onFieldChange}
//                 options={selectOptions.careerGoalType}
//                 required
//                 className={futureSelectClass}
//                   error={formErrors.careerGoalType}

//               />
//             </div>
//           </div>
//         </div>
//         )}

//         {/* Section 5: Additional Information */}
//         {/* <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100"> */}
//         {step === 5 && (
// <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
//           <SectionHeader number={5} title="Additional Information" colorClass="teal" />

//           <div className="space-y-6">
//             <RadioGroup
//               label="Internship Completed?"
//               name="internshipCompleted"
//               options={['Yes', 'No']}
//               selectedValue={formData.internshipCompleted}
//               onChange={onFieldChange}
//               required
//               colorClass="teal"
//             />

//             <RadioGroup
//               label="Interested in Internship Opportunities?"
//               name="interestedInInternship"
//               options={['Yes', 'No']}
//               selectedValue={formData.interestedInInternship}
//               onChange={onFieldChange}
//               required
//               colorClass="teal"
//             />

//             <RadioGroup
//               label="Have Certifications?"
//               name="hasCertifications"
//               options={['Yes', 'No']}
//               selectedValue={formData.hasCertifications}
//               onChange={onFieldChange}
//               required
//               colorClass="teal"
//             />
//           </div>
//         </div>
//         )}

//         {/* Submit and Reset Buttons */}
      
//         <div className="flex justify-between pt-8">

// {step > 1 && (
// <button
// type="button"
// onClick={() => setStep(step - 1)}
// // className="px-6 py-3 bg-gray-300 rounded-lg"
// className="px-6 py-3 bg-gray-300 rounded-lg flex items-center gap-2"
// >
// <ChevronLeft size={18}/>
// Previous
// </button>
// )}

// {step < 5 && (
// <button
// type="button"
// onClick={handleNext}
// // className="px-6 py-3 bg-blue-600 text-white rounded-lg"
// className="px-6 py-3 bg-blue-600 text-white rounded-lg flex items-center gap-2"
// >
// Next
// <ChevronRight size={18}/>
// </button>
// )}

// {step === 5 && (
// <button
// type="submit"
// className="px-6 py-3 bg-green-600 text-white rounded-lg"
// >
// Submit
// </button>
// )}

// </div>
//       </form>

//       {/* Footer */}
//       <div className="text-center text-gray-500 text-sm mt-4">
//         <p>© 2026 Student Details Form. All rights reserved.</p>
//       </div>
//     </div>
//   </div>
// )
// })
// StudentForm.displayName = 'StudentForm'

// const OtpScreen = ({ otp, setOtp, onVerify }) => {

//   return (
//     <div className="min-h-screen flex items-center justify-center">

//       <div className="bg-white p-8 rounded-xl shadow-lg w-96">

//         <h2 className="text-xl font-bold mb-4 text-center">
//           Enter OTP
//         </h2>

//         <input
//           type="text"
//           value={otp}
//           // onChange={(e)=>setOtp(e.target.value)}
//           maxLength={6}
//   onChange={(e) => {
//     const value = e.target.value.replace(/\D/g, "").slice(0,6)
//     setOtp(value)
//   }}
//           placeholder="Enter OTP"
//           className="w-full border p-3 rounded mb-4"
//         />

//         <button
//           onClick={onVerify}
//           className="w-full bg-blue-600 text-white p-3 rounded"
//         >
//           Verify OTP
//         </button>

//       </div>

//     </div>
//   )
// }

// // ============================================
// // Main App Component
// // ============================================
// function App({ directOpen = false }) {
//   // ============================================
//   // Mobile Number State
//   // ============================================
//   const [mobileNumber, setMobileNumber] = useState('')
//   const [showForm, setShowForm] = useState(false)
  
//     // OTP states (ADD HERE)
//   const [otp, setOtp] = useState("")
//   const [showOtpInput, setShowOtpInput] = useState(false)
//     // ✅ ADD HERE
//   const [otpTimer, setOtpTimer] = useState(60)
//   const [canResend, setCanResend] = useState(false)
//   // 👇 ADD THIS BLOCK HERE
//   useEffect(() => {

//     // if (!showOtpInput) return
//       if (!showOtpInput || otpTimer === 0) return

//     const interval = setInterval(() => {

//       setOtpTimer((prev) => {

//         if (prev <= 1) {
//           clearInterval(interval)
//           setCanResend(true)
//           return 0
//         }

//         return prev - 1
//       })

//     }, 1000)

//     return () => clearInterval(interval)
// }, [showOtpInput, otpTimer])
//   // ============================================
//   // Form State with Reducer
//   // ============================================
//   const [formData, dispatchForm] = useReducer(formReducer, createInitialFormData())
//   const [submitted, setSubmitted] = useState(false)
//   const [isSubmitting, setIsSubmitting] = useState(false)
//   const [error, setError] = useState(null)
//   const [formErrors, setFormErrors] = useState({})
//   //
//   const [step, setStep] = useState(1)
//   const [studentId, setStudentId] = useState(null)

//   // ============================================
//   // Memoized Initial Form Data for Reset
//   // ============================================
//   const resetFormData = useMemo(() => createInitialFormData(mobileNumber), [mobileNumber])

//   // ============================================
//   // Stable Event Handlers with useCallback
//   // ============================================
//   const handleFieldChange = useCallback((e) => {
//   let { name, value } = e.target

//   if (name === "fullName" || name === "fatherName") {
//     value = value.replace(/[^a-zA-Z\s]/g, '')
//   }

//   if (name === "mobileNumber") {
//     value = value.replace(/\D/g, '').slice(0, 10)
//   }

//   dispatchForm({
//     type: 'SET_FIELD',
//     field: name,
//     value
//   })
// }, [])

//   const handleCheckboxChange = useCallback((e, fieldName) => {
//     const { value, checked } = e.target
//     dispatchForm({ type: 'SET_ARRAY_FIELD', field: fieldName, value, checked })
//   }, [])

//   const handleMobileChange = useCallback((e) => {
//   let value = e.target.value.replace(/\D/g, '')
//   value = value.slice(0, 10)

//   if (value.length === 1 && !/[6-9]/.test(value)) {
//     return
//   }

//   setMobileNumber(value)
// }, [])

  
// const handleContinue = useCallback(async () => {

//   if (!/^[6-9]\d{9}$/.test(mobileNumber)) {
//     alert("Please enter a valid mobile number")
//     return
//   }

//   try {

//     const res = await fetch("http://127.0.0.1:8000/api/students/send-otp/", {
//   method: "POST",
//   headers: {
//     "Content-Type": "application/json"
//   },
//   body: JSON.stringify({
//     phone: mobileNumber
//   })
// })

//     const data = await res.json()

//     if (!res.ok) {
//       throw new Error(data.message || "Failed to send OTP")
//     }

//     alert("OTP sent successfully")

//     dispatchForm({
//       type: "SET_FIELD",
//       field: "mobileNumber",
//       value: mobileNumber
//     })

//     // next step will be OTP screen
  
//     setShowOtpInput(true)
//     setOtpTimer(60)
// setCanResend(false)

//   } catch (err) {
//     console.error(err)
//     alert("Failed to send OTP")
//   }

// }, [mobileNumber])
// // STEP 3 (ADD HERE)
// const handleVerifyOtp = async () => {

//   if (otp.length !== 6) {
//     alert("Enter valid OTP")
//     return
//   }

//   try {

//     const res = await fetch(
//       "http://127.0.0.1:8000/api/students/verify-otp/",
//       {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json"
//         },
//         body: JSON.stringify({
//           phone: mobileNumber,
//           otp: otp
//         })
//       }
//     )

//     const data = await res.json()

//     if (!res.ok) {
//       alert(data.message || "Invalid OTP")
//       return
//     }

//     alert("OTP verified successfully")

//     setShowOtpInput(false)
//     setShowForm(true)

//   } catch (error) {

//     console.error(error)
//     alert("OTP verification failed")

//   }

// }

//   const handleReset = useCallback(() => {
//     dispatchForm({ type: 'RESET', payload: resetFormData })
//   }, [resetFormData])

//   const handleSubmit = useCallback(async (e) => {
//     e.preventDefault()
//     const errors = validateForm(formData)
// setFormErrors(errors) // store errors in state

// // Stop submission if there are any errors
// if (Object.keys(errors).length > 0) {
//   setIsSubmitting(false) // stop the spinner
//   return
// }
//     setIsSubmitting(true)
//     setError(null)

//     try {
//       const transformedData = {
//         ...formData,
//         interestedInAbroad: formData.interestedInAbroad === 'Yes',
//         internshipCompleted: formData.internshipCompleted === 'Yes',
//         interestedInInternship: formData.interestedInInternship === 'Yes',
//         hasCertifications: formData.hasCertifications === 'Yes',
//         cgpa: parseFloat(formData.cgpa) || 0,
//       }
// const personalRes = await fetch(`${API_BASE_URL}/personal/`, {
//   method: 'POST',
//   headers: { 'Content-Type': 'application/json' },
//   body: JSON.stringify({
//     full_name: formData.fullName,
//     father_name: formData.fatherName,
//     email: formData.email,
//     mobile_number: formData.mobileNumber,
//     gender: formData.gender
//   }),
// })


// if (!personalRes.ok) {
//   const errorData = await personalRes.json()

//   if (errorData.email) {
//     setFormErrors(prev => ({
//       ...prev,
//       email: errorData.email[0]
//     }))
//     setIsSubmitting(false)
//     return
//   }

//   throw new Error('Failed to submit personal info')
// }

// const personalData = await personalRes.json()
// const studentId = personalData.studentId


// // 2️⃣ Academic

// const academicRes = await fetch(`${API_BASE_URL}/academic/`, {
//   method: 'POST',
//   headers: { 'Content-Type': 'application/json' },
//   body: JSON.stringify({
//     student: studentId,
//     college_code: formData.collegeCode,
//     department: formData.department,
//     academic_year: formData.academicYear,
//     year_of_study: formData.yearOfStudy,
//     cgpa: parseFloat(formData.cgpa) || 0
//   }),
// })

// if (!academicRes.ok) {
//   const errorData = await academicRes.json()
//   throw new Error(errorData.message || 'Failed to submit academic info')
// }

// // 3️⃣ Course Interest


// const courseRes = await fetch(`${API_BASE_URL}/course-interest/`, {
//   method: 'POST',
//   headers: { 'Content-Type': 'application/json' },
//   body: JSON.stringify({
//     student: studentId,
//     reason_for_course: formData.reasonForCourse,
//     area_of_interest: formData.areaOfInterest,
//     skills_to_develop: formData.skillsToDevelop
//   }),
// })

// if (!courseRes.ok) {
//   const errorData = await courseRes.json()
//   throw new Error(errorData.message || 'Failed to submit course interest info')
// }
// // 4️⃣ Future Plans
// // await fetch(`${API_BASE_URL}/future-plans/`, {

// const futureRes = await fetch(`${API_BASE_URL}/future-plans/`, {
//   method: 'POST',
//   headers: { 'Content-Type': 'application/json' },
//   body: JSON.stringify({
//     student: studentId,
//     plan_after_graduation: formData.planAfterGraduation,
//     interested_in_abroad: formData.interestedInAbroad === 'Yes',
//     preferred_country: formData.preferredCountry,
//     career_goal_type: formData.careerGoalType
//   }),
// })

// if (!futureRes.ok) {
//   const errorData = await futureRes.json()
//   throw new Error(errorData.message || 'Failed to submit future plans info')
// }


// // 5️⃣ Additional Info
// const additionalRes = await fetch(`${API_BASE_URL}/additional/`, {
//   method: 'POST',
//   headers: { 'Content-Type': 'application/json' },
//   body: JSON.stringify({
//     student: studentId,
//     internship_completed: formData.internshipCompleted === 'Yes',
//     interested_in_internship: formData.interestedInInternship === 'Yes',
//     has_certifications: formData.hasCertifications === 'Yes'
//   }),
// })

// if (!additionalRes.ok) {
//   const errorData = await additionalRes.json()
//   throw new Error(errorData.message || 'Failed to submit additional info')
// }
      
//       setSubmitted(true)
//       handleReset()
//       setTimeout(() => setSubmitted(false), 5000)
//     } catch (err) {
//       console.error('Submission error:', err)
//       setError(err.message || 'Failed to submit form. Please try again.')
//     } finally {
//       setIsSubmitting(false)
//     }
//   }, [formData, handleReset])

//   // ============================================
//   // Memoized Options Data
//   // ============================================
//   const selectOptions = useMemo(() => ({
//     department: [
//       { value: '', label:  'Select Course' },
//       { value: 'B.Tech', label: 'B.Tech' },
//       { value: 'B.Sc', label: 'B.Sc' },
//       { value: 'B.Com', label: 'B.Com' },
//       { value: 'BBA', label: 'BBA' },
//       { value: 'BA', label: 'BA' },
//       { value: 'M.Tech', label: 'M.Tech' },
//       { value: 'M.Sc', label: 'M.Sc' },
//       { value: 'MBA', label: 'MBA' },
//       { value: 'MCA', label: 'MCA' },
//       { value: 'Other', label: 'Other' }
//     ],
//     academicYear: [
//       { value: '', label: 'Select Academic Year' },
//       { value: '2023-2024', label: '2023–2024' },
//       { value: '2024-2025', label: '2024–2025' },
//       { value: '2025-2026', label: '2025–2026' },
//       { value: '2026-2027', label: '2026–2027' },
//       { value: 'Other', label: 'Other' }
//     ],
//     yearOfStudy: [
//       { value: '', label: 'Select Year of Study' },
//       { value: '1st Year', label: '1st Year' },
//       { value: '2nd Year', label: '2nd Year' },
//       { value: '3rd Year', label: '3rd Year' },
//       { value: '4th Year', label: '4th Year' },
//       { value: '5th Year', label: '5th Year' }
//     ],
//     cgpa: [
//       { value: '', label: 'Select CGPA / Percentage Range' },
//       { value: 'Below 60%', label: 'Below 60%' },
//       { value: '60-70%', label: '60–70%' },
//       { value: '70-80%', label: '70–80%' },
//       { value: '80-90%', label: '80–90%' },
//       { value: 'Above 90%', label: 'Above 90%' }
//     ],
//     planAfterGraduation: [
//       { value: '', label: 'Select Plan After Graduation' },
//       { value: 'Higher Studies in India', label: 'Higher Studies in India' },
//       { value: 'Higher Studies Abroad', label: 'Higher Studies Abroad' },
//       { value: 'Job in India', label: 'Job in India' },
//       { value: 'Job Abroad', label: 'Job Abroad' },
//       { value: 'Start a Business', label: 'Start a Business' },
//       { value: 'Competitive Exams', label: 'Competitive Exams' },
//       { value: 'Not Decided', label: 'Not Decided' }
//     ],
//     preferredCountry: [
//       { value: '', label: 'Select Preferred Country' },
//       { value: 'USA', label: 'USA' },
//       { value: 'UK', label: 'UK' },
//       { value: 'Canada', label: 'Canada' },
//       { value: 'Australia', label: 'Australia' },
//       { value: 'Germany', label: 'Germany' },
//       { value: 'Other', label: 'Other' }
//     ],
//     careerGoalType: [
//       { value: '', label: 'Select Career Goal Type' },
//       { value: 'Technical Career', label: 'Technical Career' },
//       { value: 'Management Career', label: 'Management Career' },
//       { value: 'Research Career', label: 'Research Career' },
//       { value: 'Government Sector', label: 'Government Sector' },
//       { value: 'Business / Startup', label: 'Business / Startup' },
//       { value: 'Undecided', label: 'Undecided' }
//     ]
//   }), [])

//   const checkboxOptions = useMemo(() => ({
//     reasonForCourse: ['Personal Interest', 'Family Suggestion', 'Job Opportunities', 'Business Purpose', 'Higher Studies Plan', 'Other'],
//     areaOfInterest: ['Core Subjects', 'Research', 'Software / Technical', 'Management', 'Entrepreneurship', 'Government Jobs', 'Private Sector Jobs'],
//     skillsToDevelop: ['Communication Skills', 'Technical Skills', 'Programming', 'Leadership', 'Problem Solving', 'Public Speaking', 'Analytical Skills']
//   }), [])

//   // ============================================
//   // Input Class Names
//   // ============================================
//   const inputBaseClass = "w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:border-transparent transition duration-200"
//   const inputClass = `${inputBaseClass} hover:border-blue-400 focus:ring-blue-500`
//   const selectClass = `${inputBaseClass} hover:border-green-400 focus:ring-green-500 bg-white`
//   const futureSelectClass = `${inputBaseClass} hover:border-orange-400 focus:ring-orange-500 bg-white`

//   // ============================================
//   // Render based on mobile number state
//   // ============================================
  
//   const shouldShowForm = directOpen || showForm
  

//   return shouldShowForm ? (
//     <StudentForm
//       formData={formData}
//       submitted={submitted}
//       error={error}
//       isSubmitting={isSubmitting}
//       selectOptions={selectOptions}
//       checkboxOptions={checkboxOptions}
//       inputClass={inputClass}
//       selectClass={selectClass}
//       futureSelectClass={futureSelectClass}
//       onFieldChange={handleFieldChange}
//       onCheckboxChange={handleCheckboxChange}
//       onSubmit={handleSubmit}
//       onReset={handleReset}
//        formErrors={formErrors}
//         setFormErrors={setFormErrors}

//         step={step}
//     setStep={setStep}
//     studentId={studentId}
//     setStudentId={setStudentId}
//     />
//   ) : (
//     <LoginScreen
//       mobileNumber={mobileNumber}
//       onMobileChange={handleMobileChange}
//       onContinue={handleContinue}
//       otp={otp}
//   setOtp={setOtp}
//   showOtpInput={showOtpInput}
//   onVerify={handleVerifyOtp}
//   otpTimer={otpTimer}
//   canResend={canResend}
//     />
//   ) 
// }

// export default App







// import { memo, useCallback, useMemo, useReducer, useState, useEffect } from 'react'


// import { ArrowDown, ChevronLeft, ChevronRight, Check } from "lucide-react"

// // ============================================
// // 1️⃣ Validation Function
// // ============================================
// const validateForm = (data) => {
//   const errors = {}

//   // Personal Info
//   if (!data.fullName.trim()) errors.fullName = "Full Name is required"
//   if (!data.fatherName.trim()) errors.fatherName = "Father's Name is required"
  
//   if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
//   errors.email = "Invalid email format"
// }
//   if (!data.mobileNumber.trim()) {
//     errors.mobileNumber = "Mobile number is required"
  
//   }else if (!/^[6-9]\d{9}$/.test(data.mobileNumber)) {
//   errors.mobileNumber = "Mobile number must start with 6,7,8,9 and be 10 digits"
// }
//   if (!data.gender) errors.gender = "Gender is required"

//   // Academic Info
//   if (!data.collegeCode.trim()) errors.collegeCode = "College code is required"
//   if (!data.department) errors.department = "Department is required"
//   if (!data.academicYear) errors.academicYear = "Academic year is required"
//   if (!data.yearOfStudy) errors.yearOfStudy = "Year of study is required"
//   if (!data.cgpa) errors.cgpa = "CGPA/Percentage is required"

//   // Future Plans
//   if (!data.planAfterGraduation) errors.planAfterGraduation = "Plan after graduation is required"
//   if (!data.interestedInAbroad) errors.interestedInAbroad = "Select if interested in going abroad"
//   if (data.interestedInAbroad === "Yes" && !data.preferredCountry) {
//     errors.preferredCountry = "Preferred country is required"
//   }
//   if (!data.careerGoalType) errors.careerGoalType = "Career goal type is required"

//   // Additional Info
//   if (!data.internshipCompleted) errors.internshipCompleted = "Select if internship completed"
//   if (!data.interestedInInternship) errors.interestedInInternship = "Select if interested in internship"
//   if (!data.hasCertifications) errors.hasCertifications = "Select if has certifications"

//   return errors
// }


// // API Configuration
// // ============================================
// // const API_BASE_URL = import.meta.env.VITE_API_URL ||
// //   (import.meta.env.PROD ? 'https://justklick.co.in/api' : 'http://localhost:8000/api')
// const API_BASE_URL = "http://127.0.0.1:8000/api/students"
// // ============================================
// // Form Reducer - Centralized State Management
// // ============================================
// const formReducer = (state, action) => {
//   switch (action.type) {
//     case 'SET_FIELD':
//       return { ...state, [action.field]: action.value }
//     case 'SET_ARRAY_FIELD': {
//       const { field, value, checked } = action
//       return {
//         ...state,
//         [field]: checked
//           ? [...state[field], value]
//           : state[field].filter(item => item !== value)
//       }
//     }
//     case 'RESET':
//       return { ...action.payload }
//     default:
//       return state
//   }
// }

// // ============================================
// // Initial Form Data
// // ============================================
// const createInitialFormData = (mobileNumber = '') => ({
//   // Personal Information
//   fullName: '',
//   fatherName: '',
//   email: '',
//   mobileNumber,
//   gender: '',

//   // Academic Information
//   collegeCode: '',
//   department: '',
//   academicYear: '',
//   yearOfStudy: '',
//   cgpa: '',

//   // Course Interest & Skills
//   reasonForCourse: [],
//   areaOfInterest: [],
//   skillsToDevelop: [],

//   // Future Plans
//   planAfterGraduation: '',
//   interestedInAbroad: '',
//   preferredCountry: '',
//   careerGoalType: '',

//   // Additional Information
//   internshipCompleted: '',
//   interestedInInternship: '',
//   hasCertifications: ''
// })

// // ============================================
// // Memoized Input Component - True Controlled
// // ============================================
// const TextInput = memo(({
//   name,
//   value,
//   onChange,
//   type = 'text',
//   placeholder,
//   required,
//   className,
//   readOnly,
//   error
// }) => (
//   <div>
//     <input
//       type={type}
//       name={name}
//       value={value}
//       onChange={onChange}
//       placeholder={placeholder}
//       required={required}
//       className={className}
//       readOnly={readOnly}
//     />
//     {error && <p className="text-red-500 text-sm mt-1">{error}</p>}  {/* show error */}
//   </div>
// ))
// TextInput.displayName = 'TextInput'

// const SelectInput = memo(({
//   name,
//   value,
//   onChange,
//   options,
//   required,
//   className,
//   disabled,
//   error
// }) => (
//   <div className="relative">

//     <select
//       name={name}
//       value={value}
//       onChange={onChange}
//       required={required}
//       disabled={disabled}
//       className={`${className} appearance-none pr-10`}
//     >
//       {options.map((option) => (
//         <option key={option.value} value={option.value}>
//           {option.label}
//         </option>
//       ))}
//     </select>

//     {/* Arrow icon */}
//     <ArrowDown
//       size={18}
//       className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none"
//     />

//     {error && (
//       <p className="text-red-500 text-sm mt-1">{error}</p>
//     )}

//   </div>
// ))
// // ============================================
// // Memoized Checkbox Group Component
// // ============================================
// const CheckboxGroup = memo(({
//   label,
//   fieldName,
//   options,
//   selectedValues,
//   onChange
// }) => (
//   <div className="mb-8">
//     <label className="block text-sm font-medium text-gray-700 mb-4">
//       {label} <span className="text-gray-500">(Multiple Selection Allowed)</span>
//     </label>
//     <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
//       {options.map((option) => (
//         <label
//           key={option}
//           className="flex items-center p-3 border border-gray-200 rounded-lg hover:bg-purple-50 cursor-pointer transition duration-200"
//         >
//           <input
//             type="checkbox"
//             value={option}
//             checked={selectedValues.includes(option)}
//             onChange={(e) => onChange(e, fieldName)}
//             className="w-4 h-4 text-purple-600 border-gray-300 rounded focus:ring-purple-500"
//           />
//           <span className="ml-3 text-sm text-gray-700">{option}</span>
//         </label>
//       ))}
//     </div>
//   </div>
// ))
// CheckboxGroup.displayName = 'CheckboxGroup'

// // ============================================
// // Memoized Radio Group Component
// // ============================================

// const RadioGroup = memo(({
//   label,
//   name,
//   options,
//   selectedValue,
//   onChange,
//   required,
//   colorClass = 'orange',
//   error
// }) => {

//   const colorClasses = {
//     orange: 'text-orange-600 focus:ring-orange-500',
//     teal: 'text-teal-600 focus:ring-teal-500'
//   }

//   return (
//     <div>

//       <label className="block text-sm font-medium text-gray-700 mb-3">
//         {label} {required && <span className="text-red-500">*</span>}
//       </label>

//       <div className="flex space-x-8">
//         {options.map((option) => (
//           <label key={option} className="flex items-center cursor-pointer">

//             <input
//               type="radio"
//               name={name}
//               value={option}
//               checked={selectedValue === option}
//               onChange={onChange}
//               required={required}
//               className={`w-4 h-4 border-gray-300 ${colorClasses[colorClass]}`}
//             />

//             <span className="ml-2 text-sm text-gray-700">{option}</span>

//           </label>
//         ))}
//       </div>

//       {error && (
//         <p className="text-red-500 text-sm mt-1">{error}</p>
//       )}

//     </div>
//   )

// })
// RadioGroup.displayName = 'RadioGroup'

// // ============================================
// // Section Header Component
// // ============================================
// const SectionHeader = memo(({ number, title, colorClass }) => {
//   const bgColors = {
//     blue: 'bg-blue-500',
//     green: 'bg-green-500',
//     purple: 'bg-purple-500',
//     orange: 'bg-orange-500',
//     teal: 'bg-teal-500'
//   }

//   return (
//     <div className="flex items-center mb-6">
//       <div className={`w-10 h-10 ${bgColors[colorClass]} rounded-full flex items-center justify-center text-white font-bold mr-3`}>
//         {number}
//       </div>
//       <h2 className="text-2xl font-semibold text-gray-800">{title}</h2>
//     </div>
//   )
// })
// SectionHeader.displayName = 'SectionHeader'

// // ============================================
// // Alert Component
// // ============================================
// const Alert = memo(({ type, message }) => {
//   const styles = {
//     success: 'bg-green-100 border-green-400 text-green-700',
//     error: 'bg-red-100 border-red-400 text-red-700'
//   }

//   const icons = {
//     success: (
//       <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
//         <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
//       </svg>
//     ),
//     error: (
//       <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
//         <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
//       </svg>
//     )
//   }

//   return (
//     <div className={`mb-6 p-4 ${styles[type]} border rounded-lg flex items-center`}>
//       {icons[type]}
//       {message}
//     </div>
//   )
// })
// Alert.displayName = 'Alert'

// // ============================================
// // Loading Spinner Component
// // ============================================
// const Spinner = memo(({ className = 'h-5 w-5' }) => (
//   <svg className={`animate-spin -ml-1 mr-3 ${className} text-white`} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
//     <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
//     <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
//   </svg>
// ))
// Spinner.displayName = 'Spinner'

// // ============================================
// // Login Screen Component (simplified - no OTP)
// // ============================================
// const LoginScreen = memo(({
//   mobileNumber,
//   onMobileChange,
//   onContinue,
//   otp,
//   setOtp,
//   showOtpInput,
//   onVerify,
//    otpTimer,
//   canResend
// }) => (
//   <div className="min-h-screen  flex items-center justify-center py-4 px-4"

//     style={{
//       backgroundImage: "url('https://plus.unsplash.com/premium_photo-1691962725044-d80a7145f7ee?q=80&w=2340&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')",
//       backgroundSize: 'cover',
//       backgroundPosition: 'center',
//       backgroundRepeat: 'no-repeat',
//     }}

//   >
//     <div className="max-w-md w-full">
//       {/* Header */}
//       <div className="text-center mb-8">
//         <div className="w-20 h-20 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
//           <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
//           </svg>
//         </div>
//         <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 mb-2">
//           Student Details Form
//         </h1>
//         <p className="text-white">Enter your mobile number to continue</p>
//       </div>

//       {/* Login Card */}
//       <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
//         <div className="space-y-6">
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">
//               Mobile Number
//             </label>
//             <div className="flex">
//               <span className="inline-flex items-center px-4 bg-gray-100 border border-r-0 border-gray-300 rounded-l-lg text-gray-600">
//                 +91
//               </span>
//               <input
//                 type="tel"
//                 value={mobileNumber}
//                 onChange={onMobileChange}
//                 placeholder="Enter 10-digit mobile number"
//                 className="flex-1 px-4 py-3 border border-gray-300 rounded-r-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200"
//               />
//               {showOtpInput && (
//   <div className="mt-4">
//     <div className="mt-2 text-center">

//   {!canResend ? (
//     <p className="text-gray-500 text-sm">
//       Resend OTP in {otpTimer}s
//     </p>
//   ) : (
//     <button
//       onClick={onContinue}
//       className="text-blue-600 text-sm font-semibold hover:underline"
//     >
//       Resend OTP
//     </button>
//   )}

// </div>
//     <label className="block text-sm font-medium text-gray-700 mb-2">
//       Enter OTP
//     </label>

//     <input
//       type="text"
//       value={otp}
//       maxLength={6}
    
//       onChange={(e) => {
//     const value = e.target.value.replace(/\D/g, "").slice(0, 6)
//     setOtp(value)
//   }}
//       placeholder="Enter OTP"
//       className="w-full px-4 py-3 border border-gray-300 rounded-lg"
//     />
//   </div>
// )}
//             </div>
//           </div>

//             <button
//   onClick={showOtpInput ? onVerify : onContinue}
//             disabled={mobileNumber.length !== 10}
//             className="w-full py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-lg shadow-lg hover:from-blue-700 hover:to-purple-700 transform hover:scale-105 transition duration-300 focus:outline-none focus:ring-4 focus:ring-blue-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
//           >
//             <span className="flex items-center justify-center">
//               <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
//               </svg>
//               Continue to Form
//             </span>
//           </button>
//         </div>
//       </div>

//     </div>

//     {/* Footer */}

//   </div>
// ))
// LoginScreen.displayName = 'LoginScreen'

// // ============================================
// // Student Form Component (moved outside App)
// // ============================================
// const StudentForm = memo(({
//   formData,
//   submitted,
//   error,
//   isSubmitting,
//   selectOptions,
//   checkboxOptions,
//   inputClass,
//   selectClass,
//   futureSelectClass,
//   onFieldChange,
//   onCheckboxChange,
//   onSubmit,
//   onReset,
//    formErrors,
//     setFormErrors,
//    step,
//   setStep,
//   studentId,
//   setStudentId
// // }) => (
// }) => {
// const handleNext = () => {

//   let errors = {}

//   // STEP 1 validation
//   if (step === 1) {
//     if (!formData.fullName.trim()) errors.fullName = "Full Name is required"

//     if (!formData.fatherName.trim()) errors.fatherName = "Father name is required"

//     if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
//   errors.email = "Invalid email format"
// }

//     if (!/^[6-9]\d{9}$/.test(formData.mobileNumber)) {
//       errors.mobileNumber = "Mobile number must start with 6,7,8,9 and be 10 digits"
//     }

//     if (!formData.gender) errors.gender = "Gender is required"
//   }

//   // STEP 2 validation
//   if (step === 2) {
//     if (!formData.collegeCode.trim()) errors.collegeCode = "College code is required"
//     if (!formData.department) errors.department = "Department is required"
//     if (!formData.academicYear) errors.academicYear = "Academic year required"
//     if (!formData.yearOfStudy) errors.yearOfStudy = "Year of study required"
//     if (!formData.cgpa) errors.cgpa = "CGPA required"
//   }

//   // STEP 4 validation
//   if (step === 4) {
//     if (!formData.planAfterGraduation) errors.planAfterGraduation = "Plan required"
//     if (!formData.interestedInAbroad) errors.interestedInAbroad = "Select option"
//     if (!formData.careerGoalType) errors.careerGoalType = "Career goal required"
//   }

//   // STEP 5 validation
//   if (step === 5) {
//     if (!formData.internshipCompleted) errors.internshipCompleted = "Select option"
//     if (!formData.interestedInInternship) errors.interestedInInternship = "Select option"
//     if (!formData.hasCertifications) errors.hasCertifications = "Select option"
//   }

//   if (Object.keys(errors).length > 0) {
//     setFormErrors(errors)
//     return
//   }

//   setFormErrors({})
//   setStep(step + 1)
// }
// return (
  
//   <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 py-8 px-4">
//     <div className="max-w-4xl mx-auto">
//       {/* Header */}
//       <div className="text-center mb-8">
//         <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 mb-2">
//           Student Details Form
//         </h1>
//         <p className="text-gray-600">Please fill in all the required information accurately</p>
//       </div>
// {/* 
//       {submitted && <Alert type="success" message="Form submitted successfully!" />} */}
//       {submitted && (
//   <div className="fixed inset-0 flex items-center justify-center z-50">

//     {/* background blur */}
//     <div className="absolute inset-0 bg-black/40 backdrop-blur-sm"></div>

//     {/* popup card */}
//     <div className="relative bg-white rounded-2xl shadow-2xl p-10 text-center max-w-sm w-full mx-4 animate-popup">

//       {/* success icon */}
//       <div className="flex justify-center mb-6">
//         <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">

//           <svg
//             className="w-10 h-10 text-green-600"
//             viewBox="0 0 52 52"
//             fill="none"
//           >
//             <circle
//               cx="26"
//               cy="26"
//               r="25"
//               stroke="currentColor"
//               strokeWidth="2"
//             />
//             <path
//               fill="none"
//               stroke="currentColor"
//               strokeWidth="4"
//               d="M14 27l7 7 16-16"
//             />
//           </svg>

//         </div>
//       </div>

//       <h2 className="text-2xl font-bold text-gray-800 mb-2">
//         Form Submitted!
//       </h2>

//       <p className="text-gray-500">
//         Your details have been successfully submitted.
//       </p>

//     </div>
//   </div>
// )}
//       {error && <Alert type="error" message={error} />}
// {submitted && (
//   <div className="fixed inset-0 flex items-center justify-center z-50">
 
//     {/* background blur */}
//     <div className="absolute inset-0 bg-black/40 backdrop-blur-sm"></div>
 
//     {/* popup card */}
//     <div className="relative bg-white rounded-2xl shadow-2xl p-10 text-center max-w-sm w-full mx-4 animate-popup">
 
//       {/* success icon */}
//       <div className="flex justify-center mb-6">
//         <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
 
//           <svg
//             className="w-10 h-10 text-green-600 checkmark"
//             viewBox="0 0 52 52"
//             fill="none"
//           >
//             <circle
//               cx="26"
//               cy="26"
//               r="25"
//               stroke="currentColor"
//               strokeWidth="2"
//               className="circle"
//             />
//             <path
//               fill="none"
//               stroke="currentColor"
//               strokeWidth="4"
//               d="M14 27l7 7 16-16"
//               className="check"
//             />
//           </svg>
 
//         </div>
//       </div>
 
//       <h2 className="text-2xl font-bold text-gray-800 mb-2">
//        THANK YOU !
//       </h2>
 
//       <p className="text-gray-500">
//         Your details have been successfully submitted.
//       </p>
 
//     </div>
//   </div>
// )}
//       <form onSubmit={onSubmit} className="space-y-8">
//         {/* Section 1: Personal Information */}
       
//         {step === 1 && (
// <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
//           <SectionHeader number={1} title="Personal Information" colorClass="blue" />

//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Full Name <span className="text-red-500">*</span>
//               </label>
//               <TextInput
//                 name="fullName"
//                 value={formData.fullName}
//                 onChange={onFieldChange}
//                 required
//                 className={inputClass}
//                 placeholder="Enter your full name"
//                  error={formErrors.fullName} 
//               />
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Father's Name <span className="text-red-500">*</span>
//               </label>
//               <TextInput
//                 name="fatherName"
//                 value={formData.fatherName}
//                 onChange={onFieldChange}
//                 required
//                 className={inputClass}
//                 placeholder="Enter father's name"
//                 error={formErrors.fatherName} 
//               />
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Email ID 
               
//               </label>
//               <TextInput
//                 type="email"
//                 name="email"
//                 value={formData.email}
//                 onChange={onFieldChange}
//                 // required
//                 className={inputClass}
//                 placeholder="example@email.com"
//                 error={formErrors.email} 
//               />
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Mobile Number <span className="text-red-500">*</span>
//               </label>
//               <TextInput
//                 type="tel"
//                 name="mobileNumber"
//                 value={formData.mobileNumber}
//                 onChange={onFieldChange}
//                 required
//                 className={inputClass}
//                 placeholder="Enter 10-digit mobile number"
//                  error={formErrors.mobileNumber} 
//               />
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-3">
//                 Gender <span className="text-red-500">*</span>
//               </label>
//               <div className="flex space-x-8">
//                 {['Male', 'Female'].map((option) => (
//                   <label key={option} className="flex items-center cursor-pointer">
//                     <input
//                       type="radio"
//                       name="gender"
//                       value={option}
//                       checked={formData.gender === option}
//                       onChange={onFieldChange}
//                       required
//                       className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
//                     />
//                     <span className="ml-2 text-sm text-gray-700">{option}</span>
//                   </label>
//                 ))}
//               </div>
//               {formErrors.gender && (
//   <p className="text-red-500 text-sm mt-1">{formErrors.gender}</p>
// )}
//             </div>
//           </div>
//         </div>
        
// )}

//         {/* Section 2: Academic Information */}
      
//         {step === 2 && (
// <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
//           <SectionHeader number={2} title="Academic Information" colorClass="green" />

//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 College Code <span className="text-red-500">*</span>
//               </label>
//               <TextInput
//                 name="collegeCode"
//                 value={formData.collegeCode}
//                 onChange={onFieldChange}
//                 required
//                 className={selectClass}
//                 placeholder="Enter college code"
//                 error={formErrors.collegeCode}
//               />
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Department / Course <span className="text-red-500">*</span>
//               </label>
//               <SelectInput
//                 name="department"
//                 value={formData.department}
//                 onChange={onFieldChange}
//                 options={selectOptions.department}
//                 required
//                 className={selectClass}
//                 error={formErrors.department}
//               />
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Academic Year <span className="text-red-500">*</span>
//               </label>
//               <SelectInput
//                 name="academicYear"
//                 value={formData.academicYear}
//                 onChange={onFieldChange}
//                 options={selectOptions.academicYear}
//                 required
//                 className={selectClass}
//                  error={formErrors.academicYear}
//               />
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Year of Study <span className="text-red-500">*</span>
//               </label>
//               <SelectInput
//                 name="yearOfStudy"
//                 value={formData.yearOfStudy}
//                 onChange={onFieldChange}
//                 options={selectOptions.yearOfStudy}
//                 required
//                 className={selectClass}
//                 error={formErrors.yearOfStudy}
//               />
//             </div>

//             <div className="md:col-span-2">
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Current CGPA / Percentage <span className="text-red-500">*</span>
//               </label>
//               <SelectInput
//                 name="cgpa"
//                 value={formData.cgpa}
//                 onChange={onFieldChange}
//                 options={selectOptions.cgpa}
//                 required
//                 className={selectClass}
//                 error={formErrors.cgpa}
//               />
//             </div>
//           </div>
//         </div>
//       )}

//         {/* Section 3: Course Interest & Skills */}
      
//         {step === 3 && (
// <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
//           <SectionHeader number={3} title="Course Interest & Skills" colorClass="purple" />

//           <CheckboxGroup
//             label="Reason for Choosing This Course"
//             fieldName="reasonForCourse"
//             options={checkboxOptions.reasonForCourse}
//             selectedValues={formData.reasonForCourse}
//             onChange={onCheckboxChange}
//           />

//           <CheckboxGroup
//             label="Area of Interest"
//             fieldName="areaOfInterest"
//             options={checkboxOptions.areaOfInterest}
//             selectedValues={formData.areaOfInterest}
//             onChange={onCheckboxChange}
//           />

//           <CheckboxGroup
//             label="Skills Want to Develop"
//             fieldName="skillsToDevelop"
//             options={checkboxOptions.skillsToDevelop}
//             selectedValues={formData.skillsToDevelop}
//             onChange={onCheckboxChange}
//           />
//         </div>
        
// )}

//         {/* Section 4: Future Plans */}
//         {/* <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100"> */}
//         {step === 4 && (
// <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
//           <SectionHeader number={4} title="Future Plans" colorClass="orange" />

//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Plan After Graduation <span className="text-red-500">*</span>
//               </label>
//               <SelectInput
//                 name="planAfterGraduation"
//                 value={formData.planAfterGraduation}
//                 onChange={onFieldChange}
//                 options={selectOptions.planAfterGraduation}
//                 required
//                 className={futureSelectClass}
//                 error={formErrors.planAfterGraduation}
//               />
//             </div>

//             <RadioGroup
//               label="Interested in Going Abroad?"
//               name="interestedInAbroad"
//               options={['Yes', 'No', 'Maybe']}
//               selectedValue={formData.interestedInAbroad}
//               onChange={onFieldChange}
//               required
//               colorClass="orange"
//               error={formErrors.interestedInAbroad}
//             />

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Preferred Country (If Abroad)
//               </label>
//               <SelectInput
//                 name="preferredCountry"
//                 value={formData.preferredCountry}
//                 onChange={onFieldChange}
//                 options={selectOptions.preferredCountry}
//                 className={futureSelectClass}
//                 disabled={formData.interestedInAbroad === 'No'}
//               />
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Career Goal Type <span className="text-red-500">*</span>
//               </label>
//               <SelectInput
//                 name="careerGoalType"
//                 value={formData.careerGoalType}
//                 onChange={onFieldChange}
//                 options={selectOptions.careerGoalType}
//                 required
//                 className={futureSelectClass}
//                   error={formErrors.careerGoalType}

//               />
//             </div>
//           </div>
//         </div>
//         )}

//         {/* Section 5: Additional Information */}
//         {/* <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100"> */}
//         {step === 5 && (
// <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
//           <SectionHeader number={5} title="Additional Information" colorClass="teal" />

//           <div className="space-y-6">
//             <RadioGroup
//               label="Internship Completed?"
//               name="internshipCompleted"
//               options={['Yes', 'No']}
//               selectedValue={formData.internshipCompleted}
//               onChange={onFieldChange}
//               required
//               colorClass="teal"
//             />

//             <RadioGroup
//               label="Interested in Internship Opportunities?"
//               name="interestedInInternship"
//               options={['Yes', 'No']}
//               selectedValue={formData.interestedInInternship}
//               onChange={onFieldChange}
//               required
//               colorClass="teal"
//             />

//             <RadioGroup
//               label="Have Certifications?"
//               name="hasCertifications"
//               options={['Yes', 'No']}
//               selectedValue={formData.hasCertifications}
//               onChange={onFieldChange}
//               required
//               colorClass="teal"
//             />
//           </div>
//         </div>
//         )}

//         {/* Submit and Reset Buttons */}
      
//         <div className="flex justify-between pt-8">

// {step > 1 && (
// <button
// type="button"
// onClick={() => setStep(step - 1)}
// // className="px-6 py-3 bg-gray-300 rounded-lg"
// className="px-6 py-3 bg-gray-300 rounded-lg flex items-center gap-2"
// >
// <ChevronLeft size={18}/>
// Previous
// </button>
// )}

// {step < 5 && (
// <button
// type="button"
// onClick={handleNext}
// // className="px-6 py-3 bg-blue-600 text-white rounded-lg"
// className="px-6 py-3 bg-blue-600 text-white rounded-lg flex items-center gap-2"
// >
// Next
// <ChevronRight size={18}/>
// </button>
// )}

// {step === 5 && (
// <button
// type="submit"
// className="px-6 py-3 bg-green-600 text-white rounded-lg"
// >
// Submit
// </button>
// )}

// </div>
//       </form>

//       {/* Footer */}
//       <div className="text-center text-gray-500 text-sm mt-4">
//         <p>© 2026 Student Details Form. All rights reserved.</p>
//       </div>
//     </div>
//   </div>
// )
// })
// StudentForm.displayName = 'StudentForm'

// const OtpScreen = ({ otp, setOtp, onVerify }) => {

//   return (
//     <div className="min-h-screen flex items-center justify-center">

//       <div className="bg-white p-8 rounded-xl shadow-lg w-96">

//         <h2 className="text-xl font-bold mb-4 text-center">
//           Enter OTP
//         </h2>

//         <input
//           type="text"
//           value={otp}
//           // onChange={(e)=>setOtp(e.target.value)}
//           maxLength={6}
//   onChange={(e) => {
//     const value = e.target.value.replace(/\D/g, "").slice(0,6)
//     setOtp(value)
//   }}
//           placeholder="Enter OTP"
//           className="w-full border p-3 rounded mb-4"
//         />

//         <button
//           onClick={onVerify}
//           className="w-full bg-blue-600 text-white p-3 rounded"
//         >
//           Verify OTP
//         </button>

//       </div>

//     </div>
//   )
// }

// // ============================================
// // Main App Component
// // ============================================
// function App({ directOpen = false }) {
//   // ============================================
//   // Mobile Number State
//   // ============================================
//   const [mobileNumber, setMobileNumber] = useState('')
//   const [showForm, setShowForm] = useState(false)
  
//     // OTP states (ADD HERE)
//   const [otp, setOtp] = useState("")
//   const [showOtpInput, setShowOtpInput] = useState(false)
//     // ✅ ADD HERE
//   const [otpTimer, setOtpTimer] = useState(60)
//   const [canResend, setCanResend] = useState(false)
//   // 👇 ADD THIS BLOCK HERE
//   useEffect(() => {

//     // if (!showOtpInput) return
//       if (!showOtpInput || otpTimer === 0) return

//     const interval = setInterval(() => {

//       setOtpTimer((prev) => {

//         if (prev <= 1) {
//           clearInterval(interval)
//           setCanResend(true)
//           return 0
//         }

//         return prev - 1
//       })

//     }, 1000)

//     return () => clearInterval(interval)
// }, [showOtpInput, otpTimer])
//   // ============================================
//   // Form State with Reducer
//   // ============================================
//   const [formData, dispatchForm] = useReducer(formReducer, createInitialFormData())
//   const [submitted, setSubmitted] = useState(false)
//   const [isSubmitting, setIsSubmitting] = useState(false)
//   const [error, setError] = useState(null)
//   const [formErrors, setFormErrors] = useState({})
//   //
//   const [step, setStep] = useState(1)
//   const [studentId, setStudentId] = useState(null)

//   // ============================================
//   // Memoized Initial Form Data for Reset
//   // ============================================
//   const resetFormData = useMemo(() => createInitialFormData(mobileNumber), [mobileNumber])

//   // ============================================
//   // Stable Event Handlers with useCallback
//   // ============================================
//   const handleFieldChange = useCallback((e) => {
//   let { name, value } = e.target

//   if (name === "fullName" || name === "fatherName") {
//     value = value.replace(/[^a-zA-Z\s]/g, '')
//   }

//   if (name === "mobileNumber") {
//     value = value.replace(/\D/g, '').slice(0, 10)
//   }

//   dispatchForm({
//     type: 'SET_FIELD',
//     field: name,
//     value
//   })
// }, [])

//   const handleCheckboxChange = useCallback((e, fieldName) => {
//     const { value, checked } = e.target
//     dispatchForm({ type: 'SET_ARRAY_FIELD', field: fieldName, value, checked })
//   }, [])

//   const handleMobileChange = useCallback((e) => {
//   let value = e.target.value.replace(/\D/g, '')
//   value = value.slice(0, 10)

//   if (value.length === 1 && !/[6-9]/.test(value)) {
//     return
//   }

//   setMobileNumber(value)
// }, [])

  
// const handleContinue = useCallback(async () => {

//   if (!/^[6-9]\d{9}$/.test(mobileNumber)) {
//     alert("Please enter a valid mobile number")
//     return
//   }

//   try {

//     const res = await fetch("http://127.0.0.1:8000/api/students/send-otp/", {
//   method: "POST",
//   headers: {
//     "Content-Type": "application/json"
//   },
//   body: JSON.stringify({
//     phone: mobileNumber
//   })
// })

//     const data = await res.json()

//     if (!res.ok) {
//       throw new Error(data.message || "Failed to send OTP")
//     }

//     alert("OTP sent successfully")

//     dispatchForm({
//       type: "SET_FIELD",
//       field: "mobileNumber",
//       value: mobileNumber
//     })

//     // next step will be OTP screen
  
//     setShowOtpInput(true)
//     setOtpTimer(60)
// setCanResend(false)

//   } catch (err) {
//     console.error(err)
//     alert("Failed to send OTP")
//   }

// }, [mobileNumber])
// // STEP 3 (ADD HERE)
// const handleVerifyOtp = async () => {

//   if (otp.length !== 6) {
//     alert("Enter valid OTP")
//     return
//   }

//   try {

//     const res = await fetch(
//       "http://127.0.0.1:8000/api/students/verify-otp/",
//       {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json"
//         },
//         body: JSON.stringify({
//           phone: mobileNumber,
//           otp: otp
//         })
//       }
//     )

//     const data = await res.json()

//     if (!res.ok) {
//       alert(data.message || "Invalid OTP")
//       return
//     }

//     alert("OTP verified successfully")

//     setShowOtpInput(false)
//     setShowForm(true)

//   } catch (error) {

//     console.error(error)
//     alert("OTP verification failed")

//   }

// }

//   const handleReset = useCallback(() => {
//     dispatchForm({ type: 'RESET', payload: resetFormData })
//   }, [resetFormData])

//   const handleSubmit = useCallback(async (e) => {
//     e.preventDefault()
//     const errors = validateForm(formData)
// setFormErrors(errors) // store errors in state

// // Stop submission if there are any errors
// if (Object.keys(errors).length > 0) {
//   setIsSubmitting(false) // stop the spinner
//   return
// }
//     setIsSubmitting(true)
//     setError(null)

//     try {
//       const transformedData = {
//         ...formData,
//         interestedInAbroad: formData.interestedInAbroad === 'Yes',
//         internshipCompleted: formData.internshipCompleted === 'Yes',
//         interestedInInternship: formData.interestedInInternship === 'Yes',
//         hasCertifications: formData.hasCertifications === 'Yes',
//         cgpa: parseFloat(formData.cgpa) || 0,
//       }
// const personalRes = await fetch(`${API_BASE_URL}/personal/`, {
//   method: 'POST',
//   headers: { 'Content-Type': 'application/json' },
//   body: JSON.stringify({
//     full_name: formData.fullName,
//     father_name: formData.fatherName,
//     email: formData.email,
//     mobile_number: formData.mobileNumber,
//     gender: formData.gender
//   }),
// })


// if (!personalRes.ok) {
//   const errorData = await personalRes.json()

//   if (errorData.email) {
//     setFormErrors(prev => ({
//       ...prev,
//       email: errorData.email[0]
//     }))
//     setIsSubmitting(false)
//     return
//   }

//   throw new Error('Failed to submit personal info')
// }

// const personalData = await personalRes.json()
// const studentId = personalData.studentId


// // 2️⃣ Academic

// const academicRes = await fetch(`${API_BASE_URL}/academic/`, {
//   method: 'POST',
//   headers: { 'Content-Type': 'application/json' },
//   body: JSON.stringify({
//     student: studentId,
//     college_code: formData.collegeCode,
//     department: formData.department,
//     academic_year: formData.academicYear,
//     year_of_study: formData.yearOfStudy,
//     cgpa: parseFloat(formData.cgpa) || 0
//   }),
// })

// if (!academicRes.ok) {
//   const errorData = await academicRes.json()
//   throw new Error(errorData.message || 'Failed to submit academic info')
// }

// // 3️⃣ Course Interest


// const courseRes = await fetch(`${API_BASE_URL}/course-interest/`, {
//   method: 'POST',
//   headers: { 'Content-Type': 'application/json' },
//   body: JSON.stringify({
//     student: studentId,
//     reason_for_course: formData.reasonForCourse,
//     area_of_interest: formData.areaOfInterest,
//     skills_to_develop: formData.skillsToDevelop
//   }),
// })

// if (!courseRes.ok) {
//   const errorData = await courseRes.json()
//   throw new Error(errorData.message || 'Failed to submit course interest info')
// }
// // 4️⃣ Future Plans
// // await fetch(`${API_BASE_URL}/future-plans/`, {

// const futureRes = await fetch(`${API_BASE_URL}/future-plans/`, {
//   method: 'POST',
//   headers: { 'Content-Type': 'application/json' },
//   body: JSON.stringify({
//     student: studentId,
//     plan_after_graduation: formData.planAfterGraduation,
//     interested_in_abroad: formData.interestedInAbroad === 'Yes',
//     preferred_country: formData.preferredCountry,
//     career_goal_type: formData.careerGoalType
//   }),
// })

// if (!futureRes.ok) {
//   const errorData = await futureRes.json()
//   throw new Error(errorData.message || 'Failed to submit future plans info')
// }


// // 5️⃣ Additional Info
// const additionalRes = await fetch(`${API_BASE_URL}/additional/`, {
//   method: 'POST',
//   headers: { 'Content-Type': 'application/json' },
//   body: JSON.stringify({
//     student: studentId,
//     internship_completed: formData.internshipCompleted === 'Yes',
//     interested_in_internship: formData.interestedInInternship === 'Yes',
//     has_certifications: formData.hasCertifications === 'Yes'
//   }),
// })

// if (!additionalRes.ok) {
//   const errorData = await additionalRes.json()
//   throw new Error(errorData.message || 'Failed to submit additional info')
// }
      
//       setSubmitted(true)
//       handleReset()
//       setTimeout(() => setSubmitted(false), 5000)
//     } catch (err) {
//       console.error('Submission error:', err)
//       setError(err.message || 'Failed to submit form. Please try again.')
//     } finally {
//       setIsSubmitting(false)
//     }
//   }, [formData, handleReset])

//   // ============================================
//   // Memoized Options Data
//   // ============================================
//   const selectOptions = useMemo(() => ({
//     department: [
//       { value: '', label:  'Select Course' },
//       { value: 'B.Tech', label: 'B.Tech' },
//       { value: 'B.Sc', label: 'B.Sc' },
//       { value: 'B.Com', label: 'B.Com' },
//       { value: 'BBA', label: 'BBA' },
//       { value: 'BA', label: 'BA' },
//       { value: 'M.Tech', label: 'M.Tech' },
//       { value: 'M.Sc', label: 'M.Sc' },
//       { value: 'MBA', label: 'MBA' },
//       { value: 'MCA', label: 'MCA' },
//       { value: 'Other', label: 'Other' }
//     ],
//     academicYear: [
//       { value: '', label: 'Select Academic Year' },
//       { value: '2023-2024', label: '2023–2024' },
//       { value: '2024-2025', label: '2024–2025' },
//       { value: '2025-2026', label: '2025–2026' },
//       { value: '2026-2027', label: '2026–2027' },
//       { value: 'Other', label: 'Other' }
//     ],
//     yearOfStudy: [
//       { value: '', label: 'Select Year of Study' },
//       { value: '1st Year', label: '1st Year' },
//       { value: '2nd Year', label: '2nd Year' },
//       { value: '3rd Year', label: '3rd Year' },
//       { value: '4th Year', label: '4th Year' },
//       { value: '5th Year', label: '5th Year' }
//     ],
//     cgpa: [
//       { value: '', label: 'Select CGPA / Percentage Range' },
//       { value: 'Below 60%', label: 'Below 60%' },
//       { value: '60-70%', label: '60–70%' },
//       { value: '70-80%', label: '70–80%' },
//       { value: '80-90%', label: '80–90%' },
//       { value: 'Above 90%', label: 'Above 90%' }
//     ],
//     planAfterGraduation: [
//       { value: '', label: 'Select Plan After Graduation' },
//       { value: 'Higher Studies in India', label: 'Higher Studies in India' },
//       { value: 'Higher Studies Abroad', label: 'Higher Studies Abroad' },
//       { value: 'Job in India', label: 'Job in India' },
//       { value: 'Job Abroad', label: 'Job Abroad' },
//       { value: 'Start a Business', label: 'Start a Business' },
//       { value: 'Competitive Exams', label: 'Competitive Exams' },
//       { value: 'Not Decided', label: 'Not Decided' }
//     ],
//     preferredCountry: [
//       { value: '', label: 'Select Preferred Country' },
//       { value: 'USA', label: 'USA' },
//       { value: 'UK', label: 'UK' },
//       { value: 'Canada', label: 'Canada' },
//       { value: 'Australia', label: 'Australia' },
//       { value: 'Germany', label: 'Germany' },
//       { value: 'Other', label: 'Other' }
//     ],
//     careerGoalType: [
//       { value: '', label: 'Select Career Goal Type' },
//       { value: 'Technical Career', label: 'Technical Career' },
//       { value: 'Management Career', label: 'Management Career' },
//       { value: 'Research Career', label: 'Research Career' },
//       { value: 'Government Sector', label: 'Government Sector' },
//       { value: 'Business / Startup', label: 'Business / Startup' },
//       { value: 'Undecided', label: 'Undecided' }
//     ]
//   }), [])

//   const checkboxOptions = useMemo(() => ({
//     reasonForCourse: ['Personal Interest', 'Family Suggestion', 'Job Opportunities', 'Business Purpose', 'Higher Studies Plan', 'Other'],
//     areaOfInterest: ['Core Subjects', 'Research', 'Software / Technical', 'Management', 'Entrepreneurship', 'Government Jobs', 'Private Sector Jobs'],
//     skillsToDevelop: ['Communication Skills', 'Technical Skills', 'Programming', 'Leadership', 'Problem Solving', 'Public Speaking', 'Analytical Skills']
//   }), [])

//   // ============================================
//   // Input Class Names
//   // ============================================
//   const inputBaseClass = "w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:border-transparent transition duration-200"
//   const inputClass = `${inputBaseClass} hover:border-blue-400 focus:ring-blue-500`
//   const selectClass = `${inputBaseClass} hover:border-green-400 focus:ring-green-500 bg-white`
//   const futureSelectClass = `${inputBaseClass} hover:border-orange-400 focus:ring-orange-500 bg-white`

//   // ============================================
//   // Render based on mobile number state
//   // ============================================
  
//   const shouldShowForm = directOpen || showForm
  

//   return shouldShowForm ? (
//     <StudentForm
//       formData={formData}
//       submitted={submitted}
//       error={error}
//       isSubmitting={isSubmitting}
//       selectOptions={selectOptions}
//       checkboxOptions={checkboxOptions}
//       inputClass={inputClass}
//       selectClass={selectClass}
//       futureSelectClass={futureSelectClass}
//       onFieldChange={handleFieldChange}
//       onCheckboxChange={handleCheckboxChange}
//       onSubmit={handleSubmit}
//       onReset={handleReset}
//        formErrors={formErrors}
//         setFormErrors={setFormErrors}

//         step={step}
//     setStep={setStep}
//     studentId={studentId}
//     setStudentId={setStudentId}
//     />
//   ) : (
//     <LoginScreen
//       mobileNumber={mobileNumber}
//       onMobileChange={handleMobileChange}
//       onContinue={handleContinue}
//       otp={otp}
//   setOtp={setOtp}
//   showOtpInput={showOtpInput}
//   onVerify={handleVerifyOtp}
//   otpTimer={otpTimer}
//   canResend={canResend}
//     />
//   ) 
// }

// export default App







import { memo, useCallback, useMemo, useReducer, useState, useEffect } from 'react'


import { ArrowDown, ChevronLeft, ChevronRight, Check } from "lucide-react"
import studentImage from "../assets/image.png";

// ============================================
// 1️⃣ Validation Function
// ============================================
const validateForm = (data) => {
  const errors = {}

  // Personal Info
  if (!data.fullName.trim()) errors.fullName = "Full Name is required"
  if (!data.fatherName.trim()) errors.fatherName = "Father's Name is required"
  
  if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
  errors.email = "Invalid email format"
}
  if (!data.mobileNumber.trim()) {
    errors.mobileNumber = "Mobile number is required"
  
  }else if (!/^[6-9]\d{9}$/.test(data.mobileNumber)) {
  errors.mobileNumber = "Mobile number must start with 6,7,8,9 and be 10 digits"
}
  if (!data.gender) errors.gender = "Gender is required"

  // Academic Info
  if (!data.collegeCode.trim()) errors.collegeCode = "College code is required"
  if (!data.department) errors.department = "Department is required"
  if (!data.academicYear) errors.academicYear = "Academic year is required"
  if (!data.yearOfStudy) errors.yearOfStudy = "Year of study is required"
  if (!data.cgpa) errors.cgpa = "CGPA/Percentage is required"

  // Future Plans
  if (!data.planAfterGraduation) errors.planAfterGraduation = "Plan after graduation is required"
  if (!data.interestedInAbroad) errors.interestedInAbroad = "Select if interested in going abroad"
  if (data.interestedInAbroad === "Yes" && !data.preferredCountry) {
    errors.preferredCountry = "Preferred country is required"
  }
  if (!data.careerGoalType) errors.careerGoalType = "Career goal type is required"

  // Additional Info
  if (!data.internshipCompleted) errors.internshipCompleted = "Select if internship completed"
  if (!data.interestedInInternship) errors.interestedInInternship = "Select if interested in internship"
  if (!data.hasCertifications) errors.hasCertifications = "Select if has certifications"

  return errors
}


// API Configuration
// ============================================
// const API_BASE_URL = import.meta.env.VITE_API_URL ||
//   (import.meta.env.PROD ? 'https://justklick.co.in/api' : 'http://localhost:8000/api')
const API_BASE_URL = "http://127.0.0.1:8000/api/students"
// ============================================
// Form Reducer - Centralized State Management
// ============================================
const formReducer = (state, action) => {
  switch (action.type) {
    case 'SET_FIELD':
      return { ...state, [action.field]: action.value }
    case 'SET_ARRAY_FIELD': {
      const { field, value, checked } = action
      return {
        ...state,
        [field]: checked
          ? [...state[field], value]
          : state[field].filter(item => item !== value)
      }
    }
    case 'RESET':
      return { ...action.payload }
    default:
      return state
  }
}

// ============================================
// Initial Form Data
// ============================================
const createInitialFormData = (mobileNumber = '') => ({
  // Personal Information
  fullName: '',
  fatherName: '',
  email: '',
  mobileNumber,
  gender: '',

  // Academic Information
  collegeCode: '',
  department: '',
  academicYear: '',
  yearOfStudy: '',
  cgpa: '',

  // Course Interest & Skills
  reasonForCourse: [],
  areaOfInterest: [],
  skillsToDevelop: [],

  // Future Plans
  planAfterGraduation: '',
  interestedInAbroad: '',
  preferredCountry: '',
  careerGoalType: '',

  // Additional Information
  internshipCompleted: '',
  interestedInInternship: '',
  hasCertifications: ''
})

// ============================================
// Memoized Input Component - True Controlled
// ============================================
const TextInput = memo(({
  name,
  value,
  onChange,
  type = 'text',
  placeholder,
  required,
  className,
  readOnly,
  error
}) => (
  <div>
    <input
      type={type}
      name={name}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      required={required}
      className={className}
      readOnly={readOnly}
    />
    {error && <p className="text-red-500 text-sm mt-1">{error}</p>}  {/* show error */}
  </div>
))
TextInput.displayName = 'TextInput'

const SelectInput = memo(({
  name,
  value,
  onChange,
  options,
  required,
  className,
  disabled,
  error
}) => (
  <div className="relative">

    <select
      name={name}
      value={value}
      onChange={onChange}
      required={required}
      disabled={disabled}
      className={`${className} appearance-none pr-10`}
    >
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>

    {/* Arrow icon */}
    <ArrowDown
      size={18}
      className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none"
    />

    {error && (
      <p className="text-red-500 text-sm mt-1">{error}</p>
    )}

  </div>
))
// ============================================
// Memoized Checkbox Group Component
// ============================================
const CheckboxGroup = memo(({
  label,
  fieldName,
  options,
  selectedValues,
  onChange
}) => (
  <div className="mb-8">
    <label className="block text-sm font-medium text-gray-700 mb-4">
      {label} <span className="text-gray-500">(Multiple Selection Allowed)</span>
    </label>
    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
      {options.map((option) => (
        <label
          key={option}
          className="flex items-center p-3 border border-gray-200 rounded-lg hover:bg-purple-50 cursor-pointer transition duration-200"
        >
          <input
            type="checkbox"
            value={option}
            checked={selectedValues.includes(option)}
            onChange={(e) => onChange(e, fieldName)}
            className="w-4 h-4 text-purple-600 border-gray-300 rounded focus:ring-purple-500"
          />
          <span className="ml-3 text-sm text-gray-700">{option}</span>
        </label>
      ))}
    </div>
  </div>
))
CheckboxGroup.displayName = 'CheckboxGroup'

// ============================================
// Memoized Radio Group Component
// ============================================

const RadioGroup = memo(({
  label,
  name,
  options,
  selectedValue,
  onChange,
  required,
  colorClass = 'orange',
  error
}) => {

  // const colorClasses = {
  //   orange: 'text-orange-600 focus:ring-orange-500',
  //   teal: 'text-teal-600 focus:ring-teal-500'
  // }
  const colorClasses = {
  orange: 'text-red-700 focus:ring-red-600',
  teal: 'text-red-700 focus:ring-red-600'
}

  return (
    <div>

      <label className="block text-sm font-medium text-gray-700 mb-3">
        {label} {required && <span className="text-red-500">*</span>}
      </label>

      <div className="flex space-x-8">
        {options.map((option) => (
          <label key={option} className="flex items-center cursor-pointer">

            <input
              type="radio"
              name={name}
              value={option}
              checked={selectedValue === option}
              onChange={onChange}
              required={required}
              className={`w-4 h-4 border-gray-300 ${colorClasses[colorClass]}`}
            />

            <span className="ml-2 text-sm text-gray-700">{option}</span>

          </label>
        ))}
      </div>

      {error && (
        <p className="text-red-500 text-sm mt-1">{error}</p>
      )}

    </div>
  )

})
RadioGroup.displayName = 'RadioGroup'

// ============================================
// Section Header Component
// ============================================
const SectionHeader = memo(({ number, title, colorClass }) => {
  // const bgColors = {
  //   blue: 'bg-blue-500',
  //   green: 'bg-green-500',
  //   purple: 'bg-purple-500',
  //   orange: 'bg-orange-500',
  //   teal: 'bg-teal-500'
  // }
  const bgColors = {
  blue: 'bg-red-700',
  green: 'bg-red-700',
  purple: 'bg-red-700',
  orange: 'bg-red-700',
  teal: 'bg-red-700'
}

  return (
    <div className="flex items-center mb-6">
      <div className={`w-10 h-10 ${bgColors[colorClass]} rounded-full flex items-center justify-center text-white font-bold mr-3`}>
        {number}
      </div>
      <h2 className="text-2xl font-semibold text-gray-800">{title}</h2>
    </div>
  )
})
SectionHeader.displayName = 'SectionHeader'

// ============================================
// Alert Component
// ============================================
const Alert = memo(({ type, message }) => {
  const styles = {
    success: 'bg-green-100 border-green-400 text-green-700',
    error: 'bg-red-100 border-red-400 text-red-700'
  }

  const icons = {
    success: (
      <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
      </svg>
    ),
    error: (
      <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
      </svg>
    )
  }

  return (
    <div className={`mb-6 p-4 ${styles[type]} border rounded-lg flex items-center`}>
      {icons[type]}
      {message}
    </div>
  )
})
Alert.displayName = 'Alert'

// ============================================
// Loading Spinner Component
// ============================================
const Spinner = memo(({ className = 'h-5 w-5' }) => (
  <svg className={`animate-spin -ml-1 mr-3 ${className} text-white`} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
  </svg>
))
Spinner.displayName = 'Spinner'

// ============================================
// Login Screen Component (simplified - no OTP)
// ============================================
const LoginScreen = memo(({
  mobileNumber,
  onMobileChange,
  onContinue,
  otp,
  setOtp,
  showOtpInput,
  onVerify,
   otpTimer,
  canResend
}) => (
//   <div className="min-h-screen  flex items-center justify-center py-4 px-4"

//     style={{
//       backgroundImage: "url('https://plus.unsplash.com/premium_photo-1691962725044-d80a7145f7ee?q=80&w=2340&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')",
//       backgroundSize: 'cover',
//       backgroundPosition: 'center',
//       backgroundRepeat: 'no-repeat',
//     }}

//   >
//     <div className="max-w-md w-full">
//       {/* Header */}
//       <div className="text-center mb-8">
//         <div className="w-20 h-20 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
//           <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
//           </svg>
//         </div>
//         <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 mb-2">
//           Student Details Form
//         </h1>
//         <p className="text-white">Enter your mobile number to continue</p>
//       </div>

//       {/* Login Card */}
//       <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
//         <div className="space-y-6">
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">
//               Mobile Number
//             </label>
//             <div className="flex">
//               <span className="inline-flex items-center px-4 bg-gray-100 border border-r-0 border-gray-300 rounded-l-lg text-gray-600">
//                 +91
//               </span>
//               <input
//                 type="tel"
//                 value={mobileNumber}
//                 onChange={onMobileChange}
//                 placeholder="Enter 10-digit mobile number"
//                 className="flex-1 px-4 py-3 border border-gray-300 rounded-r-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200"
//               />
//               {showOtpInput && (
//   <div className="mt-4">
//     <div className="mt-2 text-center">

//   {!canResend ? (
//     <p className="text-gray-500 text-sm">
//       Resend OTP in {otpTimer}s
//     </p>
//   ) : (
//     <button
//       onClick={onContinue}
//       className="text-blue-600 text-sm font-semibold hover:underline"
//     >
//       Resend OTP
//     </button>
//   )}

// </div>
//     <label className="block text-sm font-medium text-gray-700 mb-2">
//       Enter OTP
//     </label>

//     <input
//       type="text"
//       value={otp}
//       maxLength={6}
    
//       onChange={(e) => {
//     const value = e.target.value.replace(/\D/g, "").slice(0, 6)
//     setOtp(value)
//   }}
//       placeholder="Enter OTP"
//       className="w-full px-4 py-3 border border-gray-300 rounded-lg"
//     />
//   </div>
// )}
//             </div>
//           </div>

//             <button
//   onClick={showOtpInput ? onVerify : onContinue}
//             disabled={mobileNumber.length !== 10}
//             className="w-full py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-lg shadow-lg hover:from-blue-700 hover:to-purple-700 transform hover:scale-105 transition duration-300 focus:outline-none focus:ring-4 focus:ring-blue-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
//           >
//             <span className="flex items-center justify-center">
//               <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
//               </svg>
//               Continue to Form
//             </span>
//           </button>
//         </div>
//       </div>

//     </div>

//     {/* Footer */}

//   </div>
<div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">

  <div className="grid grid-cols-1 md:grid-cols-2 max-w-6xl w-full min-h-[500px] bg-white rounded-3xl shadow-2xl overflow-hidden">

    {/* LEFT SIDE */}
    {/* <div className="bg-red-600 text-white p-10 flex flex-col justify-between">

      <div>
        <h1 className="text-4xl font-bold mb-6">
          Hai Calon <br/> Mahasiswa Baru!
        </h1>

        <p className="text-sm opacity-90">
          Kami yakin bahwa setiap individu memiliki potensi unik yang dapat
          dikembangkan dan diperluas.
        </p>

        <button className="mt-6 bg-white text-red-600 px-6 py-2 rounded-full font-semibold">
          Register
        </button>
      </div>

      <img
        src="https://images.unsplash.com/photo-1607746882042-944635dfe10e"
        className="w-72 mt-6"
      />

      <h2 className="font-bold text-xl">UB Universitas Bakrie</h2>

    </div> */}
    {/* LEFT SIDE */}
<div className="relative bg-red-600 text-white p-12 flex flex-col justify-between overflow-hidden">

  <div className="z-10">
    <h1 className="text-4xl font-bold mb-6">
     Student  <br/> Registration Form
    </h1>

  
  </div>


  <img
    src={studentImage}

    alt="student"
    className="absolute bottom-0 right-0 h-[320px] object-contain"
  />

</div>

    {/* RIGHT SIDE LOGIN */}
    <div className="relative p-12 flex flex-col justify-center h-full">

  {/* LOGO TOP RIGHT */}
  <div className="absolute top-6 right-8 text-xl font-bold">
    <span className="text-blue-500">Just</span>
    <span className="text-red-500">Klick</span>
  </div>

  {/* LOGIN CONTENT */}
  <h2 className="text-4xl text-center font-bold text-red-600 mb-4">
Student Registration Form
  </h2>


  {/* Mobile Number */}
  <input
    type="tel"
    value={mobileNumber}
    onChange={onMobileChange}
    placeholder="Mobile Number"
    className="w-full border rounded-full px-5 py-3 mb-4"
  />

  {/* OTP INPUT */}
  {showOtpInput && (
    <>
      <input
        type="text"
        value={otp}
        maxLength={6}
        onChange={(e)=>{
          const value = e.target.value.replace(/\D/g,"").slice(0,6)
          setOtp(value)
        }}
        placeholder="Enter OTP"
        className="w-full border rounded-full px-5 py-3 mb-4"
      />

      <div className="text-sm text-gray-500 text-center mb-4">
        {!canResend ? (
          <p>Resend OTP in {otpTimer}s</p>
        ) : (
          <button onClick={onContinue} className="text-red-600 font-semibold">
            Resend OTP
          </button>
        )}
      </div>
    </>
  )}

  <button
    onClick={showOtpInput ? onVerify : onContinue}
    className="w-full bg-red-600 text-white py-3 rounded-full font-semibold hover:bg-red-700"
  >
    Login
  </button>

  {/* TERMS & CONDITIONS BOTTOM RIGHT */}
  <div className="absolute bottom-6 right-8 text-xs text-gray-500">
    By logging in you agree to our{" "}
    <span className="text-red-500 font-semibold cursor-pointer">
      Terms & Conditions
    </span>
  </div>

</div>
</div>
</div>
 ))
LoginScreen.displayName = 'LoginScreen'

// ============================================
// Student Form Component (moved outside App)
// ============================================
const StudentForm = memo(({
  formData,
  submitted,
  error,
  isSubmitting,
  selectOptions,
  checkboxOptions,
  inputClass,
  selectClass,
  futureSelectClass,
  onFieldChange,
  onCheckboxChange,
  onSubmit,
  onReset,
   formErrors,
    setFormErrors,
   step,
  setStep,
  studentId,
  setStudentId

}) => {
const handleNext = () => {

  let errors = {}

  // STEP 1 validation
  if (step === 1) {
    if (!formData.fullName.trim()) errors.fullName = "Full Name is required"

    if (!formData.fatherName.trim()) errors.fatherName = "Father name is required"

    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
  errors.email = "Invalid email format"
}

    if (!/^[6-9]\d{9}$/.test(formData.mobileNumber)) {
      errors.mobileNumber = "Mobile number must start with 6,7,8,9 and be 10 digits"
    }

    if (!formData.gender) errors.gender = "Gender is required"
  }

  // STEP 2 validation
  if (step === 2) {
    if (!formData.collegeCode.trim()) errors.collegeCode = "College code is required"
    if (!formData.department) errors.department = "Department is required"
    if (!formData.academicYear) errors.academicYear = "Academic year required"
    if (!formData.yearOfStudy) errors.yearOfStudy = "Year of study required"
    if (!formData.cgpa) errors.cgpa = "CGPA required"
  }

  // STEP 4 validation
  if (step === 4) {
    if (!formData.planAfterGraduation) errors.planAfterGraduation = "Plan required"
    if (!formData.interestedInAbroad) errors.interestedInAbroad = "Select option"
    if (!formData.careerGoalType) errors.careerGoalType = "Career goal required"
  }

  // STEP 5 validation
  if (step === 5) {
    if (!formData.internshipCompleted) errors.internshipCompleted = "Select option"
    if (!formData.interestedInInternship) errors.interestedInInternship = "Select option"
    if (!formData.hasCertifications) errors.hasCertifications = "Select option"
  }

  if (Object.keys(errors).length > 0) {
    setFormErrors(errors)
    return
  }

  setFormErrors({})
  setStep(step + 1)
}
return (
  
  <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 py-8 px-4">
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-700 to-red-900 mb-2">
          Student Details Form
        </h1>
        <p className="text-gray-600">Please fill in all the required information accurately</p>
      </div>
{/* 
      {submitted && <Alert type="success" message="Form submitted successfully!" />} */}
      {submitted && (
  <div className="fixed inset-0 flex items-center justify-center z-50">

    {/* background blur */}
    <div className="absolute inset-0 bg-black/40 backdrop-blur-sm"></div>

    {/* popup card */}
    <div className="relative bg-white rounded-2xl shadow-2xl p-10 text-center max-w-sm w-full mx-4 animate-popup">

      {/* success icon */}
      <div className="flex justify-center mb-6">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">

          <svg
            className="w-10 h-10 text-green-600"
            viewBox="0 0 52 52"
            fill="none"
          >
            <circle
              cx="26"
              cy="26"
              r="25"
              stroke="currentColor"
              strokeWidth="2"
            />
            <path
              fill="none"
              stroke="currentColor"
              strokeWidth="4"
              d="M14 27l7 7 16-16"
            />
          </svg>

        </div>
      </div>

      <h2 className="text-2xl font-bold text-gray-800 mb-2">
        Form Submitted!
      </h2>

      <p className="text-gray-500">
        Your details have been successfully submitted.
      </p>

    </div>
  </div>
)}
      {error && <Alert type="error" message={error} />}
{submitted && (
  <div className="fixed inset-0 flex items-center justify-center z-50">
 
    {/* background blur */}
    <div className="absolute inset-0 bg-black/40 backdrop-blur-sm"></div>
 
    {/* popup card */}
    <div className="relative bg-white rounded-2xl shadow-2xl p-10 text-center max-w-sm w-full mx-4 animate-popup">
 
      {/* success icon */}
      <div className="flex justify-center mb-6">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
 
          <svg
            className="w-10 h-10 text-green-600 checkmark"
            viewBox="0 0 52 52"
            fill="none"
          >
            <circle
              cx="26"
              cy="26"
              r="25"
              stroke="currentColor"
              strokeWidth="2"
              className="circle"
            />
            <path
              fill="none"
              stroke="currentColor"
              strokeWidth="4"
              d="M14 27l7 7 16-16"
              className="check"
            />
          </svg>
 
        </div>
      </div>
 
      <h2 className="text-2xl font-bold text-gray-800 mb-2">
       THANK YOU !
      </h2>
 
      <p className="text-gray-500">
        Your details have been successfully submitted.
      </p>
 
    </div>
  </div>
)}
      <form onSubmit={onSubmit} className="space-y-8">
        {/* Section 1: Personal Information */}
       
        {step === 1 && (
<div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
          <SectionHeader number={1} title="Personal Information" colorClass="blue" />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Full Name <span className="text-red-500">*</span>
              </label>
              <TextInput
                name="fullName"
                value={formData.fullName}
                onChange={onFieldChange}
                required
                className={inputClass}
                placeholder="Enter your full name"
                 error={formErrors.fullName} 
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Father's Name <span className="text-red-500">*</span>
              </label>
              <TextInput
                name="fatherName"
                value={formData.fatherName}
                onChange={onFieldChange}
                required
                className={inputClass}
                placeholder="Enter father's name"
                error={formErrors.fatherName} 
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email ID 
               
              </label>
              <TextInput
                type="email"
                name="email"
                value={formData.email}
                onChange={onFieldChange}
                // required
                className={inputClass}
                placeholder="example@email.com"
                error={formErrors.email} 
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Mobile Number <span className="text-red-500">*</span>
              </label>
              <TextInput
                type="tel"
                name="mobileNumber"
                value={formData.mobileNumber}
                onChange={onFieldChange}
                required
                className={inputClass}
                placeholder="Enter 10-digit mobile number"
                 error={formErrors.mobileNumber} 
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Gender <span className="text-red-500">*</span>
              </label>
              <div className="flex space-x-8">
                {['Male', 'Female'].map((option) => (
                  <label key={option} className="flex items-center cursor-pointer">
                    <input
                      type="radio"
                      name="gender"
                      value={option}
                      checked={formData.gender === option}
                      onChange={onFieldChange}
                      required
                    className="w-4 h-4 text-red-700 border-gray-300 focus:ring-red-600"                    />
                    <span className="ml-2 text-sm text-gray-700">{option}</span>
                  </label>
                ))}
              </div>
              {formErrors.gender && (
  <p className="text-red-500 text-sm mt-1">{formErrors.gender}</p>
)}
            </div>
          </div>
        </div>
        
)}

        {/* Section 2: Academic Information */}
      
        {step === 2 && (
<div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
          <SectionHeader number={2} title="Academic Information" colorClass="green" />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                College Code <span className="text-red-500">*</span>
              </label>
              <TextInput
                name="collegeCode"
                value={formData.collegeCode}
                onChange={onFieldChange}
                required
                className={selectClass}
                placeholder="Enter college code"
                error={formErrors.collegeCode}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Department / Course <span className="text-red-500">*</span>
              </label>
              <SelectInput
                name="department"
                value={formData.department}
                onChange={onFieldChange}
                options={selectOptions.department}
                required
                className={selectClass}
                error={formErrors.department}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Academic Year <span className="text-red-500">*</span>
              </label>
              <SelectInput
                name="academicYear"
                value={formData.academicYear}
                onChange={onFieldChange}
                options={selectOptions.academicYear}
                required
                className={selectClass}
                 error={formErrors.academicYear}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Year of Study <span className="text-red-500">*</span>
              </label>
              <SelectInput
                name="yearOfStudy"
                value={formData.yearOfStudy}
                onChange={onFieldChange}
                options={selectOptions.yearOfStudy}
                required
                className={selectClass}
                error={formErrors.yearOfStudy}
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Current CGPA / Percentage <span className="text-red-500">*</span>
              </label>
              <SelectInput
                name="cgpa"
                value={formData.cgpa}
                onChange={onFieldChange}
                options={selectOptions.cgpa}
                required
                className={selectClass}
                error={formErrors.cgpa}
              />
            </div>
          </div>
        </div>
      )}

        {/* Section 3: Course Interest & Skills */}
      
        {step === 3 && (
<div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
          <SectionHeader number={3} title="Course Interest & Skills" colorClass="purple" />

          <CheckboxGroup
            label="Reason for Choosing This Course"
            fieldName="reasonForCourse"
            options={checkboxOptions.reasonForCourse}
            selectedValues={formData.reasonForCourse}
            onChange={onCheckboxChange}
          />

          <CheckboxGroup
            label="Area of Interest"
            fieldName="areaOfInterest"
            options={checkboxOptions.areaOfInterest}
            selectedValues={formData.areaOfInterest}
            onChange={onCheckboxChange}
          />

          <CheckboxGroup
            label="Skills Want to Develop"
            fieldName="skillsToDevelop"
            options={checkboxOptions.skillsToDevelop}
            selectedValues={formData.skillsToDevelop}
            onChange={onCheckboxChange}
          />
        </div>
        
)}

        {/* Section 4: Future Plans */}
        {/* <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100"> */}
        {step === 4 && (
<div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
          <SectionHeader number={4} title="Future Plans" colorClass="orange" />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Plan After Graduation <span className="text-red-500">*</span>
              </label>
              <SelectInput
                name="planAfterGraduation"
                value={formData.planAfterGraduation}
                onChange={onFieldChange}
                options={selectOptions.planAfterGraduation}
                required
                className={futureSelectClass}
                error={formErrors.planAfterGraduation}
              />
            </div>

            <RadioGroup
              label="Interested in Going Abroad?"
              name="interestedInAbroad"
              options={['Yes', 'No', 'Maybe']}
              selectedValue={formData.interestedInAbroad}
              onChange={onFieldChange}
              required
              colorClass="orange"
              error={formErrors.interestedInAbroad}
            />

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Preferred Country (If Abroad)
              </label>
              <SelectInput
                name="preferredCountry"
                value={formData.preferredCountry}
                onChange={onFieldChange}
                options={selectOptions.preferredCountry}
                className={futureSelectClass}
                disabled={formData.interestedInAbroad === 'No'}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Career Goal Type <span className="text-red-500">*</span>
              </label>
              <SelectInput
                name="careerGoalType"
                value={formData.careerGoalType}
                onChange={onFieldChange}
                options={selectOptions.careerGoalType}
                required
                className={futureSelectClass}
                  error={formErrors.careerGoalType}

              />
            </div>
          </div>
        </div>
        )}

        {/* Section 5: Additional Information */}
        {/* <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100"> */}
        {step === 5 && (
<div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
          <SectionHeader number={5} title="Additional Information" colorClass="teal" />

          <div className="space-y-6">
            <RadioGroup
              label="Internship Completed?"
              name="internshipCompleted"
              options={['Yes', 'No']}
              selectedValue={formData.internshipCompleted}
              onChange={onFieldChange}
              required
              colorClass="teal"
            />

            <RadioGroup
              label="Interested in Internship Opportunities?"
              name="interestedInInternship"
              options={['Yes', 'No']}
              selectedValue={formData.interestedInInternship}
              onChange={onFieldChange}
              required
              colorClass="teal"
            />

            <RadioGroup
              label="Have Certifications?"
              name="hasCertifications"
              options={['Yes', 'No']}
              selectedValue={formData.hasCertifications}
              onChange={onFieldChange}
              required
              colorClass="teal"
            />
          </div>
        </div>
        )}

        {/* Submit and Reset Buttons */}
      
        <div className="flex justify-between pt-8">

{step > 1 && (
<button
type="button"
onClick={() => setStep(step - 1)}
// className="px-6 py-3 bg-gray-300 rounded-lg"
className="px-6 py-3 bg-gray-300 rounded-lg flex items-center gap-2"
>
<ChevronLeft size={18}/>
Previous
</button>
)}

{step < 5 && (
<button
type="button"
onClick={handleNext}
// className="px-6 py-3 bg-blue-600 text-white rounded-lg"
// className="px-6 py-3 bg-blue-600 text-white rounded-lg flex items-center gap-2"
className="px-6 py-3 bg-red-700 text-white rounded-lg flex items-center gap-2"
>
Next
<ChevronRight size={18}/>
</button>
)}

{step === 5 && (
<button
type="submit"
// className="px-6 py-3 bg-green-600 text-white rounded-lg"
className="px-6 py-3 bg-green-600 text-white rounded-lg"
>
Submit
</button>
)}

</div>
      </form>

      {/* Footer */}
      <div className="text-center text-gray-500 text-sm mt-4">
        <p>© 2026 Student Details Form. All rights reserved.</p>
      </div>
    </div>
  </div>
)
})
StudentForm.displayName = 'StudentForm'

const OtpScreen = ({ otp, setOtp, onVerify }) => {

  return (
    <div className="min-h-screen flex items-center justify-center">

      <div className="bg-white p-8 rounded-xl shadow-lg w-96">

        <h2 className="text-xl font-bold mb-4 text-center">
          Enter OTP
        </h2>

        <input
          type="text"
          value={otp}
          // onChange={(e)=>setOtp(e.target.value)}
          maxLength={6}
  onChange={(e) => {
    const value = e.target.value.replace(/\D/g, "").slice(0,6)
    setOtp(value)
  }}
          placeholder="Enter OTP"
          className="w-full border p-3 rounded mb-4"
        />

        <button
          onClick={onVerify}
          className="w-full bg-blue-600 text-white p-3 rounded"
        >
          Verify OTP
        </button>

      </div>

    </div>
  )
}

// ============================================
// Main App Component
// ============================================
function App({ directOpen = false }) {
  // ============================================
  // Mobile Number State
  // ============================================
  const [mobileNumber, setMobileNumber] = useState('')
  const [showForm, setShowForm] = useState(false)
  
    // OTP states (ADD HERE)
  const [otp, setOtp] = useState("")
  const [showOtpInput, setShowOtpInput] = useState(false)
    // ✅ ADD HERE
  const [otpTimer, setOtpTimer] = useState(60)
  const [canResend, setCanResend] = useState(false)
  // 👇 ADD THIS BLOCK HERE
  useEffect(() => {

    // if (!showOtpInput) return
      if (!showOtpInput || otpTimer === 0) return

    const interval = setInterval(() => {

      setOtpTimer((prev) => {

        if (prev <= 1) {
          clearInterval(interval)
          setCanResend(true)
          return 0
        }

        return prev - 1
      })

    }, 1000)

    return () => clearInterval(interval)
}, [showOtpInput, otpTimer])
  // ============================================
  // Form State with Reducer
  // ============================================
  const [formData, dispatchForm] = useReducer(formReducer, createInitialFormData())
  const [submitted, setSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState(null)
  const [formErrors, setFormErrors] = useState({})
  //
  const [step, setStep] = useState(1)
  const [studentId, setStudentId] = useState(null)

  // ============================================
  // Memoized Initial Form Data for Reset
  // ============================================
  const resetFormData = useMemo(() => createInitialFormData(mobileNumber), [mobileNumber])

  // ============================================
  // Stable Event Handlers with useCallback
  // ============================================
  const handleFieldChange = useCallback((e) => {
  let { name, value } = e.target

  if (name === "fullName" || name === "fatherName") {
    value = value.replace(/[^a-zA-Z\s]/g, '')
  }

  if (name === "mobileNumber") {
    value = value.replace(/\D/g, '').slice(0, 10)
  }

  dispatchForm({
    type: 'SET_FIELD',
    field: name,
    value
  })
}, [])

  const handleCheckboxChange = useCallback((e, fieldName) => {
    const { value, checked } = e.target
    dispatchForm({ type: 'SET_ARRAY_FIELD', field: fieldName, value, checked })
  }, [])

  const handleMobileChange = useCallback((e) => {
  let value = e.target.value.replace(/\D/g, '')
  value = value.slice(0, 10)

  if (value.length === 1 && !/[6-9]/.test(value)) {
    return
  }

  setMobileNumber(value)
}, [])

  
const handleContinue = useCallback(async () => {

  if (!/^[6-9]\d{9}$/.test(mobileNumber)) {
    alert("Please enter a valid mobile number")
    return
  }

  try {

    const res = await fetch("http://127.0.0.1:8000/api/students/send-otp/", {
  method: "POST",
  headers: {
    "Content-Type": "application/json"
  },
  body: JSON.stringify({
    phone: mobileNumber
  })
})

    const data = await res.json()

    if (!res.ok) {
      throw new Error(data.message || "Failed to send OTP")
    }

    alert("OTP sent successfully")

    dispatchForm({
      type: "SET_FIELD",
      field: "mobileNumber",
      value: mobileNumber
    })

    // next step will be OTP screen
  
    setShowOtpInput(true)
    setOtpTimer(60)
setCanResend(false)

  } catch (err) {
    console.error(err)
    alert("Failed to send OTP")
  }

}, [mobileNumber])
// STEP 3 (ADD HERE)
const handleVerifyOtp = async () => {

  if (otp.length !== 6) {
    alert("Enter valid OTP")
    return
  }

  try {

    const res = await fetch(
      "http://127.0.0.1:8000/api/students/verify-otp/",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          phone: mobileNumber,
          otp: otp
        })
      }
    )

    const data = await res.json()

    if (!res.ok) {
      alert(data.message || "Invalid OTP")
      return
    }

    alert("OTP verified successfully")

    setShowOtpInput(false)
    setShowForm(true)

  } catch (error) {

    console.error(error)
    alert("OTP verification failed")

  }

}

  const handleReset = useCallback(() => {
    dispatchForm({ type: 'RESET', payload: resetFormData })
  }, [resetFormData])

  const handleSubmit = useCallback(async (e) => {
    e.preventDefault()
    const errors = validateForm(formData)
setFormErrors(errors) // store errors in state

// Stop submission if there are any errors
if (Object.keys(errors).length > 0) {
  setIsSubmitting(false) // stop the spinner
  return
}
    setIsSubmitting(true)
    setError(null)

    try {
      const transformedData = {
        ...formData,
        interestedInAbroad: formData.interestedInAbroad === 'Yes',
        internshipCompleted: formData.internshipCompleted === 'Yes',
        interestedInInternship: formData.interestedInInternship === 'Yes',
        hasCertifications: formData.hasCertifications === 'Yes',
        cgpa: parseFloat(formData.cgpa) || 0,
      }
const personalRes = await fetch(`${API_BASE_URL}/personal/`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    full_name: formData.fullName,
    father_name: formData.fatherName,
    email: formData.email,
    mobile_number: formData.mobileNumber,
    gender: formData.gender
  }),
})


if (!personalRes.ok) {
  const errorData = await personalRes.json()

  if (errorData.email) {
    setFormErrors(prev => ({
      ...prev,
      email: errorData.email[0]
    }))
    setIsSubmitting(false)
    return
  }

  throw new Error('Failed to submit personal info')
}

const personalData = await personalRes.json()
const studentId = personalData.studentId


// 2️⃣ Academic

const academicRes = await fetch(`${API_BASE_URL}/academic/`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    student: studentId,
    college_code: formData.collegeCode,
    department: formData.department,
    academic_year: formData.academicYear,
    year_of_study: formData.yearOfStudy,
    cgpa: parseFloat(formData.cgpa) || 0
  }),
})

if (!academicRes.ok) {
  const errorData = await academicRes.json()
  throw new Error(errorData.message || 'Failed to submit academic info')
}

// 3️⃣ Course Interest


const courseRes = await fetch(`${API_BASE_URL}/course-interest/`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    student: studentId,
    reason_for_course: formData.reasonForCourse,
    area_of_interest: formData.areaOfInterest,
    skills_to_develop: formData.skillsToDevelop
  }),
})

if (!courseRes.ok) {
  const errorData = await courseRes.json()
  throw new Error(errorData.message || 'Failed to submit course interest info')
}
// 4️⃣ Future Plans
// await fetch(`${API_BASE_URL}/future-plans/`, {

const futureRes = await fetch(`${API_BASE_URL}/future-plans/`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    student: studentId,
    plan_after_graduation: formData.planAfterGraduation,
    interested_in_abroad: formData.interestedInAbroad === 'Yes',
    preferred_country: formData.preferredCountry,
    career_goal_type: formData.careerGoalType
  }),
})

if (!futureRes.ok) {
  const errorData = await futureRes.json()
  throw new Error(errorData.message || 'Failed to submit future plans info')
}


// 5️⃣ Additional Info
const additionalRes = await fetch(`${API_BASE_URL}/additional/`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    student: studentId,
    internship_completed: formData.internshipCompleted === 'Yes',
    interested_in_internship: formData.interestedInInternship === 'Yes',
    has_certifications: formData.hasCertifications === 'Yes'
  }),
})

if (!additionalRes.ok) {
  const errorData = await additionalRes.json()
  throw new Error(errorData.message || 'Failed to submit additional info')
}
      
      setSubmitted(true)
      handleReset()
      setTimeout(() => setSubmitted(false), 5000)
    } catch (err) {
      console.error('Submission error:', err)
      setError(err.message || 'Failed to submit form. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }, [formData, handleReset])

  // ============================================
  // Memoized Options Data
  // ============================================
  const selectOptions = useMemo(() => ({
    department: [
      { value: '', label:  'Select Course' },
      { value: 'B.Tech', label: 'B.Tech' },
      { value: 'B.Sc', label: 'B.Sc' },
      { value: 'B.Com', label: 'B.Com' },
      { value: 'BBA', label: 'BBA' },
      { value: 'BA', label: 'BA' },
      { value: 'M.Tech', label: 'M.Tech' },
      { value: 'M.Sc', label: 'M.Sc' },
      { value: 'MBA', label: 'MBA' },
      { value: 'MCA', label: 'MCA' },
      { value: 'Other', label: 'Other' }
    ],
    academicYear: [
      { value: '', label: 'Select Academic Year' },
      { value: '2023-2024', label: '2023–2024' },
      { value: '2024-2025', label: '2024–2025' },
      { value: '2025-2026', label: '2025–2026' },
      { value: '2026-2027', label: '2026–2027' },
      { value: 'Other', label: 'Other' }
    ],
    yearOfStudy: [
      { value: '', label: 'Select Year of Study' },
      { value: '1st Year', label: '1st Year' },
      { value: '2nd Year', label: '2nd Year' },
      { value: '3rd Year', label: '3rd Year' },
      { value: '4th Year', label: '4th Year' },
      { value: '5th Year', label: '5th Year' }
    ],
    cgpa: [
      { value: '', label: 'Select CGPA / Percentage Range' },
      { value: 'Below 60%', label: 'Below 60%' },
      { value: '60-70%', label: '60–70%' },
      { value: '70-80%', label: '70–80%' },
      { value: '80-90%', label: '80–90%' },
      { value: 'Above 90%', label: 'Above 90%' }
    ],
    planAfterGraduation: [
      { value: '', label: 'Select Plan After Graduation' },
      { value: 'Higher Studies in India', label: 'Higher Studies in India' },
      { value: 'Higher Studies Abroad', label: 'Higher Studies Abroad' },
      { value: 'Job in India', label: 'Job in India' },
      { value: 'Job Abroad', label: 'Job Abroad' },
      { value: 'Start a Business', label: 'Start a Business' },
      { value: 'Competitive Exams', label: 'Competitive Exams' },
      { value: 'Not Decided', label: 'Not Decided' }
    ],
    preferredCountry: [
      { value: '', label: 'Select Preferred Country' },
      { value: 'USA', label: 'USA' },
      { value: 'UK', label: 'UK' },
      { value: 'Canada', label: 'Canada' },
      { value: 'Australia', label: 'Australia' },
      { value: 'Germany', label: 'Germany' },
      { value: 'Other', label: 'Other' }
    ],
    careerGoalType: [
      { value: '', label: 'Select Career Goal Type' },
      { value: 'Technical Career', label: 'Technical Career' },
      { value: 'Management Career', label: 'Management Career' },
      { value: 'Research Career', label: 'Research Career' },
      { value: 'Government Sector', label: 'Government Sector' },
      { value: 'Business / Startup', label: 'Business / Startup' },
      { value: 'Undecided', label: 'Undecided' }
    ]
  }), [])

  const checkboxOptions = useMemo(() => ({
    reasonForCourse: ['Personal Interest', 'Family Suggestion', 'Job Opportunities', 'Business Purpose', 'Higher Studies Plan', 'Other'],
    areaOfInterest: ['Core Subjects', 'Research', 'Software / Technical', 'Management', 'Entrepreneurship', 'Government Jobs', 'Private Sector Jobs'],
    skillsToDevelop: ['Communication Skills', 'Technical Skills', 'Programming', 'Leadership', 'Problem Solving', 'Public Speaking', 'Analytical Skills']
  }), [])

  // ============================================
  // Input Class Names
  // ============================================
  const inputBaseClass = "w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:border-transparent transition duration-200"
  const inputClass = `${inputBaseClass} hover:border-red-400 focus:ring-red-500`
  const selectClass = `${inputBaseClass} hover:border-red-400 focus:ring-red-500 bg-white`
  const futureSelectClass = `${inputBaseClass} hover:border-red-400 focus:ring-red-500 bg-white`

  // ============================================
  // Render based on mobile number state
  // ============================================
  
  const shouldShowForm = directOpen || showForm
  

  return shouldShowForm ? (
    <StudentForm
      formData={formData}
      submitted={submitted}
      error={error}
      isSubmitting={isSubmitting}
      selectOptions={selectOptions}
      checkboxOptions={checkboxOptions}
      inputClass={inputClass}
      selectClass={selectClass}
      futureSelectClass={futureSelectClass}
      onFieldChange={handleFieldChange}
      onCheckboxChange={handleCheckboxChange}
      onSubmit={handleSubmit}
      onReset={handleReset}
       formErrors={formErrors}
        setFormErrors={setFormErrors}

        step={step}
    setStep={setStep}
    studentId={studentId}
    setStudentId={setStudentId}
    />
  ) : (
    <LoginScreen
      mobileNumber={mobileNumber}
      onMobileChange={handleMobileChange}
      onContinue={handleContinue}
      otp={otp}
  setOtp={setOtp}
  showOtpInput={showOtpInput}
  onVerify={handleVerifyOtp}
  otpTimer={otpTimer}
  canResend={canResend}
    />
  ) 
}

export default App




