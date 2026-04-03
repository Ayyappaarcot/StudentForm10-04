from django.db import models


class Student(models.Model):
    full_name = models.CharField(max_length=255)
    father_name = models.CharField(max_length=255)
    email = models.EmailField(null=True, blank=True)
    mobile_number = models.CharField(max_length=15)
    gender = models.CharField(max_length=10)

    created_at = models.DateTimeField(auto_now_add=True)


class AcademicInfo(models.Model):
    student = models.OneToOneField(Student, on_delete=models.CASCADE)

    college_Name = models.CharField(max_length=50)
    department = models.CharField(max_length=100)
    academic_year = models.CharField(max_length=20)
    year_of_study = models.CharField(max_length=10)
    cgpa = models.FloatField()


class CourseInterest(models.Model):
    student = models.OneToOneField(Student, on_delete=models.CASCADE)

    reason_for_course = models.JSONField(default=list)
    area_of_interest = models.JSONField(default=list)
    skills_to_develop = models.JSONField(default=list)


class FuturePlans(models.Model):
    student = models.OneToOneField(Student, on_delete=models.CASCADE)
    plan_after_graduation = models.CharField(max_length=50)
    interested_in_abroad = models.BooleanField(default=False)
    preferred_country = models.CharField(max_length=100, null=True, blank=True)
    career_goal_type = models.CharField(max_length=100)


class AdditionalInfo(models.Model):
    student = models.OneToOneField(Student, on_delete=models.CASCADE)

    internship_completed = models.BooleanField(default=False)
    interested_in_internship = models.BooleanField(default=True)
    has_certifications = models.BooleanField(default=False)

# MobileOTP

class MobileOTP(models.Model):
    mobile_number = models.CharField(max_length=15)
    otp = models.CharField(max_length=6)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.mobile_number} - {self.otp}"