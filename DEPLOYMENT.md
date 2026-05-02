# Deployment Guide: GlobalTrade Simulator

To make this project work over the internet after deployment, **you cannot use a local database**. Your deployed backend on Render needs to talk to a database that is also on the internet.

Here is the exact step-by-step process for deployment:

## 1. Database: MongoDB Atlas (Free)
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) and create a free account/cluster.
2. Under "Database Access", create a user and password.
3. Under "Network Access", allow access from anywhere (`0.0.0.0/0`).
4. Click "Connect" -> "Connect your application" and copy the connection string.
   - It will look like: `mongodb+srv://<username>:<password>@cluster0.mongodb.net/?retryWrites=true&w=majority`

## 2. Backend: Render (Free)
1. Push this whole `GlobalTrade Simulator` folder to a GitHub repository.
2. Go to [Render](https://render.com/) and create a new **Web Service**.
3. Connect your GitHub repo.
4. **Settings for Render:**
   - **Root Directory:** `backend`
   - **Environment:** `Python 3`
   - **Build Command:** `pip install -r requirements.txt`
   - **Start Command:** `uvicorn main:app --host 0.0.0.0 --port $PORT`
5. **Environment Variables:**
   - Add `MONGODB_URL` and paste your Atlas connection string from Step 1.
   - Add `SECRET_KEY` with a random string (e.g., `supersecrethackathonkey`).
6. Click Deploy. Once finished, copy the backend URL (e.g., `https://globaltrade-api.onrender.com`).

## 3. Frontend: Vercel (Free)
1. Go to [Vercel](https://vercel.com/) and click **Add New Project**.
2. Import the same GitHub repository.
3. **Settings for Vercel:**
   - **Framework Preset:** Vite
   - **Root Directory:** `frontend`
4. Before clicking Deploy, update your `frontend/src/api.js`:
   - Change `baseURL: 'http://localhost:8000/api'` to `baseURL: 'https://globaltrade-api.onrender.com/api'` (your Render URL).
5. Click Deploy.

## 4. Seed Data on Atlas
- Once your MongoDB Atlas is ready, change the URI in `backend/seed.py` to your Atlas connection string, and run it locally:
  ```bash
  cd backend
  python seed.py
  ```
- This will inject the dummy data directly into your cloud database so your live app has products!
