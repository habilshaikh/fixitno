# ⚡ FixitNow — Book Trusted Local Pros

A **premium startup-quality** React MVP for instantly booking trusted local service professionals — electricians, plumbers, cleaners, and carpenters.

---

## 🚀 Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

> **No backend required** — all data persists via LocalStorage.

---

## ✨ Features

### User Flow
1. **Landing Page** — Premium hero with animated stats, service highlights, testimonial carousel, CTA
2. **Signup / Login** — Full form validation, local auth, consent checkbox
3. **Service Selection** — Animated category cards (Electrician, Plumber, Cleaner, Carpenter)
4. **Professionals List** — Search, filter, sort by rating/experience; pro cards with skills, save/unsave
5. **Booking Form** — Date/time/address picker, emergency toggle, notes, real-time validation
6. **Booking Confirmation** — Animated success screen with ETA and booking details
7. **Dashboard** — Stats, upcoming bookings, saved pros, quick actions
8. **Bookings History** — Tabbed view, cancel functionality, rebook shortcut
9. **Saved Pros** — Quick rebooking from saved professionals
10. **Settings & Ethics** — Theme, notifications, privacy controls, data export/delete, ethics accordion

### UI/UX
- 🌑 Dark / Light mode toggle
- 🎨 Premium design: Syne + DM Sans fonts, orange brand gradient, glassmorphism cards
- 🌊 Framer Motion page transitions and micro-animations
- 📱 Fully responsive — mobile sidebar overlay, adaptive layouts
- 🔔 Toast notification system (success, error, warning, info)
- 💫 Loading states with animated spinner

---

## 🛠 Tech Stack

| Technology        | Purpose                          |
|-------------------|----------------------------------|
| React 18 + Vite   | UI framework & build tool        |
| Tailwind CSS      | Utility-first styling            |
| Framer Motion     | Animations & transitions         |
| React Router v6   | Client-side routing              |
| Lucide React      | Icon library                     |
| LocalStorage      | Client-side data persistence     |

---

## 📁 Folder Structure

```
fixitnow/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── booking/
│   │   │   └── ProCard.jsx          # Professional card with save/book
│   │   ├── layout/
│   │   │   ├── AppLayout.jsx        # Sidebar + mobile nav shell
│   │   │   └── ProtectedRoute.jsx   # Auth guard
│   │   └── ui/
│   │       ├── Loader.jsx           # Spinner, PageLoader, ButtonLoader
│   │       ├── StarRating.jsx       # 5-star display component
│   │       └── Toast.jsx            # Toast notification container
│   ├── context/
│   │   └── AppContext.jsx           # Global state: auth, bookings, theme, toasts
│   ├── pages/
│   │   ├── Landing.jsx              # Public landing page
│   │   ├── Login.jsx                # Authentication
│   │   ├── Signup.jsx               # Registration with consent
│   │   ├── Dashboard.jsx            # User home
│   │   ├── Services.jsx             # Service category selection
│   │   ├── Professionals.jsx        # Pro listing with filters
│   │   ├── Book.jsx                 # Booking form
│   │   ├── BookingSuccess.jsx       # Confirmation screen
│   │   ├── Bookings.jsx             # Booking history
│   │   ├── Saved.jsx                # Saved professionals
│   │   └── Settings.jsx             # Settings & Ethics
│   ├── utils/
│   │   ├── data.js                  # Mock professionals & services data
│   │   └── helpers.js               # Utility functions
│   ├── App.jsx                      # Router & app shell
│   ├── index.css                    # Global styles & CSS variables
│   └── main.jsx                     # Entry point
├── index.html
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── package.json
└── README.md
```

---

## 🔐 Ethics & Privacy

FixitNow is designed from the ground up with user rights in mind:

| Principle           | Implementation |
|---------------------|----------------|
| **Data Minimisation** | Only name, email, phone stored — no payment data |
| **Local Storage Only** | Zero server calls, all data on your device |
| **Explicit Consent** | Consent checkbox required at signup; granular toggles in Settings |
| **Data Portability** | One-click export of all personal data as JSON |
| **Right to Delete** | Instant deletion of bookings, saved pros, or full account |
| **No Ads, No Selling** | Zero third-party trackers, no data monetisation — ever |
| **Transparency** | Full ethics accordion with plain-language explanations in Settings |

---

## 🔮 Future Improvements

- [ ] Real backend (Node.js / Supabase)
- [ ] Live GPS tracking of professionals
- [ ] Payment gateway integration (Razorpay)
- [ ] SMS/WhatsApp notifications
- [ ] Professional onboarding portal
- [ ] Review & rating system post-service
- [ ] Multi-language support (Hindi, Tamil, etc.)
- [ ] PWA / installable mobile app
- [ ] Admin dashboard for operations
- [ ] AI-powered professional matching

---

## 👨‍💻 Development Notes

- All auth is **simulated** — passwords stored in LocalStorage for demo purposes only
- Professional data is **mocked** — no real persons
- The app is **purely frontend** with no API calls
- Designed for **university/portfolio presentation** in VS Code

---

*Built with ❤️ · React + Vite + Tailwind · India*
