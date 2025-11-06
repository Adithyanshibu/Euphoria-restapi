# api/urls.py
from django.urls import path
from .views import all_data, product_detail

urlpatterns = [
    path('all-data/', all_data),
    path('products/<int:pk>/', product_detail),
]
