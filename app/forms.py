from django import forms 

from .models import Car, Category


class CategoryForm(forms.ModelForm):
    class Meta():
        model = Category
        fields = '__all__'


class CarForm(forms.ModelForm):
    class Meta():
        model = Car
        fields = '__all__'


