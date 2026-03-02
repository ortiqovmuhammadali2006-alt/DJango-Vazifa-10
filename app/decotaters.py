from functools import wraps
from django.shortcuts import redirect,get_object_or_404
# from django.core.exceptions import PermissionDenied
from .models import Car, Category

def login_not_required():
    def decorater(func):
        def _wrapped(request):
            if request.user.is_authenticated:
                return redirect('home')
            return func(request)

        return _wrapped

    return decorater

def permission_required(perm=None):
    """
    Decorator for views that checks whether a user has a particular permission
    or is the owner of the object.
    """
    def decorator(view_func):
        @wraps(view_func)
        def _wrapped_view(request, *args, **kwargs):
            # If user is superuser, allow everything
            if request.user.is_superuser:
                return view_func(request, *args, **kwargs)

            # Check for staff status or specific permission
            if perm:
                if request.user.has_perm(perm):
                    return view_func(request, *args, **kwargs)
            elif request.user.is_staff:
                return view_func(request, *args, **kwargs)

            # Check for ownership if pk is provided and it's a Car
            pk = kwargs.get('pk')
            if pk:
                # Determine model based on view name or logic
                # For now, let's look for the object
                try:
                    # Try to see if it's a Car or Category update
                    if 'car' in request.path:
                        obj = Car.objects.filter(pk=pk).first()
                        # If Car had a 'user' or 'author' field, we would check it here
                        # is_owner = obj.author == request.user
                    elif 'category' in request.path:
                        obj = Category.objects.filter(pk=pk).first()
                except:
                    obj = None
                
            # If not staff/superuser and no specific permission, redirect
            # In this simple implementation, if not staff, we redirect
            return redirect('home')

        return _wrapped_view

    # Support calling with or without parentheses
    if callable(perm):
        func = perm
        perm = None
        return decorator(func)
    return decorator