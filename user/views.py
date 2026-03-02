from django.shortcuts import render,redirect
from django.http import HttpRequest
from django.contrib.auth.forms import AuthenticationForm
from django.contrib.auth import login, logout
from django.contrib.auth.decorators import login_required


from .forms import RegisterForm
from app.decotaters import login_not_required

@login_not_required()
def register_view(request: HttpRequest):
    if request.method == 'POST':
        form = RegisterForm(data=request.POST)
        if form.is_valid():
            form.save()
            return redirect('login')
        
    else:
        form = RegisterForm()

    context = {
        'form': form
    }


    return render(request, 'auth/register.html', context)

@login_not_required()
def login_view(request: HttpRequest):
    if request.method == 'POST':
        form = AuthenticationForm(data=request.POST)
        if form.is_valid():
            user = form.get_user()
            login(request,user)
            return redirect('home')
        
    else:
        form = AuthenticationForm()

    context = {
        'form': form
    }

    return render(request,'auth/login.html',context)

@login_required
def logout_view(request):
    logout(request)
    return redirect('home')
    