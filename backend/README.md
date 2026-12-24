# Fablora Studios — Backend API (`backend/`)

Django 5 + Django REST Framework backend powering the **Fablora Studios** website and all 3 React Native mobile apps (*MiniWorld Kids*, *Hearts Daily*, *Fablora StoryMaker*).

---

## Prerequisites

- **Python** `3.11+` (tested on Python `3.13`)
- Check your version:
  ```bash
  python3 --version
  ```

---

## Quick Setup & Run

### 1. Go to the `backend` folder and create a virtual environment

**macOS / Linux:**
```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
```

**Windows (PowerShell):**
```powershell
cd backend
python -m venv .venv
.venv\Scripts\Activate.ps1
```

### 2. Install Python dependencies
```bash
pip install -r requirements.txt
```

### 3. Configure environment variables
```bash
cp .env.example .env
```
*(Works out of the box with local SQLite `db.sqlite3`—no database server needed to start developing.)*

### 4. Create database tables (migrations)
```bash
python manage.py makemigrations studio
python manage.py migrate
```

### 5. Create an Admin account (to manage episodes, orders & waitlist)
```bash
python manage.py createsuperuser
```

### 6. Start the Django server
```bash
python manage.py runserver
```

- **API Base URL:** `http://127.0.0.1:8000/api/v1/`
- **Django Admin Dashboard:** `http://127.0.0.1:8000/admin/`

---

## Available API Endpoints

| Method | Endpoint | Purpose |
| :--- | :--- | :--- |
| `GET` | `/api/v1/brands/` | List studio brands (*When Hearts Return*, *Baby Mini World*) |
| `GET` | `/api/v1/episodes/` | List episodes (filter with `?brand=when-hearts-return`) |
| `POST` | `/api/v1/orders/` | Save custom family film & brand sponsorship orders |
| `POST` | `/api/v1/stories/submit/` | Save community story submissions for *When Hearts Return* |
| `POST` | `/api/v1/waitlist/` | Save mobile app early-access waitlist signups |
| `POST` | `/api/v1/payments/paddle/webhook/` | Global USD/card payment webhook (**Paddle**) |
| `POST` | `/api/v1/payments/payfast/ipn/` | Local PKR / JazzCash / Easypaisa / Raast IPN (**PayFast**) |

---

## Connect to the Next.js Website (`web/`)

1. Keep Django running on `http://127.0.0.1:8000`.
2. In `web/.env.local`, add:
   ```env
   DJANGO_API_URL=http://127.0.0.1:8000
   ```
3. Start `web/` with `npm run dev`. Every form submitted on the website will now appear inside your Django Admin panel (`http://127.0.0.1:8000/admin/`).

---

## Troubleshooting

- **Module not found error?** Make sure your virtual environment is activated (`source .venv/bin/activate`) before running `python manage.py`.
- **Port `8000` already in use?** Run on another port:
  ```bash
  python manage.py runserver 8001
  ```
