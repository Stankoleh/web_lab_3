# Playlist Service

## Run backend
```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
python manage.py migrate
python manage.py seed_data
python manage.py runserver 3001
```

## Run frontend
```bash
cd frontend
npm install
npm run dev
```

## Demo users
- admin / admin123
- anna / anna123
- mark / mark123
