from django.contrib import admin
from .models import Todo, Category,NewArrival, CategoryforMen, CategoryforWomen,Brand,Product,Review,StarRatingImageSet

admin.site.register(Product)
admin.site.register(Todo)
admin.site.register(Category)
admin.site.register(NewArrival)
admin.site.register(CategoryforMen)
admin.site.register(CategoryforWomen)
admin.site.register(Brand)
admin.site.register(Review)
admin.site.register(StarRatingImageSet)
