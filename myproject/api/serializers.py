# api/serializers.py
from rest_framework import serializers
from .models import Todo, Category, NewArrival,CategoryforMen,CategoryforWomen,Brand,Product,Review,StarRatingImageSet

class TodoSerializer(serializers.ModelSerializer):
    class Meta:
        model = Todo
        fields = '__all__'

class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = ['id','name']

class NewArrivalSerializer(serializers.ModelSerializer):
    class Meta:
        model = NewArrival
        fields = ['id','image','caption']


class CategoryforMenSerializer(serializers.ModelSerializer):
    category = CategorySerializer()  # nested representation

    class Meta:
        model = CategoryforMen
        fields = '__all__'

class CategoryforWomenSerializer(serializers.ModelSerializer):
    category = CategorySerializer()  # nested representation

    class Meta:
        model = CategoryforWomen
        fields = '__all__'


class BrandSerializer(serializers.ModelSerializer):
    class Meta:
        model = Brand
        fields = ['id', 'name']

class ProductSerializer(serializers.ModelSerializer):
    brand = BrandSerializer()
    images = serializers.SerializerMethodField()

    class Meta:
        model = Product
        fields = [
            'id', 'name', 'brand', 'main_image', 'gallery_image_1', 'gallery_image_2', 'images', 'price', 'is_featured',
            'description', 'rating', 'comments_count', 'sizes', 'colors', 'details',
            'user_comments', 'user_comments_count', 'questions_answers', 'questions_answers_count'
        ]

    def get_images(self, obj):
        images = []
        if obj.main_image:
            images.append(obj.main_image.url)
        if obj.gallery_image_1:
            images.append(obj.gallery_image_1.url)
        if obj.gallery_image_2:
            images.append(obj.gallery_image_2.url)
        return images

class StarRatingImageSetSerializer(serializers.ModelSerializer):
    class Meta:
        model = StarRatingImageSet
        fields = ['one_star', 'two_star', 'three_star', 'four_star', 'five_star']

class ReviewSerializer(serializers.ModelSerializer):
    star_set = StarRatingImageSetSerializer()

    class Meta:
        model = Review
        fields = '__all__'