
# from django.contrib import admin
# admin.site.site_header = "Super Admin Portal"
# admin.site.site_title = "Super Admin"
# admin.site.index_title = "Welcome to Super Admin Dashboard"

# from .models import (
#     Student,
#     AcademicInfo,
#     CourseInterest,
#     FuturePlans,
#     AdditionalInfo,
#     MobileOTP
# )


# @admin.register(Student)
# class StudentAdmin(admin.ModelAdmin):
#     list_display = (
#         "id",
#         "full_name",
#         "email",
#         "mobile_number",
#         "gender",
#         "created_at",
#     )
#     search_fields = ("full_name", "email", "mobile_number")
#     list_filter = ("gender",)
#     ordering = ("-created_at",)


# @admin.register(AcademicInfo)
# class AcademicInfoAdmin(admin.ModelAdmin):
#     list_display = (
#         "id",
#         "student",
#         "college_Name",
#         "department",
#         "academic_year",
#         "year_of_study",
#         "cgpa",
#     )
#     search_fields = ("student__full_name", "college_Name", "department")
#     list_filter = ("department", "academic_year")


# @admin.register(CourseInterest)
# class CourseInterestAdmin(admin.ModelAdmin):
#     list_display = (
#         "id",
#         "student",
#     )
#     search_fields = ("student__full_name",)


# @admin.register(FuturePlans)
# class FuturePlansAdmin(admin.ModelAdmin):
#     list_display = (
#         "id",
#         "student",
#         "plan_after_graduation",
#         "interested_in_abroad",
#         "career_goal_type",
#     )
#     list_filter = (
#         "plan_after_graduation",
#         "interested_in_abroad",
#     )
#     search_fields = ("student__full_name",)


# @admin.register(AdditionalInfo)
# class AdditionalInfoAdmin(admin.ModelAdmin):
#     list_display = (
#         "id",
#         "student",
#         "internship_completed",
#         "interested_in_internship",
#         "has_certifications",
#     )
#     list_filter = (
#         "internship_completed",
#         "interested_in_internship",
#         "has_certifications",
#     )
#     search_fields = ("student__full_name",)

# @admin.register(MobileOTP)
# class MobileOTPAdmin(admin.ModelAdmin):

#     list_display = (
#         "id",
#         "mobile_number",
#         "otp",
#         "created_at",
#     )

#     search_fields = (
#         "mobile_number",
#         "otp",
#     )

#     list_filter = (
#         "created_at",
#     )

#     ordering = ("-created_at",)

from django.contrib import admin
from django.utils.html import format_html

from .models import (
    Student,
    AcademicInfo,
    CourseInterest,
    FuturePlans,
    AdditionalInfo,
    MobileOTP
)


# ===============================
# ADMIN SITE HEADER SETTINGS
# ===============================

admin.site.site_header = "Super Admin Portal"
admin.site.site_title = "Super Admin"
admin.site.index_title = "Welcome to Super Admin Dashboard"


# ===============================
# STUDENT ADMIN
# ===============================

@admin.register(Student)
class StudentAdmin(admin.ModelAdmin):

    list_display = (
        "id",
        "full_name",
        "father_name",
        "email",
        "mobile_number",
        "gender",
        "created_at_display",
    )

    search_fields = (
        "full_name",
        "father_name",
        "email",
        "mobile_number",
    )

    list_filter = (
        "gender",
        "created_at",
    )

    ordering = ("-created_at",)

    list_per_page = 25

    readonly_fields = (
        "id",
        "created_at",
    )

    def created_at_display(self, obj):
        return obj.created_at.strftime("%Y-%m-%d %H:%M")

    created_at_display.short_description = "Registered On"
    created_at_display.admin_order_field = "created_at"


# ===============================
# ACADEMIC INFO ADMIN
# ===============================

@admin.register(AcademicInfo)
class AcademicInfoAdmin(admin.ModelAdmin):

    list_display = (
        "id",
        "student",
        "college_name",
        "department",
        "academic_year",
        "year_of_study",
        "cgpa_display",
    )

    search_fields = (
        "student__full_name",
        "college_name",
        "department",
    )

    list_filter = (
        "department",
        "academic_year",
        "year_of_study",
    )

    ordering = ("student__full_name",)

    def cgpa_display(self, obj):

        cgpa = float(obj.cgpa)

        if cgpa >= 9:
            color = "green"
        elif cgpa >= 7:
            color = "blue"
        elif cgpa >= 5:
            color = "orange"
        else:
            color = "red"

        return format_html(
            '<span style="color:{}; font-weight:bold;">{}</span>',
            color,
            f"{cgpa:.2f}"
        )

    cgpa_display.short_description = "CGPA"


# ===============================
# COURSE INTEREST ADMIN
# ===============================

@admin.register(CourseInterest)
class CourseInterestAdmin(admin.ModelAdmin):

    list_display = (
        "id",
        "student",
        "reason_for_course",
        "area_of_interest",
        "skills_to_develop",
    )

    search_fields = (
        "student__full_name",
    )

    ordering = ("student__full_name",)


# ===============================
# FUTURE PLANS ADMIN
# ===============================

@admin.register(FuturePlans)
class FuturePlansAdmin(admin.ModelAdmin):

    list_display = (
        "id",
        "student",
        "plan_after_graduation",
        "plan_after_graduation_detail",
        "career_goal_type",
    )

    list_filter = (
        "plan_after_graduation",
        "career_goal_type",
    )

    search_fields = (
        "student__full_name",
        "plan_after_graduation_detail",
    )

    ordering = ("student__full_name",)


# ===============================
# ADDITIONAL INFO ADMIN
# ===============================

@admin.register(AdditionalInfo)
class AdditionalInfoAdmin(admin.ModelAdmin):

    list_display = (
        "id",
        "student",
        "internship_completed",
        "interested_in_internship",
        "internship_course",
        "has_certifications",
    )

    list_filter = (
        "internship_completed",
        "interested_in_internship",
        "has_certifications",
    )

    search_fields = (
        "student__full_name",
        "internship_course",
    )

    ordering = ("student__full_name",)


# ===============================
# MOBILE OTP ADMIN
# ===============================

@admin.register(MobileOTP)
class MobileOTPAdmin(admin.ModelAdmin):

    list_display = (
        "id",
        "mobile_number",
        "otp",
        "created_at",
    )

    search_fields = (
        "mobile_number",
        "otp",
    )

    list_filter = (
        "created_at",
    )

    ordering = ("-created_at",)