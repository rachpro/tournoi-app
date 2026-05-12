from django.contrib import admin
from django.urls import path, include
from django.http import HttpResponse
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView
from users.views import signup  # 🔹 importe ta vue signup

# 🔹 Vue simple pour la racine "/"
def home(request):
    return HttpResponse("Bienvenue sur l’API Tournoi — utilisez /api/ pour accéder aux endpoints.")

urlpatterns = [
    path('admin/', admin.site.urls),

    # 🔹 Route d’accueil
    path('', home),

    # 🔹 Endpoints API (définis dans tournaments/urls.py)
    path('api/', include('tournaments.urls')),

    # 🔹 Authentification JWT
    path('api/signup/', signup, name='signup'),  # inscription
    path('api/token/', TokenObtainPairView.as_view(), name='token_obtain_pair'),  # login JWT
    path('api/token/refresh/', TokenRefreshView.as_view(), name='token_refresh'), # refresh JWT
]
