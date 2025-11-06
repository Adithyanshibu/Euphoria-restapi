# api/views.py
from rest_framework.decorators import api_view
from rest_framework.response import Response
from .models import Todo, Category, NewArrival,CategoryforMen,CategoryforWomen,Brand,Product,Review,StarRatingImageSet
from .serializers import (TodoSerializer, CategorySerializer, NewArrivalSerializer,CategoryforMenSerializer,CategoryforWomenSerializer,
                        BrandSerializer,ProductSerializer,ReviewSerializer,StarRatingImageSetSerializer)
from rest_framework import status
from django.shortcuts import get_object_or_404

@api_view(['GET'])
def all_data(request):
    todos = TodoSerializer(Todo.objects.all(), many=True).data
    categorys = CategorySerializer(Category.objects.all(), many=True).data
    new_arrivals = NewArrivalSerializer(NewArrival.objects.all(), many=True).data
    men_categories = CategoryforMenSerializer(CategoryforMen.objects.all(), many=True).data
    women_categories = CategoryforWomenSerializer(CategoryforWomen.objects.all(), many=True).data
    brands = BrandSerializer(Brand.objects.all(), many=True).data
    product = ProductSerializer(Product.objects.all(), many=True).data
    review = ReviewSerializer(Review.objects.all(), many=True).data
    starratingimageset = StarRatingImageSetSerializer(StarRatingImageSet.objects.all(), many=True).data

    return Response({
        'todos': todos,
        'categorys': categorys,
        'new_arrivals' : new_arrivals,
        'men_categories': men_categories,
        'women_categories': women_categories,
        'brands': brands,
        'product' : product,
        'review' : review,
        'starratingimageset' : starratingimageset,
    })

@api_view(['GET'])
def product_detail(request, pk):
    product = get_object_or_404(Product, pk=pk)
    serializer = ProductSerializer(product)
    return Response(serializer.data, status=status.HTTP_200_OK)
