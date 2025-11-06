from django.db import models
from django.core.validators import MinValueValidator, MaxValueValidator

class Todo(models.Model):
    title = models.CharField(max_length=100)
    completed = models.BooleanField(default=False)

class Category(models.Model):
    name = models.CharField(max_length=100)

    def __str__(self):
        return self.name

class NewArrival(models.Model):
    image = models.ImageField(upload_to='new_arrivals/')
    caption = models.CharField(max_length=100)

    def __str__(self):
        return self.caption

class CategoryforMen(models.Model):
    image = models.ImageField(upload_to='category_for_mens/')
    title = models.CharField(max_length=100)
    category = models.ForeignKey(Category, on_delete=models.CASCADE, related_name='men_categories')

    def __str__(self):
        return self.title

class CategoryforWomen(models.Model):
    image = models.ImageField(upload_to='category_for_womens/')
    title = models.CharField(max_length=100)
    category = models.ForeignKey(Category, on_delete=models.CASCADE, related_name='women_categories')

    def __str__(self):
        return self.title


class Brand(models.Model):
    name = models.CharField(max_length=100)

    def __str__(self):
        return self.name

class Product(models.Model):
    name = models.CharField(max_length=200)
    brand = models.ForeignKey(Brand, on_delete=models.CASCADE, related_name='products')
    main_image = models.ImageField(upload_to='product_images/', help_text='Main product image', blank=True, null=True)
    gallery_image_1 = models.ImageField(upload_to='product_images/gallery/', blank=True, null=True, help_text='First gallery image')
    gallery_image_2 = models.ImageField(upload_to='product_images/gallery/', blank=True, null=True, help_text='Second gallery image')
    price = models.DecimalField(max_digits=10, decimal_places=2)
    is_featured = models.BooleanField(default=False)
    description = models.TextField(blank=True)
    rating = models.FloatField(default=0.0)
    comments_count = models.PositiveIntegerField(default=0)
    sizes = models.CharField(max_length=100, blank=True, help_text='Comma-separated sizes, e.g. XS,S,M,L,XL')
    colors = models.CharField(max_length=200, blank=True, help_text='Comma-separated hex colors, e.g. #232323,#E94545')
    details = models.JSONField(blank=True, null=True, help_text='Product details/specifications as JSON')
    user_comments = models.JSONField(blank=True, null=True, help_text='List of user comments')
    user_comments_count = models.PositiveIntegerField(default=0)
    questions_answers = models.JSONField(blank=True, null=True, help_text='List of Q&A objects')
    questions_answers_count = models.PositiveIntegerField(default=0)

    def __str__(self):
        return self.name


class StarRatingImageSet(models.Model):
    one_star = models.FileField(upload_to='ratings/', blank=True, null=True)
    two_star = models.FileField(upload_to='ratings/', blank=True, null=True)
    three_star = models.FileField(upload_to='ratings/', blank=True, null=True)
    four_star = models.FileField(upload_to='ratings/', blank=True, null=True)
    five_star = models.FileField(upload_to='ratings/', blank=True, null=True)

    def __str__(self):
        return f"Custom Star Rating Set #{self.pk}"

class Review(models.Model):
    name = models.CharField(max_length=100)
    avatar = models.FileField(upload_to='reviews/avatars/', blank=True, null=True)
    rating = models.DecimalField(max_digits=3, decimal_places=1, default=0.0)
    comment = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)
    star_set = models.ForeignKey(StarRatingImageSet, on_delete=models.SET_NULL, null=True, blank=True)

    def __str__(self):
        return f"{self.name} ({self.rating}⭐)"
