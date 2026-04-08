# 📅 Interactive Wall Calendar Planner

A polished **React-based interactive wall calendar planner** inspired by the aesthetic of a physical wall calendar.

This project transforms a static wall-calendar design into a **modern, responsive productivity experience** with smooth animations, date-range selection, India-specific festival support, and month-wise notes.

---

###Installation 
-git clone https://github.com/your-username/wall-calendar-planner.git
-cd wall-calendar-planner
-npm install
-npm run dev

## ✨ Features

### 🎨 Wall Calendar Aesthetic
- Hero image panel inspired by a physical wall calendar
- Dynamic month wallpapers
- Month-specific inspirational quotes
- Seasonal theme color transitions
- Split-panel desktop layout

---

### 📅 Interactive Calendar
- Start date + end date range selection
- Clear visual states for:
  - start date
  - end date
  - in-between selected range
- Hover preview while selecting
- Fixed 6-row responsive calendar grid for consistent layout

---

### 🎉 Festival & Holiday Support
- India-specific festivals and holidays
- Festival icons directly on the calendar
- Includes:
  - 🌈 Holi
  - 🌾 Bohag Bihu
  - 🙏 Durga Puja
  - 🪔 Diwali
  - 🎄 Christmas
  - 🇮🇳 National holidays
- Click festival icon to open details modal

---

### 📝 Monthly Notes Panel
- Beautiful planner-style notes section
- Notes are stored **month-wise**
- LocalStorage persistence
- Character counter
- Styled glassmorphism UI

---

### 📌 Important Dates
- Double click any date to mark:
  - personal events
  - wishlist items
  - reminders
- Visual markers for highlighted dates

---

### 🔄 Smooth Interactions
- Page flip animation while changing months
- Sound effect for realistic wall calendar flipping
- Dynamic month selector
- Year navigation support
- Theme changes based on selected month

---

### 📱 Fully Responsive
- Desktop split wall-calendar layout
- Mobile stacked layout
- Touch-friendly interactions
- Responsive notes and festival modal
- Optimized for both small and large screens

---

## 🛠️ Tech Stack

- **React**
- **Vite**
- **Tailwind CSS**
- **Framer Motion**
- **date-fns**
- **LocalStorage**
- **calendarific.Date API + custom India festival fallback**

---

## 📂 Project Structure

```bash
src/
 ├── components/
 │   ├── Hero.jsx
 │   ├── CalendarGrid.jsx
 │   ├── NotesPanel.jsx
 │   └── WallCalendar.jsx
 ├── assets/
 │   └── flip.mp3
 ├── App.jsx
 └── main.jsx
