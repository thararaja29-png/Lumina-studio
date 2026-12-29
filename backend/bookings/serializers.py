from datetime import date

from rest_framework import serializers

from .models import Booking


class BookingSerializer(serializers.ModelSerializer):
    date = serializers.DateField(source='appointment_date')
    time = serializers.CharField(source='appointment_time', max_length=20)

    class Meta:
        model = Booking
        fields = (
            'id',
            'name',
            'mobile',
            'gender',
            'date',
            'time',
            'services',
            'notes',
            'status',
            'created_at',
        )
        read_only_fields = ('id', 'status', 'created_at')

    def validate_name(self, value):
        value = value.strip()
        if len(value) < 2:
            raise serializers.ValidationError('Name must contain at least 2 characters.')
        return value

    def validate_mobile(self, value):
        if len(value) != 10 or not value.isdigit() or value[0] not in '6789':
            raise serializers.ValidationError('Enter a valid 10-digit Indian mobile number.')
        return value

    def validate_date(self, value):
        if value < date.today():
            raise serializers.ValidationError('Appointment date cannot be in the past.')
        return value

    def validate_services(self, value):
        if not value:
            raise serializers.ValidationError('Select at least one service.')
        return value
