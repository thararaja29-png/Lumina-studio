# Lumina Django Backend

## 1. Configure MySQL

Copy `.env.example` to `.env` and set `MYSQL_DATABASE`, `MYSQL_USER`, and `MYSQL_PASSWORD`.
Create the database in MySQL first:

```sql
CREATE DATABASE lumina_studio CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

## 2. Install and run

```powershell
cd backend
python -m pip install -r requirements.txt
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```

The booking endpoint is `POST http://127.0.0.1:8000/api/bookings/`.
Bookings can also be reviewed and status-updated in `http://127.0.0.1:8000/admin/`.
