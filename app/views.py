from django.shortcuts import render,redirect,get_object_or_404
from django.http import HttpRequest
from django.utils import timezone

from .models import Car, Category
from .forms import CategoryForm, CarForm

def home(request: HttpRequest):

    cars = Car.objects.all()

    context = {
        'title': 'Auto-Service',
        'cars': cars,
        'year': timezone.now().year
    }

    return render(request,'index.html',context)


#=============================DETEAIL==================================
def car_detail(request, pk):
    car = Car.objects.get(pk=pk)

    context = {
        'title': f'{car.model}',
        'car': car

    }


    return render(request,'car_detail.html',context)


#=================================CREATE====================================

def create_category(request: HttpRequest):
    if request.method == 'POST':
        form = CategoryForm(data=request.POST, files=request.FILES)
        if form.is_valid():
            form.save()
            print(form)
            return redirect('home')


    else:
        form = CategoryForm()

    context = {
        'title': 'Create-Category',
        'form': form,
        'year': timezone.now().year
    }


    return render(request, 'category_form.html', context)


def create_car(request: HttpRequest):
    if request.method == 'POST':
        form = CarForm(data=request.POST, files=request.FILES)
        if form.is_valid():
            form.save()
            return redirect('home')

    else:
        form = CarForm()

    

    context = {
        'title': 'Create-Car',
        'form': form,
        'year': timezone.now().year
    }


    return render(request,'car_form.html', context)

#===================================UPDATE=====================================

def update_category(request: HttpRequest, pk):
    category = Category.objects.get(pk=pk)
    if request.method == 'POST':
        form = CategoryForm(data=request.POST, files=request.FILES, instance=category)
        if form.is_valid():
            form.save()
            # return redirect('detail')

    else:
        form = CategoryForm(instance=category)

    context = {
        'title': 'Update-Category',
        'form': form
    }

    return render(request, 'category_form.html', context)


def update_car(request: HttpRequest, pk):
    car = get_object_or_404(Car, pk=pk)
    if request.method == 'POST':
        form = CarForm(data=request.POST, files=request.FILES, instance=car)
        if form.is_valid():
            form.save()
            return redirect('car_detail',car.pk)
        
    else:
        form = CarForm(instance=car)

    context = {
        'title': 'Update-Car',
        'form': form
    }

    return render(request, 'car_form.html', context)


#============================DELETE========================================

def delete_category(request: HttpRequest, pk):
    category = Category.objects.get(pk=pk)
    if request.method == 'POST':
        category.delete()
        return redirect('home')
    

    context = {
        'title': 'Delete-Category',
        'category': category
    }

    return render(request, 'delete.html', context)


def delete_car(request: HttpRequest, pk):
    car = Car.objects.get(pk=pk)
    if request.method == 'POST':
        car.delete()
        return redirect('home')
    

    context = {
        'title': 'Delete-car',
        'car': car
    }

    return render(request, 'delete.html', context)


