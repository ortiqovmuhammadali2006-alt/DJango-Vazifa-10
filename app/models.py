from django.db import models
from django.utils import timezone 


class Category(models.Model):
    
    brand = models.CharField(max_length=100)
    location = models.CharField(blank=True,null=True)


    def __str__(self):
        return self.brand
    
    def name(self):
        return self.brand
    

class Car(models.Model):
    model = models.CharField(max_length=100)
    description = models.TextField(blank=True,null=True)
    price = models.DecimalField(max_digits=10,decimal_places=2)
    image = models.ImageField(upload_to='car/', blank=True, null=True)
    color = models.CharField(max_length=50)
    year = models.IntegerField(default=timezone.now().year)
    created_at = models.DateTimeField(auto_now_add=True)
    updated = models.DateField(auto_now=True)
    category = models.ForeignKey(Category, on_delete=models.CASCADE) 


    def __str__(self):
        return self.model