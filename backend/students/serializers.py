from rest_framework import serializers
from .models import Student, AcademicInfo, CourseInterest, FuturePlans, AdditionalInfo

# 1️⃣ Personal Info
class StudentSerializer(serializers.ModelSerializer):
    email = serializers.EmailField(required=False, allow_null=True, allow_blank=True)
    class Meta:
        model = Student
        fields = "__all__"


# 2️⃣ Academic Info
class AcademicSerializer(serializers.ModelSerializer):
    student = serializers.PrimaryKeyRelatedField(read_only=True) 
    class Meta:
        model = AcademicInfo
        fields = "__all__"


# 3️⃣ Course Interest
class CourseInterestSerializer(serializers.ModelSerializer):
     student = serializers.PrimaryKeyRelatedField(read_only=True) 
     class Meta:
        model = CourseInterest
        fields = "__all__"


# 4️⃣ Future Plans
class FuturePlansSerializer(serializers.ModelSerializer):
     student = serializers.PrimaryKeyRelatedField(read_only=True) 
     class Meta:
        model = FuturePlans
        fields = "__all__"


# 5️⃣ Additional Info
class AdditionalInfoSerializer(serializers.ModelSerializer):
     student = serializers.PrimaryKeyRelatedField(read_only=True) 
     class Meta:
        model = AdditionalInfo
        fields = "__all__"