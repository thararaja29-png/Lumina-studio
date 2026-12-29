# Lumina Studio — Unisex Beauty Salon Website

A responsive website for **Lumina Studio (Unisex Salon)** in Rangarajapuram, Corporation Colony, Kodambakkam, Chennai.

## Project Structure

- `frontend/` — React (Vite), JavaScript, HTML, CSS, Bootstrap 5 (**Phase 1 complete**)
- `backend/` — Python, Django 5.2, Django REST Framework, MySQL 8.4 *(upcoming in Phase 2)*

## Run Phase 1 (Frontend)

```bash
cd frontend
npm install
npm run dev
```

Open the local URL printed in the terminal (usually `http://localhost:5173`).

### Replacing placeholder gallery images

Swap the sample `.jpg` files inside `frontend/public/images/` with your own studio photographs using the same filenames (or update `frontend/src/data/gallery.js`).

## Roadmap

- [x] **Phase 1:** Responsive frontend UI (Navbar, Hero, About, Services tabs, Gallery, Booking form preview, Contact with Google Map, Footer, Floating WhatsApp button)
- [ ] **Phase 2:** Django 5.2 + DRF + MySQL 8.4 backend & Admin
- [ ] **Phase 3:** Connect booking form to backend API & WhatsApp flow
- [ ] **Phase 4:** End-to-end testing
