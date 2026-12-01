from django.shortcuts import render

# Create your views here.

def home(request):
	return render(request, 'Main/index.html')

def simulacija1(request):
	return render(request, 'Main/simulacija1.html')