

# from django.urls import path
# from .views import (
#     StudentPersonalView,
#     AcademicView,
#     CourseInterestView,
#     FuturePlansView,
#     AdditionalInfoView,
#     AdminStudentsView,
#     DashboardStatsView,
#     download_students_excel,
# )

# urlpatterns = [

#     path("personal/", StudentPersonalView.as_view()),
#     path("academic/", AcademicView.as_view()),
#     path("course-interest/", CourseInterestView.as_view()),
#     path("future-plans/", FuturePlansView.as_view()),
#     path("additional/", AdditionalInfoView.as_view()),

#     path("admin/students/", AdminStudentsView.as_view()),
#     path("dashboard/", DashboardStatsView.as_view()),
#      path("download-excel/", download_students_excel),
# ]




from django.urls import path
from .views import (
    StudentPersonalView,
    AcademicView,
    CourseInterestView,
    FuturePlansView,
    AdditionalInfoView,
    AdminStudentsView,
    DashboardStatsView,
    download_students_excel,
     SendOTPView,
     VerifyOTPView
    
)

urlpatterns = [

    path("personal/", StudentPersonalView.as_view()),
    path("academic/", AcademicView.as_view()),
    path("course-interest/", CourseInterestView.as_view()),
    path("future-plans/", FuturePlansView.as_view()),
    path("additional/", AdditionalInfoView.as_view()),

    path("admin/students/", AdminStudentsView.as_view()),
    path("dashboard/", DashboardStatsView.as_view()),
     path("download-excel/", download_students_excel),
     path("send-otp/", SendOTPView.as_view()),
     path("verify-otp/", VerifyOTPView.as_view()),
]