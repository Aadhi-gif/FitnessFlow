# FitnessInstitute – Web Platform

## Project Overview
India-focused fitness platform that provides personalized diet plans (cutting, bulking, maintenance), exercise routines, calorie tracking, and mom-friendly cooking guidance for Indian households.

## Architecture

### Frontend (React + Vite)
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter
- **State**: TanStack Query v5 for server state
- **UI**: Shadcn UI + Tailwind CSS
- **Charts**: Recharts
- **Forms**: React Hook Form + Zod

### Backend (Express)
- **Runtime**: Node.js with Express
- **Sessions**: express-session + memorystore
- **Auth**: Session-based (simple username/password)
- **Storage**: In-memory (MemStorage) — no database required

## Pages
- `/` — Landing page (public)
- `/login` — Login page
- `/register` — Registration + fitness profile setup
- `/dashboard` — Main dashboard with today's summary
- `/diet` — Diet plan + meal logging + mom's cooking tips
- `/workout` — Exercise library + workout logging
- `/recipes` — Indian recipe hub with filters
- `/progress` — Weight tracking + charts + badges

## Key Features
- BMR/TDEE calculator using Mifflin-St Jeor formula
- Indian food database (breakfast, lunch, snack, dinner)
- Weekly meal plans for cutting, bulking, and maintenance
- Mom cooking tips and family cooking challenges
- Exercise library (8 muscle groups, gym + home workouts)
- Progress tracking with weight charts and calorie bar charts
- Gamification (points, streaks, badges)

## Design System
- **Primary color**: Orange-red gradient (hsl 24 95% 53% → 14 90% 58%)
- **Font**: Poppins
- **Theme**: Light/dark mode supported
- **Style**: Modern, clean, Indian-cultural aesthetic

## Data Model (In-Memory)
- `users` — profile, fitness stats, BMR/TDEE/target calories, points, streak
- `mealLogs` — daily food logging per meal type
- `workoutLogs` — exercise sessions
- `weightLogs` — daily weight entries

## Running
- `npm run dev` starts Express + Vite on port 5000
- Demo account: username `rahul`, password `demo123`
