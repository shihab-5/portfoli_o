# Database Setup Guide

## Step 1: Install MySQL Locally

### Option A: Using Windows
1. Download MySQL from https://dev.mysql.com/downloads/mysql/
2. Run the installer
3. Choose "Server only" or "Full" installation
4. Configure MySQL Server:
   - Port: 3306
   - MySQL Root Password: Leave blank or set your own

### Option B: Using Docker (Recommended)
```bash
docker run --name portfolio-mysql -e MYSQL_ROOT_PASSWORD= -e MYSQL_DATABASE=portfolio_db -p 3306:3306 -d mysql:latest
```

### Option C: Using Cloud (PlanetScale - Free)
1. Go to https://planetscale.com
2. Sign up for free
3. Create a new database
4. Get connection credentials
5. Update `.env.local` with your credentials

## Step 2: Update Environment Variables

Edit `.env.local` with your MySQL credentials:
```
MYSQL_HOST=localhost
MYSQL_USER=root
MYSQL_PASSWORD=
MYSQL_DATABASE=portfolio_db
MYSQL_PORT=3306
```

## Step 3: Initialize Database

Run this command to create tables:
```bash
pnpm node -e "import('./lib/init-db.js').then(m => m.initializeDatabase())"
```

## Step 4: Access Admin Panel

1. Start your dev server: `pnpm dev`
2. Open `http://localhost:3000/admin`
3. Add/Edit/Delete Experience and Education

## API Endpoints

- GET `/api/experience` - Get all experience
- POST `/api/experience` - Add experience
- PUT `/api/experience/[id]` - Update experience
- DELETE `/api/experience/[id]` - Delete experience

- GET `/api/education` - Get all education
- POST `/api/education` - Add education
- PUT `/api/education/[id]` - Update education
- DELETE `/api/education/[id]` - Delete education

## Troubleshooting

### "Cannot find module 'mysql2'"
```bash
pnpm add mysql2
```

### Connection refused error
- Check MySQL is running
- Verify credentials in `.env.local`
- For PlanetScale, use the correct connection string

### Database not initialized
Run the init command again and check for errors
