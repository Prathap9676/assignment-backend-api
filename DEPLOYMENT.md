# Deployment Guide

This guide will help you deploy the backend API to a hosting service.

## Quick Deploy Options

### Option 1: Render (Recommended - Free Tier)

Render offers a free tier with automatic deployments from GitHub.

#### Steps:

1. **Push your code to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```

2. **Set up MongoDB Atlas (Free):**
   - Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
   - Sign up for free
   - Create a new cluster (free tier)
   - Click "Connect" → "Connect your application"
   - Copy the connection string (replace `<password>` with your password)

3. **Deploy on Render:**
   - Go to [Render](https://render.com)
   - Sign up/login with GitHub
   - Click "New +" → "Web Service"
   - Connect your GitHub repository
   - Configure:
     - **Name:** assignment-backend-api
     - **Environment:** Node
     - **Build Command:** `npm install`
     - **Start Command:** `npm start`
     - **Plan:** Free

4. **Set Environment Variables in Render:**
   - Go to your service → Environment
   - Add these variables:
     ```
     NODE_ENV=production
     PORT=10000
     MONGODB_URI=<your-mongodb-atlas-connection-string>
     JWT_SECRET=<generate-a-random-secret-key>
     JWT_EXPIRE=7d
     CORS_ORIGIN=https://your-app-name.onrender.com
     ```

5. **Deploy:**
   - Click "Create Web Service"
   - Wait for deployment (5-10 minutes)
   - Your API will be live at: `https://your-app-name.onrender.com`

#### Generate JWT Secret:
```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

---

### Option 2: Railway

Railway offers easy deployment with automatic MongoDB setup.

#### Steps:

1. **Push code to GitHub** (same as above)

2. **Deploy on Railway:**
   - Go to [Railway](https://railway.app)
   - Sign up with GitHub
   - Click "New Project" → "Deploy from GitHub repo"
   - Select your repository

3. **Add MongoDB:**
   - Click "+ New" → "Database" → "Add MongoDB"
   - Railway will automatically set `MONGODB_URI`

4. **Set Environment Variables:**
   - Go to Variables tab
   - Add:
     ```
     NODE_ENV=production
     JWT_SECRET=<generate-random-secret>
     JWT_EXPIRE=7d
     CORS_ORIGIN=https://your-app.up.railway.app
     ```

5. **Deploy:**
   - Railway auto-deploys on push
   - Get your URL from the service dashboard

---

### Option 3: Heroku

Heroku requires a credit card for verification (free tier available).

#### Steps:

1. **Install Heroku CLI:**
   ```bash
   # Download from https://devcenter.heroku.com/articles/heroku-cli
   ```

2. **Login to Heroku:**
   ```bash
   heroku login
   ```

3. **Create Heroku App:**
   ```bash
   heroku create assignment-backend-api
   ```

4. **Set up MongoDB Atlas** (same as Render option)

5. **Set Environment Variables:**
   ```bash
   heroku config:set NODE_ENV=production
   heroku config:set MONGODB_URI=<your-mongodb-uri>
   heroku config:set JWT_SECRET=<your-secret-key>
   heroku config:set JWT_EXPIRE=7d
   heroku config:set CORS_ORIGIN=https://assignment-backend-api.herokuapp.com
   ```

6. **Deploy:**
   ```bash
   git push heroku main
   ```

---

### Option 4: Vercel (Serverless)

Vercel is great for serverless deployments.

#### Steps:

1. **Install Vercel CLI:**
   ```bash
   npm i -g vercel
   ```

2. **Create vercel.json:**
   ```json
   {
     "version": 2,
     "builds": [
       {
         "src": "src/server.js",
         "use": "@vercel/node"
       }
     ],
     "routes": [
       {
         "src": "/(.*)",
         "dest": "src/server.js"
       }
     ]
   }
   ```

3. **Deploy:**
   ```bash
   vercel
   ```

---

## Testing Your Deployment

Once deployed, test your API:

### Health Check:
```bash
curl https://your-app-url.com/health
```

### Register User:
```bash
curl -X POST https://your-app-url.com/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","password":"password123"}'
```

### Login:
```bash
curl -X POST https://your-app-url.com/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

---

## Environment Variables Summary

| Variable | Description | Example |
|----------|-------------|---------|
| `NODE_ENV` | Environment | `production` |
| `PORT` | Server port | `10000` (Render) or auto (Railway/Heroku) |
| `MONGODB_URI` | MongoDB connection string | `mongodb+srv://user:pass@cluster.mongodb.net/db` |
| `JWT_SECRET` | Secret for JWT tokens | Random 64+ character string |
| `JWT_EXPIRE` | Token expiration | `7d` |
| `CORS_ORIGIN` | Allowed CORS origin | Your frontend URL or `*` |

---

## Troubleshooting

### Deployment Fails
- Check build logs for errors
- Ensure all dependencies are in `package.json`
- Verify Node.js version compatibility

### Database Connection Issues
- Verify MongoDB Atlas IP whitelist (add `0.0.0.0/0` for all IPs)
- Check connection string format
- Ensure database user has proper permissions

### Environment Variables Not Working
- Restart the service after adding variables
- Check variable names match exactly (case-sensitive)
- Verify no extra spaces in values

### CORS Errors
- Update `CORS_ORIGIN` to match your frontend URL
- Or set to `*` for development (not recommended for production)

---

## Recommended: Render Deployment

**Why Render?**
- ✅ Free tier available
- ✅ Automatic deployments from GitHub
- ✅ Easy environment variable management
- ✅ Built-in SSL/HTTPS
- ✅ No credit card required

**Quick Render Setup:**
1. Push code to GitHub
2. Sign up at [render.com](https://render.com)
3. Connect GitHub repo
4. Create Web Service
5. Add environment variables
6. Deploy!

Your API will be live in ~10 minutes!

---

## Post-Deployment Checklist

- [ ] Health endpoint responds (`/health`)
- [ ] Can register a new user
- [ ] Can login and get JWT token
- [ ] Can create a post with authentication
- [ ] Can fetch posts (public endpoint)
- [ ] CORS is configured correctly
- [ ] Environment variables are set
- [ ] MongoDB connection is working
- [ ] Logs show no errors

---

## Need Help?

If you encounter issues:
1. Check the deployment logs
2. Verify all environment variables are set
3. Test locally first
4. Check MongoDB Atlas connection
5. Review error messages in logs

