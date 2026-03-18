# from rest_framework.views import APIView
# from rest_framework.response import Response
# from rest_framework import status
# from rest_framework.pagination import PageNumberPagination

# from .models import Student, AcademicInfo, CourseInterest, FuturePlans, AdditionalInfo
# from .serializers import (
#     StudentSerializer,
#     AcademicSerializer,
#     CourseInterestSerializer,
#     FuturePlansSerializer,
#     AdditionalInfoSerializer
# )


# # 1️⃣ Personal Info

# class StudentPersonalView(APIView):

#     def post(self, request):

#         try:
#             print("REQUEST DATA:", request.data)

#             serializer = StudentSerializer(data=request.data)

#             if serializer.is_valid():
#                 student = serializer.save()
#                 print("STUDENT CREATED:", student.id)
#                 return Response({"studentId": student.id}, status=201)

#             print("SERIALIZER ERRORS:", serializer.errors)
#             return Response(serializer.errors, status=400)

#         except Exception as e:
#             print("SERVER ERROR:", str(e))
#             return Response({"error": str(e)}, status=500)

# # 2️⃣ Academic Info
# class AcademicView(APIView):

#     def post(self, request):

#         student_id = request.data.get("student")

#         if not student_id:
#             return Response({"message": "Student ID required"}, status=400)

#         try:
#             student = Student.objects.get(id=student_id)
#         except Student.DoesNotExist:
#             return Response({"message": "Invalid student"}, status=400)

#         if AcademicInfo.objects.filter(student=student).exists():
#             return Response({"message": "Academic info already exists"}, status=400)

#         data = request.data.copy()
#         data.pop("student", None)

#         serializer = AcademicSerializer(data=data)

#         if serializer.is_valid():
#             serializer.save(student=student)
#             return Response(serializer.data, status=201)

#         return Response(serializer.errors, status=400)


# # 3️⃣ Course Interest
# class CourseInterestView(APIView):

#     def post(self, request):

#         student_id = request.data.get("student")

#         if not student_id:
#             return Response({"message": "Student ID required"}, status=400)

#         try:
#             student = Student.objects.get(id=student_id)
#         except Student.DoesNotExist:
#             return Response({"message": "Invalid student"}, status=400)

#         if CourseInterest.objects.filter(student=student).exists():
#             return Response({"message": "Course interest already exists"}, status=400)

#         data = request.data.copy()
#         data.pop("student", None)

#         serializer = CourseInterestSerializer(data=data)

#         if serializer.is_valid():
#             serializer.save(student=student)
#             return Response(serializer.data, status=201)

#         return Response(serializer.errors, status=400)


# # 4️⃣ Future Plans
# class FuturePlansView(APIView):

#     def post(self, request):

#         student_id = request.data.get("student")

#         if not student_id:
#             return Response({"message": "Student ID required"}, status=400)

#         try:
#             student = Student.objects.get(id=student_id)
#         except Student.DoesNotExist:
#             return Response({"message": "Invalid student"}, status=400)

#         if FuturePlans.objects.filter(student=student).exists():
#             return Response({"message": "Future plans already exist"}, status=400)

#         data = request.data.copy()
#         data.pop("student", None)

#         serializer = FuturePlansSerializer(data=data)

#         if serializer.is_valid():
#             serializer.save(student=student)
#             return Response(serializer.data, status=201)

#         return Response(serializer.errors, status=400)


# # 5️⃣ Additional Info
# class AdditionalInfoView(APIView):

#     def post(self, request):

#         student_id = request.data.get("student")

#         if not student_id:
#             return Response({"message": "Student ID required"}, status=400)

#         try:
#             student = Student.objects.get(id=student_id)
#         except Student.DoesNotExist:
#             return Response({"message": "Invalid student"}, status=400)

#         if AdditionalInfo.objects.filter(student=student).exists():
#             return Response({"message": "Additional info already exists"}, status=400)

#         data = request.data.copy()
#         data.pop("student", None)

#         serializer = AdditionalInfoSerializer(data=data)

#         if serializer.is_valid():
#             serializer.save(student=student)
#             return Response(serializer.data, status=201)

#         return Response(serializer.errors, status=400)


# # 6️⃣ Admin Students List with Filters + Pagination
# class AdminStudentsView(APIView):

#     def get(self, request):

#         students = Student.objects.all()

#         search = request.GET.get("search")
#         full_name = request.GET.get("full_name")
#         mobile = request.GET.get("mobile")
#         department = request.GET.get("department")
#         year_of_study = request.GET.get("year_of_study")
#         career_goal = request.GET.get("career_goal")
#         plan_after_graduation = request.GET.get("plan_after_graduation")

#         data = []

#         for student in students:

#             academic = AcademicInfo.objects.filter(student=student).first()
#             future = FuturePlans.objects.filter(student=student).first()
#             additional = AdditionalInfo.objects.filter(student=student).first()

#             if search:
#                 if not (
#                     search.lower() in student.full_name.lower()
#                     or search.lower() in (student.email or "").lower()
#                     or search.lower() in student.mobile_number
#                 ):
#                     continue

#             if full_name and full_name.lower() not in student.full_name.lower():
#                 continue

#             if mobile and mobile not in student.mobile_number:
#                 continue

#             if department and academic and academic.department != department:
#                 continue

#             if year_of_study and academic and academic.year_of_study != year_of_study:
#                 continue

#             if plan_after_graduation and future and future.plan_after_graduation != plan_after_graduation:
#                 continue

#             if career_goal and future and future.career_goal_type != career_goal:
#                 continue

#             data.append({
#                 "id": student.id,
#                 "full_name": student.full_name,
#                 "email": student.email,
#                 "mobile": student.mobile_number,

#                 "academic_info": {
#                     "course": academic.department if academic else None,
#                     "study_year": academic.year_of_study if academic else None,
#                     "cgpa": academic.cgpa if academic else None,
#                 },

#                 "future_plan": {
#                     "plan_after_graduation": future.plan_after_graduation if future else None,
#                     "career_goal": future.career_goal_type if future else None,
#                     "abroad_interest": future.interested_in_abroad if future else None,
#                 },

#                 "additional_info": {
#                     "internship_completed": additional.internship_completed if additional else None,
#                     "internship_interest": additional.interested_in_internship if additional else None,
#                     "certification": additional.has_certifications if additional else None,
#                 }
#             })

#         paginator = PageNumberPagination()
#         paginator.page_size = 5

#         result_page = paginator.paginate_queryset(data, request)

#         return paginator.get_paginated_response(result_page)


# # 7️⃣ Dashboard Stats
# class DashboardStatsView(APIView):

#     def get(self, request):

#         total_students = Student.objects.count()

#         total_colleges = AcademicInfo.objects.values("college_code").distinct().count()

#         total_departments = AcademicInfo.objects.values("department").distinct().count()

#         return Response({
#             "total_students": total_students,
#             "total_colleges": total_colleges,
#             "total_departments": total_departments
#         })


# #
# import openpyxl
# from django.http import HttpResponse
# from .models import Student, AcademicInfo, CourseInterest, FuturePlans, AdditionalInfo


# def download_students_excel(request):

#     workbook = openpyxl.Workbook()
#     sheet = workbook.active
#     sheet.title = "Students Data"

#     headers = [
#         "Full Name",
#         "Father Name",
#         "Email",
#         "Mobile",
#         "Gender",
#         "College Code",
#         "Department",
#         "Academic Year",
#         "Year Of Study",
#         "CGPA",
#         "Reason For Course",
#         "Area Of Interest",
#         "Skills To Develop",
#         "Plan After Graduation",
#         "Interested In Abroad",
#         "Preferred Country",
#         "Career Goal Type",
#         "Internship Completed",
#         "Interested In Internship",
#         "Has Certifications",
#     ]

#     sheet.append(headers)

#     students = Student.objects.all()

#     for s in students:

#         academic = AcademicInfo.objects.filter(student=s).first()
#         course = CourseInterest.objects.filter(student=s).first()
#         future = FuturePlans.objects.filter(student=s).first()
#         additional = AdditionalInfo.objects.filter(student=s).first()

#         sheet.append([
#             s.full_name,
#             s.father_name,
#             s.email,
#             s.mobile_number,
#             s.gender,

#             academic.college_code if academic else "",
#             academic.department if academic else "",
#             academic.academic_year if academic else "",
#             academic.year_of_study if academic else "",
#             academic.cgpa if academic else "",

#             ", ".join(course.reason_for_course) if course else "",
#             ", ".join(course.area_of_interest) if course else "",
#             ", ".join(course.skills_to_develop) if course else "",

#             future.plan_after_graduation if future else "",
#             future.interested_in_abroad if future else "",
#             future.preferred_country if future else "",
#             future.career_goal_type if future else "",

#             additional.internship_completed if additional else "",
#             additional.interested_in_internship if additional else "",
#             additional.has_certifications if additional else "",
#         ])

#     response = HttpResponse(
#         content_type="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
#     )

#     response["Content-Disposition"] = "attachment; filename=students_data.xlsx"

#     workbook.save(response)

#     return response





# from rest_framework.views import APIView
# from rest_framework.response import Response
# from rest_framework import status
# from rest_framework.pagination import PageNumberPagination

# from .models import Student, AcademicInfo, CourseInterest, FuturePlans, AdditionalInfo
# from .serializers import (
#     StudentSerializer,
#     AcademicSerializer,
#     CourseInterestSerializer,
#     FuturePlansSerializer,
#     AdditionalInfoSerializer
# )


# # 1️⃣ Personal Info

# class StudentPersonalView(APIView):

#     def post(self, request):

#         try:
#             print("REQUEST DATA:", request.data)

#             serializer = StudentSerializer(data=request.data)

#             if serializer.is_valid():
#                 student = serializer.save()
#                 print("STUDENT CREATED:", student.id)
#                 return Response({"studentId": student.id}, status=201)

#             print("SERIALIZER ERRORS:", serializer.errors)
#             return Response(serializer.errors, status=400)

#         except Exception as e:
#             print("SERVER ERROR:", str(e))
#             return Response({"error": str(e)}, status=500)

# # 2️⃣ Academic Info
# class AcademicView(APIView):

#     def post(self, request):

#         student_id = request.data.get("student")

#         if not student_id:
#             return Response({"message": "Student ID required"}, status=400)

#         try:
#             student = Student.objects.get(id=student_id)
#         except Student.DoesNotExist:
#             return Response({"message": "Invalid student"}, status=400)

#         if AcademicInfo.objects.filter(student=student).exists():
#             return Response({"message": "Academic info already exists"}, status=400)

#         data = request.data.copy()
#         data.pop("student", None)

#         serializer = AcademicSerializer(data=data)

#         if serializer.is_valid():
#             serializer.save(student=student)
#             return Response(serializer.data, status=201)

#         return Response(serializer.errors, status=400)


# # 3️⃣ Course Interest
# class CourseInterestView(APIView):

#     def post(self, request):

#         student_id = request.data.get("student")

#         if not student_id:
#             return Response({"message": "Student ID required"}, status=400)

#         try:
#             student = Student.objects.get(id=student_id)
#         except Student.DoesNotExist:
#             return Response({"message": "Invalid student"}, status=400)

#         if CourseInterest.objects.filter(student=student).exists():
#             return Response({"message": "Course interest already exists"}, status=400)

#         data = request.data.copy()
#         data.pop("student", None)

#         serializer = CourseInterestSerializer(data=data)

#         if serializer.is_valid():
#             serializer.save(student=student)
#             return Response(serializer.data, status=201)

#         return Response(serializer.errors, status=400)


# # 4️⃣ Future Plans
# class FuturePlansView(APIView):

#     def post(self, request):

#         student_id = request.data.get("student")

#         if not student_id:
#             return Response({"message": "Student ID required"}, status=400)

#         try:
#             student = Student.objects.get(id=student_id)
#         except Student.DoesNotExist:
#             return Response({"message": "Invalid student"}, status=400)

#         if FuturePlans.objects.filter(student=student).exists():
#             return Response({"message": "Future plans already exist"}, status=400)

#         data = request.data.copy()
#         data.pop("student", None)

#         serializer = FuturePlansSerializer(data=data)

#         if serializer.is_valid():
#             serializer.save(student=student)
#             return Response(serializer.data, status=201)

#         return Response(serializer.errors, status=400)


# # 5️⃣ Additional Info
# class AdditionalInfoView(APIView):

#     def post(self, request):

#         student_id = request.data.get("student")

#         if not student_id:
#             return Response({"message": "Student ID required"}, status=400)

#         try:
#             student = Student.objects.get(id=student_id)
#         except Student.DoesNotExist:
#             return Response({"message": "Invalid student"}, status=400)

#         if AdditionalInfo.objects.filter(student=student).exists():
#             return Response({"message": "Additional info already exists"}, status=400)

#         data = request.data.copy()
#         data.pop("student", None)

#         serializer = AdditionalInfoSerializer(data=data)

#         if serializer.is_valid():
#             serializer.save(student=student)
#             return Response(serializer.data, status=201)

#         return Response(serializer.errors, status=400)


# # 6️⃣ Admin Students List with Filters + Pagination
# class AdminStudentsView(APIView):

#     def get(self, request):

#         students = Student.objects.all()

#         search = request.GET.get("search")
#         full_name = request.GET.get("full_name")
#         mobile = request.GET.get("mobile")
#         department = request.GET.get("department")
#         year_of_study = request.GET.get("year_of_study")
#         career_goal = request.GET.get("career_goal")
#         plan_after_graduation = request.GET.get("plan_after_graduation")

#         data = []

#         for student in students:

#             academic = AcademicInfo.objects.filter(student=student).first()
#             future = FuturePlans.objects.filter(student=student).first()
#             additional = AdditionalInfo.objects.filter(student=student).first()

#             if search:
#                 if not (
#                     search.lower() in student.full_name.lower()
#                     or search.lower() in (student.email or "").lower()
#                     or search.lower() in student.mobile_number
#                 ):
#                     continue

#             if full_name and full_name.lower() not in student.full_name.lower():
#                 continue

#             if mobile and mobile not in student.mobile_number:
#                 continue

#             if department and academic and academic.department != department:
#                 continue

#             if year_of_study and academic and academic.year_of_study != year_of_study:
#                 continue

#             if plan_after_graduation and future and future.plan_after_graduation != plan_after_graduation:
#                 continue

#             if career_goal and future and future.career_goal_type != career_goal:
#                 continue

#             data.append({
#                 "id": student.id,
#                 "full_name": student.full_name,
#                 "email": student.email,
#                 "mobile": student.mobile_number,

#                 "academic_info": {
#                     "course": academic.department if academic else None,
#                     "study_year": academic.year_of_study if academic else None,
#                     "cgpa": academic.cgpa if academic else None,
#                 },

#                 "future_plan": {
#                     "plan_after_graduation": future.plan_after_graduation if future else None,
#                     "career_goal": future.career_goal_type if future else None,
#                     "abroad_interest": future.interested_in_abroad if future else None,
#                 },

#                 "additional_info": {
#                     "internship_completed": additional.internship_completed if additional else None,
#                     "internship_interest": additional.interested_in_internship if additional else None,
#                     "certification": additional.has_certifications if additional else None,
#                 }
#             })

#         paginator = PageNumberPagination()
#         paginator.page_size = 5

#         result_page = paginator.paginate_queryset(data, request)

#         return paginator.get_paginated_response(result_page)


# # 7️⃣ Dashboard Stats
# class DashboardStatsView(APIView):

#     def get(self, request):

#         total_students = Student.objects.count()

#         total_colleges = AcademicInfo.objects.values("college_code").distinct().count()

#         total_departments = AcademicInfo.objects.values("department").distinct().count()

#         return Response({
#             "total_students": total_students,
#             "total_colleges": total_colleges,
#             "total_departments": total_departments
#         })


# # 8 excel sheet

# import openpyxl
# from django.http import HttpResponse
# from .models import Student, AcademicInfo, CourseInterest, FuturePlans, AdditionalInfo


# def download_students_excel(request):

#     workbook = openpyxl.Workbook()
#     sheet = workbook.active
#     sheet.title = "Students Data"

#     headers = [
#         "Full Name",
#         "Father Name",
#         "Email",
#         "Mobile",
#         "Gender",
#         "College Code",
#         "Department",
#         "Academic Year",
#         "Year Of Study",
#         "CGPA",
#         "Reason For Course",
#         "Area Of Interest",
#         "Skills To Develop",
#         "Plan After Graduation",
#         "Interested In Abroad",
#         "Preferred Country",
#         "Career Goal Type",
#         "Internship Completed",
#         "Interested In Internship",
#         "Has Certifications",
#     ]

#     sheet.append(headers)

#     students = Student.objects.all()

#     for s in students:

#         academic = AcademicInfo.objects.filter(student=s).first()
#         course = CourseInterest.objects.filter(student=s).first()
#         future = FuturePlans.objects.filter(student=s).first()
#         additional = AdditionalInfo.objects.filter(student=s).first()

#         sheet.append([
#             s.full_name,
#             s.father_name,
#             s.email,
#             s.mobile_number,
#             s.gender,

#             academic.college_code if academic else "",
#             academic.department if academic else "",
#             academic.academic_year if academic else "",
#             academic.year_of_study if academic else "",
#             academic.cgpa if academic else "",

#             ", ".join(course.reason_for_course) if course else "",
#             ", ".join(course.area_of_interest) if course else "",
#             ", ".join(course.skills_to_develop) if course else "",

#             future.plan_after_graduation if future else "",
#             future.interested_in_abroad if future else "",
#             future.preferred_country if future else "",
#             future.career_goal_type if future else "",

#             additional.internship_completed if additional else "",
#             additional.interested_in_internship if additional else "",
#             additional.has_certifications if additional else "",
#         ])

#     response = HttpResponse(
#         content_type="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
#     )

#     response["Content-Disposition"] = "attachment; filename=students_data.xlsx"

#     workbook.save(response)

#     return response



# #9 otp
# # views.py
# import requests
# import random
# import urllib.parse
# from rest_framework.views import APIView
# from rest_framework.response import Response

# # STEP 1 ADD HERE
# otp_store = {}

# class SendOTPView(APIView):

#     def post(self, request):

#         phone = request.data.get("phone")

#         otp = random.randint(100000, 999999)
#           # SAVE OTP
#         otp_store[phone] = otp

#         message = f"Dear Client your code is {otp},Thank you for visiting our website for testing {otp} for SMS Service"

#         params = {
#             "key": "5a560fe73df30",
#             "type": "text",
#             "contacts": phone,
#             "senderid": "WEBETA",
#             "peid": "1201166400223088666",
#             "templateid": "1607100000000308660",
#             "msg": message
#         }

#         response = requests.get(
#             "https://softsms.in/app/smsapi/index.php",
#             params=params
#         )

#         print("SMS RESPONSE:", response.text)
#         print("Generated OTP:", otp)

#         return Response({"message": "OTP sent successfully"})
        
# class VerifyOTPView(APIView):

#     def post(self, request):

#         phone = request.data.get("phone")
#         entered_otp = request.data.get("otp")

#         real_otp = otp_store.get(phone)

#         if real_otp and str(real_otp) == str(entered_otp):

#             del otp_store[phone]

#             return Response({
#                 "status": "success",
#                 "message": "OTP verified"
#             })

#         return Response({
#             "status": "error",
#             "message": "Invalid OTP"
#         }, status=400)


from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.pagination import PageNumberPagination

from .models import Student, AcademicInfo, CourseInterest, FuturePlans, AdditionalInfo
from .serializers import (
    StudentSerializer,
    AcademicSerializer,
    CourseInterestSerializer,
    FuturePlansSerializer,
    AdditionalInfoSerializer
)


# 1️⃣ Personal Info

class StudentPersonalView(APIView):

    def post(self, request):

        try:
            print("REQUEST DATA:", request.data)

            serializer = StudentSerializer(data=request.data)

            if serializer.is_valid():
                student = serializer.save()
                print("STUDENT CREATED:", student.id)
                return Response({"studentId": student.id}, status=201)

            print("SERIALIZER ERRORS:", serializer.errors)
            return Response(serializer.errors, status=400)

        except Exception as e:
            print("SERVER ERROR:", str(e))
            return Response({"error": str(e)}, status=500)

# 2️⃣ Academic Info
class AcademicView(APIView):

    def post(self, request):

        student_id = request.data.get("student")

        if not student_id:
            return Response({"message": "Student ID required"}, status=400)

        try:
            student = Student.objects.get(id=student_id)
        except Student.DoesNotExist:
            return Response({"message": "Invalid student"}, status=400)

        if AcademicInfo.objects.filter(student=student).exists():
            return Response({"message": "Academic info already exists"}, status=400)

        data = request.data.copy()
        data.pop("student", None)

        serializer = AcademicSerializer(data=data)

        if serializer.is_valid():
            serializer.save(student=student)
            return Response(serializer.data, status=201)

        return Response(serializer.errors, status=400)


# 3️⃣ Course Interest
class CourseInterestView(APIView):

    def post(self, request):

        student_id = request.data.get("student")

        if not student_id:
            return Response({"message": "Student ID required"}, status=400)

        try:
            student = Student.objects.get(id=student_id)
        except Student.DoesNotExist:
            return Response({"message": "Invalid student"}, status=400)

        if CourseInterest.objects.filter(student=student).exists():
            return Response({"message": "Course interest already exists"}, status=400)

        data = request.data.copy()
        data.pop("student", None)

        serializer = CourseInterestSerializer(data=data)

        if serializer.is_valid():
            serializer.save(student=student)
            return Response(serializer.data, status=201)

        return Response(serializer.errors, status=400)


# 4️⃣ Future Plans
class FuturePlansView(APIView):

    def post(self, request):

        student_id = request.data.get("student")

        if not student_id:
            return Response({"message": "Student ID required"}, status=400)

        try:
            student = Student.objects.get(id=student_id)
        except Student.DoesNotExist:
            return Response({"message": "Invalid student"}, status=400)

        if FuturePlans.objects.filter(student=student).exists():
            return Response({"message": "Future plans already exist"}, status=400)

        data = request.data.copy()
        data.pop("student", None)

        serializer = FuturePlansSerializer(data=data)

        if serializer.is_valid():
            serializer.save(student=student)
            return Response(serializer.data, status=201)

        return Response(serializer.errors, status=400)


# 5️⃣ Additional Info
class AdditionalInfoView(APIView):

    def post(self, request):

        student_id = request.data.get("student")

        if not student_id:
            return Response({"message": "Student ID required"}, status=400)

        try:
            student = Student.objects.get(id=student_id)
        except Student.DoesNotExist:
            return Response({"message": "Invalid student"}, status=400)

        if AdditionalInfo.objects.filter(student=student).exists():
            return Response({"message": "Additional info already exists"}, status=400)

        data = request.data.copy()
        data.pop("student", None)

        serializer = AdditionalInfoSerializer(data=data)

        if serializer.is_valid():
            serializer.save(student=student)
            return Response(serializer.data, status=201)

        return Response(serializer.errors, status=400)


# 6️⃣ Admin Students List with Filters + Pagination
class AdminStudentsView(APIView):

    def get(self, request):

        students = Student.objects.all()

        search = request.GET.get("search")
        full_name = request.GET.get("full_name")
        mobile = request.GET.get("mobile")
        department = request.GET.get("department")
        year_of_study = request.GET.get("year_of_study")
        career_goal = request.GET.get("career_goal")
        plan_after_graduation = request.GET.get("plan_after_graduation")

        data = []

        for student in students:

            academic = AcademicInfo.objects.filter(student=student).first()
            future = FuturePlans.objects.filter(student=student).first()
            additional = AdditionalInfo.objects.filter(student=student).first()

            if search:
                if not (
                    search.lower() in student.full_name.lower()
                    or search.lower() in (student.email or "").lower()
                    or search.lower() in student.mobile_number
                ):
                    continue

            if full_name and full_name.lower() not in student.full_name.lower():
                continue

            if mobile and mobile not in student.mobile_number:
                continue

            if department and academic and academic.department != department:
                continue

            if year_of_study and academic and academic.year_of_study != year_of_study:
                continue

            if plan_after_graduation and future and future.plan_after_graduation != plan_after_graduation:
                continue

            if career_goal and future and future.career_goal_type != career_goal:
                continue

            data.append({
                "id": student.id,
                "full_name": student.full_name,
                "email": student.email,
                "mobile": student.mobile_number,

                "academic_info": {
                    "course": academic.department if academic else None,
                    "study_year": academic.year_of_study if academic else None,
                    "cgpa": academic.cgpa if academic else None,
                },

                "future_plan": {
                    "plan_after_graduation": future.plan_after_graduation if future else None,
                    "career_goal": future.career_goal_type if future else None,
                    "abroad_interest": future.interested_in_abroad if future else None,
                },

                "additional_info": {
                    "internship_completed": additional.internship_completed if additional else None,
                    "internship_interest": additional.interested_in_internship if additional else None,
                    "certification": additional.has_certifications if additional else None,
                }
            })

        paginator = PageNumberPagination()
        paginator.page_size = 5

        result_page = paginator.paginate_queryset(data, request)

        return paginator.get_paginated_response(result_page)


# 7️⃣ Dashboard Stats
class DashboardStatsView(APIView):

    def get(self, request):

        total_students = Student.objects.count()

        total_colleges = AcademicInfo.objects.values("college_code").distinct().count()

        total_departments = AcademicInfo.objects.values("department").distinct().count()

        return Response({
            "total_students": total_students,
            "total_colleges": total_colleges,
            "total_departments": total_departments
        })


#
import openpyxl
from django.http import HttpResponse
from .models import Student, AcademicInfo, CourseInterest, FuturePlans, AdditionalInfo


def download_students_excel(request):

    workbook = openpyxl.Workbook()
    sheet = workbook.active
    sheet.title = "Students Data"

    headers = [
        "Full Name",
        "Father Name",
        "Email",
        "Mobile",
        "Gender",
        "College Code",
        "Department",
        "Academic Year",
        "Year Of Study",
        "CGPA",
        "Reason For Course",
        "Area Of Interest",
        "Skills To Develop",
        "Plan After Graduation",
        "Interested In Abroad",
        "Preferred Country",
        "Career Goal Type",
        "Internship Completed",
        "Interested In Internship",
        "Has Certifications",
    ]

    sheet.append(headers)

    students = Student.objects.all()

    for s in students:

        academic = AcademicInfo.objects.filter(student=s).first()
        course = CourseInterest.objects.filter(student=s).first()
        future = FuturePlans.objects.filter(student=s).first()
        additional = AdditionalInfo.objects.filter(student=s).first()

        sheet.append([
            s.full_name,
            s.father_name,
            s.email,
            s.mobile_number,
            s.gender,

            academic.college_code if academic else "",
            academic.department if academic else "",
            academic.academic_year if academic else "",
            academic.year_of_study if academic else "",
            academic.cgpa if academic else "",

            ", ".join(course.reason_for_course) if course else "",
            ", ".join(course.area_of_interest) if course else "",
            ", ".join(course.skills_to_develop) if course else "",

            future.plan_after_graduation if future else "",
            future.interested_in_abroad if future else "",
            future.preferred_country if future else "",
            future.career_goal_type if future else "",

            additional.internship_completed if additional else "",
            additional.interested_in_internship if additional else "",
            additional.has_certifications if additional else "",
        ])

    response = HttpResponse(
        content_type="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    )

    response["Content-Disposition"] = "attachment; filename=students_data.xlsx"

    workbook.save(response)

    return response





from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.pagination import PageNumberPagination

from .models import Student, AcademicInfo, CourseInterest, FuturePlans, AdditionalInfo
from .serializers import (
    StudentSerializer,
    AcademicSerializer,
    CourseInterestSerializer,
    FuturePlansSerializer,
    AdditionalInfoSerializer
)


# 1️⃣ Personal Info

class StudentPersonalView(APIView):

    def post(self, request):

        try:
            print("REQUEST DATA:", request.data)

            serializer = StudentSerializer(data=request.data)

            if serializer.is_valid():
                student = serializer.save()
                print("STUDENT CREATED:", student.id)
                return Response({"studentId": student.id}, status=201)

            print("SERIALIZER ERRORS:", serializer.errors)
            return Response(serializer.errors, status=400)

        except Exception as e:
            print("SERVER ERROR:", str(e))
            return Response({"error": str(e)}, status=500)

# 2️⃣ Academic Info
class AcademicView(APIView):

    def post(self, request):

        student_id = request.data.get("student")

        if not student_id:
            return Response({"message": "Student ID required"}, status=400)

        try:
            student = Student.objects.get(id=student_id)
        except Student.DoesNotExist:
            return Response({"message": "Invalid student"}, status=400)

        if AcademicInfo.objects.filter(student=student).exists():
            return Response({"message": "Academic info already exists"}, status=400)

        data = request.data.copy()
        data.pop("student", None)

        serializer = AcademicSerializer(data=data)

        if serializer.is_valid():
            serializer.save(student=student)
            return Response(serializer.data, status=201)

        return Response(serializer.errors, status=400)


# 3️⃣ Course Interest
class CourseInterestView(APIView):

    def post(self, request):

        student_id = request.data.get("student")

        if not student_id:
            return Response({"message": "Student ID required"}, status=400)

        try:
            student = Student.objects.get(id=student_id)
        except Student.DoesNotExist:
            return Response({"message": "Invalid student"}, status=400)

        if CourseInterest.objects.filter(student=student).exists():
            return Response({"message": "Course interest already exists"}, status=400)

        data = request.data.copy()
        data.pop("student", None)

        serializer = CourseInterestSerializer(data=data)

        if serializer.is_valid():
            serializer.save(student=student)
            return Response(serializer.data, status=201)

        return Response(serializer.errors, status=400)


# 4️⃣ Future Plans
class FuturePlansView(APIView):

    def post(self, request):

        student_id = request.data.get("student")

        if not student_id:
            return Response({"message": "Student ID required"}, status=400)

        try:
            student = Student.objects.get(id=student_id)
        except Student.DoesNotExist:
            return Response({"message": "Invalid student"}, status=400)

        if FuturePlans.objects.filter(student=student).exists():
            return Response({"message": "Future plans already exist"}, status=400)

        data = request.data.copy()
        data.pop("student", None)

        serializer = FuturePlansSerializer(data=data)

        if serializer.is_valid():
            serializer.save(student=student)
            return Response(serializer.data, status=201)

        return Response(serializer.errors, status=400)


# 5️⃣ Additional Info
class AdditionalInfoView(APIView):

    def post(self, request):

        student_id = request.data.get("student")

        if not student_id:
            return Response({"message": "Student ID required"}, status=400)

        try:
            student = Student.objects.get(id=student_id)
        except Student.DoesNotExist:
            return Response({"message": "Invalid student"}, status=400)

        if AdditionalInfo.objects.filter(student=student).exists():
            return Response({"message": "Additional info already exists"}, status=400)

        data = request.data.copy()
        data.pop("student", None)

        serializer = AdditionalInfoSerializer(data=data)

        if serializer.is_valid():
            serializer.save(student=student)
            return Response(serializer.data, status=201)

        return Response(serializer.errors, status=400)


# 6️⃣ Admin Students List with Filters + Pagination
class AdminStudentsView(APIView):

    def get(self, request):

        students = Student.objects.all()

        search = request.GET.get("search")
        full_name = request.GET.get("full_name")
        mobile = request.GET.get("mobile")
        department = request.GET.get("department")
        year_of_study = request.GET.get("year_of_study")
        career_goal = request.GET.get("career_goal")
        plan_after_graduation = request.GET.get("plan_after_graduation")

        data = []

        for student in students:

            academic = AcademicInfo.objects.filter(student=student).first()
            future = FuturePlans.objects.filter(student=student).first()
            additional = AdditionalInfo.objects.filter(student=student).first()

            if search:
                if not (
                    search.lower() in student.full_name.lower()
                    or search.lower() in (student.email or "").lower()
                    or search.lower() in student.mobile_number
                ):
                    continue

            if full_name and full_name.lower() not in student.full_name.lower():
                continue

            if mobile and mobile not in student.mobile_number:
                continue

            if department and academic and academic.department != department:
                continue

            if year_of_study and academic and academic.year_of_study != year_of_study:
                continue

            if plan_after_graduation and future and future.plan_after_graduation != plan_after_graduation:
                continue

            if career_goal and future and future.career_goal_type != career_goal:
                continue

            data.append({
                "id": student.id,
                "full_name": student.full_name,
                "email": student.email,
                "mobile": student.mobile_number,

                "academic_info": {
                    "course": academic.department if academic else None,
                    "study_year": academic.year_of_study if academic else None,
                    "cgpa": academic.cgpa if academic else None,
                },

                "future_plan": {
                    "plan_after_graduation": future.plan_after_graduation if future else None,
                    "career_goal": future.career_goal_type if future else None,
                    "abroad_interest": future.interested_in_abroad if future else None,
                },

                "additional_info": {
                    "internship_completed": additional.internship_completed if additional else None,
                    "internship_interest": additional.interested_in_internship if additional else None,
                    "certification": additional.has_certifications if additional else None,
                }
            })

        paginator = PageNumberPagination()
        paginator.page_size = 5

        result_page = paginator.paginate_queryset(data, request)

        return paginator.get_paginated_response(result_page)


# 7️⃣ Dashboard Stats
class DashboardStatsView(APIView):

    def get(self, request):

        total_students = Student.objects.count()

        total_colleges = AcademicInfo.objects.values("college_code").distinct().count()

        total_departments = AcademicInfo.objects.values("department").distinct().count()

        return Response({
            "total_students": total_students,
            "total_colleges": total_colleges,
            "total_departments": total_departments
        })


# 8 excel sheet

import openpyxl
from django.http import HttpResponse
from .models import Student, AcademicInfo, CourseInterest, FuturePlans, AdditionalInfo


def download_students_excel(request):

    workbook = openpyxl.Workbook()
    sheet = workbook.active
    sheet.title = "Students Data"

    headers = [
        "Full Name",
        "Father Name",
        "Email",
        "Mobile",
        "Gender",
        "College Code",
        "Department",
        "Academic Year",
        "Year Of Study",
        "CGPA",
        "Reason For Course",
        "Area Of Interest",
        "Skills To Develop",
        "Plan After Graduation",
        "Interested In Abroad",
        "Preferred Country",
        "Career Goal Type",
        "Internship Completed",
        "Interested In Internship",
        "Has Certifications",
    ]

    sheet.append(headers)

    students = Student.objects.all()

    for s in students:

        academic = AcademicInfo.objects.filter(student=s).first()
        course = CourseInterest.objects.filter(student=s).first()
        future = FuturePlans.objects.filter(student=s).first()
        additional = AdditionalInfo.objects.filter(student=s).first()

        sheet.append([
            s.full_name,
            s.father_name,
            s.email,
            s.mobile_number,
            s.gender,

            academic.college_code if academic else "",
            academic.department if academic else "",
            academic.academic_year if academic else "",
            academic.year_of_study if academic else "",
            academic.cgpa if academic else "",

            ", ".join(course.reason_for_course) if course else "",
            ", ".join(course.area_of_interest) if course else "",
            ", ".join(course.skills_to_develop) if course else "",

            future.plan_after_graduation if future else "",
            future.interested_in_abroad if future else "",
            future.preferred_country if future else "",
            future.career_goal_type if future else "",

            additional.internship_completed if additional else "",
            additional.interested_in_internship if additional else "",
            additional.has_certifications if additional else "",
        ])

    response = HttpResponse(
        content_type="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    )

    response["Content-Disposition"] = "attachment; filename=students_data.xlsx"

    workbook.save(response)

    return response








# views.py

# import requests
# import random
# import time
# from datetime import datetime
# from rest_framework.views import APIView
# from rest_framework.response import Response

# # OTP storage (temporary in memory)
# otp_store = {}
# otp_attempts = {}


# class SendOTPView(APIView):

#     def post(self, request):

#         phone = request.data.get("phone")

#         if not phone:
#             return Response({"message": "Phone required"}, status=400)

#         now = time.time()

#         # Initialize attempt tracking
#         if phone not in otp_attempts:
#             otp_attempts[phone] = {
#                 "count": 0,
#                 "last_sent": 0,
#                 "date": datetime.now().date()
#             }

#         data = otp_attempts[phone]

#         # Reset attempts next day
#         if data["date"] != datetime.now().date():
#             data["count"] = 0
#             data["date"] = datetime.now().date()

#         # Daily OTP limit
#         if data["count"] >= 3:
#             return Response({
#                 "message": "OTP limit reached. Try again tomorrow."
#             }, status=429)

#         # 60 second resend restriction
#         if now - data["last_sent"] < 60:
#             remaining = int(60 - (now - data["last_sent"]))
#             return Response({
#                 "message": f"Please wait {remaining} seconds before requesting OTP again"
#             }, status=429)

#         # Generate OTP
#         # otp = random.randint(100000, 999999)
#         # print("OTP:", otp)
#         # Store OTP
#         otp_store[phone] = otp

#         data["count"] += 1
#         data["last_sent"] = now

#         # IMPORTANT: Must match DLT template EXACTLY
#         # message = f"Dear Client your code is {otp},Thank you for visiting our website for testing {otp} for SMS Service"
#         message = f"Welcome to JustKlick. Your OTP for student registration is {otp}. Valid for 10 minutes. Do not share this OTP with anyone."
#         # SMS API parameters
#         params = {
#             "key": "5a560fe73df33",
#             "type": "text",
#             "contacts": f"91{phone}",
#             "senderid": "WEBETA",
#             "peid": "1201166400223088666",
#             "templateid": "1607100000000376041",
#             "msg": message
#         }

#         # Send SMS
#         response = requests.get(
#             "https://softsms.in/app/smsapi/index.php",
#             params=params
#         )

#         print("SMS RESPONSE:", response.text)

#         return Response({
#             "message": "OTP sent successfully",
#             "remaining_today": 3 - data["count"]
#         })


# class VerifyOTPView(APIView):

#     def post(self, request):

#         phone = request.data.get("phone")
#         entered_otp = request.data.get("otp")

#         real_otp = otp_store.get(phone)

#         if real_otp and str(real_otp) == str(entered_otp):

#             del otp_store[phone]

#             return Response({
#                 "status": "success",
#                 "message": "OTP verified"
#             })

#         return Response({
#             "status": "error",
#             "message": "Invalid OTP"
#         }, status=400)

# import requests
# import random
# import time
# from datetime import datetime
# from rest_framework.views import APIView
# from rest_framework.response import Response

# # Temporary OTP storage
# otp_store = {}
# otp_attempts = {}

# class SendOTPView(APIView):

#     def post(self, request):

#         phone = request.data.get("phone")

#         if not phone:
#             return Response({"message": "Phone required"}, status=400)

#         now = time.time()

#         if phone not in otp_attempts:
#             otp_attempts[phone] = {
#                 "count": 0,
#                 "last_sent": 0,
#                 "date": datetime.now().date()
#             }

#         data = otp_attempts[phone]

#         if data["date"] != datetime.now().date():
#             data["count"] = 0
#             data["date"] = datetime.now().date()

#         if data["count"] >= 3:
#             return Response({"message": "OTP limit reached"}, status=429)

#         if now - data["last_sent"] < 60:
#             remaining = int(60 - (now - data["last_sent"]))
#             return Response({"message": f"Wait {remaining} seconds"}, status=429)

#         otp = random.randint(100000, 999999)
#         print("OTP:", otp)

#         otp_store[phone] = otp
#         data["count"] += 1
#         data["last_sent"] = now

#         # message = f"Welcome to JustKlick. Your OTP for student registration is {otp}. Valid for 10 minutes. Do not share this OTP with anyone."
#         message = f"Welcome to JustKlick. Your OTP for student registration is {otp}. Valid for 10 minutes. Do not share this OTP with anyone."
#         params = {
#             "key": "69ba30c08c968",
#             "type": "text",
#             "contacts": f"91{phone}",
#             "senderid": "JKLICK",
#             "peid": "1201166400223088666",
#             "templateid": "1607100000000376041",
#             "msg": message
#         }

#         response = requests.get(
#             "https://softsms.in/app/smsapi/index.php",
#             params=params
#         )

#         print("SMS RESPONSE:", response.text)

#         return Response({"message": "OTP sent successfully"})


# class VerifyOTPView(APIView):

#     def post(self, request):

#         phone = request.data.get("phone")
#         otp = request.data.get("otp")

#         real_otp = otp_store.get(phone)

#         if real_otp and str(real_otp) == str(otp):
#             del otp_store[phone]
#             return Response({"status": "success", "message": "OTP verified"})

#         return Response({"status": "error", "message": "Invalid OTP"}, status=400)





# import requests
# import random
# import time
# from datetime import datetime
# from urllib.parse import quote
# from rest_framework.views import APIView
# from rest_framework.response import Response


# # Temporary OTP storage (memory)
# otp_store = {}
# otp_attempts = {}


# class SendOTPView(APIView):

#     def post(self, request):

#         phone = request.data.get("phone")

#         if not phone:
#             return Response({"message": "Phone required"}, status=400)

#         now = time.time()

#         # Initialize attempt tracking
#         if phone not in otp_attempts:
#             otp_attempts[phone] = {
#                 "count": 0,
#                 "last_sent": 0,
#                 "date": datetime.now().date()
#             }

#         data = otp_attempts[phone]

#         # Reset attempts next day
#         if data["date"] != datetime.now().date():
#             data["count"] = 0
#             data["date"] = datetime.now().date()

#         # Daily limit
#         if data["count"] >= 3:
#             return Response({"message": "OTP limit reached"}, status=429)

#         # 60 second restriction
#         if now - data["last_sent"] < 60:
#             remaining = int(60 - (now - data["last_sent"]))
#             return Response({"message": f"Wait {remaining} seconds"}, status=429)

#         # Generate OTP
#         otp = random.randint(100000, 999999)
#         print("OTP:", otp)

#         # Store OTP
#         otp_store[phone] = otp

#         data["count"] += 1
#         data["last_sent"] = now

#         # Message must match template exactly
#         # message = quote(
#         #     f"Welcome to JustKlick. Your OTP for student registration is {otp}. Valid for 10 minutes. Do not share this OTP with anyone.sms"
#         # )
#         message = quote(
#     f"Welcome to JustKlick. Your OTP for student registration is {otp}. Valid for 10 minutes. Do not share this OTP with anyone. sms"
#         )

#         params = {
#             "key": "69ba30c08c968",
#             "type": "text",
#             "contacts": f"91{phone}",
#             "senderid": "JKLICK",
#             "peid": "1201166400223088666",
#             "templateid": "1607100000000376041",
#             "msg": message
#         }

#         response = requests.get(
#             "https://softsms.in/app/smsapi/index.php",
#             params=params
#         )

#         print("SMS RESPONSE:", response.text)

#         return Response({
#             "message": "OTP sent successfully"
#         })


# class VerifyOTPView(APIView):

#     def post(self, request):

#         phone = request.data.get("phone")
#         entered_otp = request.data.get("otp")

#         real_otp = otp_store.get(phone)

#         if real_otp and str(real_otp) == str(entered_otp):

#             del otp_store[phone]

#             return Response({
#                 "status": "success",
#                 "message": "OTP verified"
#             })

#         return Response({
#             "status": "error",
#             "message": "Invalid OTP"
#         }, status=400)


# import requests
# import random
# import time
# from datetime import datetime
# from urllib.parse import quote
# from rest_framework.views import APIView
# from rest_framework.response import Response


# # Temporary OTP storage (memory)
# otp_store = {}
# otp_attempts = {}


# class SendOTPView(APIView):

#     def post(self, request):

#         phone = request.data.get("phone")

#         if not phone:
#             return Response({"message": "Phone required"}, status=400)

#         now = time.time()

#         # Initialize attempt tracking
#         if phone not in otp_attempts:
#             otp_attempts[phone] = {
#                 "count": 0,
#                 "last_sent": 0,
#                 "date": datetime.now().date()
#             }

#         data = otp_attempts[phone]

#         # Reset attempts next day
#         if data["date"] != datetime.now().date():
#             data["count"] = 0
#             data["date"] = datetime.now().date()

#         # Daily limit
#         if data["count"] >= 3:
#             return Response({"message": "OTP limit reached"}, status=429)

#         # 60 second restriction
#         if now - data["last_sent"] < 60:
#             remaining = int(60 - (now - data["last_sent"]))
#             return Response({"message": f"Wait {remaining} seconds"}, status=429)

#         # Generate OTP
#         otp = random.randint(100000, 999999)
#         print("OTP:", otp)

#         # Store OTP
#         otp_store[phone] = otp
#         data["count"] += 1
#         data["last_sent"] = now

#         # Message must match template exactly
#         message = quote(
#             f"Welcome to JustKlick. Your OTP for student registration is {otp}. Valid for 10 minutes. Do not share this OTP with anyone. sms"
#         )

#         params = {
#             "key": "69ba30c08c968",
#             "type": "text",
#             "contacts": f"91{phone}",
#             "senderid": "JKLICK",
#             "peid": "1201166400223088666",
#             "templateid": "1607100000000376041",
#             "msg": message
#         }

#         response = requests.get(
#             "https://softsms.in/app/smsapi/index.php",
#             params=params
#         )

#         print("SMS RESPONSE:", response.text)

#         return Response({
#             "message": "OTP sent successfully"
#         })


# class VerifyOTPView(APIView):

#     def post(self, request):

#         phone = request.data.get("phone")
#         entered_otp = request.data.get("otp")

#         real_otp = otp_store.get(phone)

#         if real_otp and str(real_otp) == str(entered_otp):

#             del otp_store[phone]

#             return Response({
#                 "status": "success",
#                 "message": "OTP verified"
#             })

#         return Response({
#             "status": "error",
#             "message": "Invalid OTP"
#         }, status=400)



import requests
import random
import time
from datetime import datetime
from rest_framework.views import APIView
from rest_framework.response import Response


# Temporary storage (memory)
otp_store = {}
otp_attempts = {}


class SendOTPView(APIView):

    def post(self, request):

        phone = request.data.get("phone")

        if not phone:
            return Response({"message": "Phone required"}, status=400)

        print("PHONE:", phone)

        now = time.time()

        # initialize attempts
        if phone not in otp_attempts:
            otp_attempts[phone] = {
                "count": 0,
                "last_sent": 0,
                "date": datetime.now().date()
            }

        data = otp_attempts[phone]

        # reset next day
        if data["date"] != datetime.now().date():
            data["count"] = 0
            data["date"] = datetime.now().date()

        # daily limit
        if data["count"] >= 3:
            return Response({"message": "OTP limit reached"}, status=429)

        # 60 second delay
        if now - data["last_sent"] < 60:
            remaining = int(60 - (now - data["last_sent"]))
            return Response({"message": f"Wait {remaining} seconds"}, status=429)

        # generate OTP
        otp = random.randint(100000, 999999)
        print("OTP:", otp)

        otp_store[phone] = otp

        data["count"] += 1
        data["last_sent"] = now

        # message must match DLT template exactly
        message = f"""Welcome to JustKlick. Your OTP for student registration is 
{otp}
. Valid for 10 minutes. Do not share this OTP with anyone. sms"""

        params = {
            "key": "69ba30c08c968",
            "type": "text",
            "contacts": f"91{phone}",
            "senderid": "JKLICK",
            "peid": "1201166400223088666",
            "templateid": "1607100000000376041",
            "msg": message
        }

        url = "https://softsms.in/app/smsapi/index.php"

        response = requests.get(url, params=params)

        print("SMS URL:", response.url)
        print("SMS RESPONSE:", response.text)

        return Response({
            "message": "OTP sent successfully"
        })


class VerifyOTPView(APIView):

    def post(self, request):

        phone = request.data.get("phone")
        entered_otp = request.data.get("otp")

        if not phone or not entered_otp:
            return Response({"message": "Phone and OTP required"}, status=400)

        real_otp = otp_store.get(phone)

        if real_otp and str(real_otp) == str(entered_otp):

            del otp_store[phone]

            return Response({
                "status": "success",
                "message": "OTP verified"
            })

        return Response({
            "status": "error",
            "message": "Invalid OTP"
        }, status=400)
