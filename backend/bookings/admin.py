from django.contrib import admin

from .models import Booking


@admin.register(Booking)
class BookingAdmin(admin.ModelAdmin):
    list_display = (
        'name',
        'mobile',
        'appointment_date',
        'appointment_time',
        'status',
        'created_at',
    )
    list_filter = ('status', 'gender', 'appointment_date')
    search_fields = ('name', 'mobile', 'notes')
    readonly_fields = ('created_at', 'updated_at')

# Register your models here.
