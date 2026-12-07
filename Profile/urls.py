from django.urls import path
from Profile import views

urlpatterns = [
    path('',views.index_view)
]