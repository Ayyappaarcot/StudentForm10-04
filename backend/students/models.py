

from django.db import models


# ===============================
# Student Personal Information
# ===============================
class Student(models.Model):

    full_name = models.CharField(max_length=255)

    father_name = models.CharField(max_length=255)

    email = models.EmailField(
        null=True,
        blank=True
    )

    # Prevent duplicate registrations
    mobile_number = models.CharField(
        max_length=15,
        unique=True
    )

    gender = models.CharField(max_length=10)

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.full_name


# ===============================
# Academic Information
# ===============================
class AcademicInfo(models.Model):

    student = models.OneToOneField(
        Student,
        on_delete=models.CASCADE
    )

    college_name = models.CharField(max_length=100)

    department = models.CharField(max_length=100)

    academic_year = models.CharField(max_length=20)

    year_of_study = models.CharField(max_length=10)

    cgpa = models.CharField(max_length=20)
    def __str__(self):
        return f"{self.student.full_name} - Academic Info"


# ===============================
# Course Interest Section
# ===============================
class CourseInterest(models.Model):

    student = models.OneToOneField(
        Student,
        on_delete=models.CASCADE
    )

    reason_for_course = models.JSONField(default=list)

    area_of_interest = models.JSONField(default=list)

    skills_to_develop = models.JSONField(default=list)

    def __str__(self):
        return f"{self.student.full_name} - Course Interest"


# ===============================
# Future Plans Section
# ===============================
class FuturePlans(models.Model):

    student = models.OneToOneField(
        Student,
        on_delete=models.CASCADE
    )

    # Example:
    # MBA / Job in India / Job Abroad / Competitive Exams
    plan_after_graduation = models.CharField(max_length=100)

    # Example:
    # Delhi / UK / Seoul / Groups / Others typed value
    plan_after_graduation_detail = models.CharField(
        max_length=150,
        null=True,
        blank=True
    )

    
    career_goal_type = models.CharField(max_length=100)

    def __str__(self):
        return f"{self.student.full_name} - Future Plans"


# ===============================
# Additional Information Section
# ===============================
class AdditionalInfo(models.Model):

    student = models.OneToOneField(
        Student,
        on_delete=models.CASCADE
    )

    internship_completed = models.BooleanField(default=False)

    interested_in_internship = models.BooleanField(default=True)

    has_certifications = models.BooleanField(default=False)

    # NEW FIELD (from frontend dropdown)
    internship_course = models.CharField(
        max_length=100,
        null=True,
        blank=True
    )

    def __str__(self):
        return f"{self.student.full_name} - Additional Info"


# ===============================
# Mobile OTP Storage
# ===============================
class MobileOTP(models.Model):

    mobile_number = models.CharField(max_length=15)

    otp = models.CharField(max_length=6)

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.mobile_number} - {self.otp}"