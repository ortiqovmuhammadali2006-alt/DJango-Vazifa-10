from django.urls import path
from .views import *


urlpatterns = [
    path('',home, name='home'),
    path('car-detail/<int:pk>/',car_detail, name='car_detail'),
    path('category-create/',create_category,name='create_category'),
    path('car-create/',create_car,name='create_car'),
    path('category-update/<int:pk>/', update_category, name='update_category'),
    path('car-update/<int:pk>/', update_car, name='update_car'),
    path('category-delete/<int:pk>/',delete_category, name='delete_category'),
    path('car-delete/<int:pk>/', delete_car, name='car_delete')

]