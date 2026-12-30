# Shubham Kale – Personal Portfolio Website

A responsive personal portfolio website built with pure HTML5, CSS3, and vanilla JavaScript for the **Web Development Internship at Navodita Infotech (Task 1)**.

## About the Project

This portfolio presents my academic background, technical skills, projects, certifications, and contact information in a clean, accessible single-page layout. It requires no frameworks or build tools and works across desktop, tablet, and mobile devices.

## Technologies Used

- **HTML5** – Semantic markup and accessible structure
- **CSS3** – Custom properties, Flexbox, CSS Grid, responsive media queries, transitions, and light/dark theming
- **JavaScript (Vanilla)** – DOM interactions, theme persistence, navigation state, filtering, modals, and client-side form validation

## Website Sections

- **Home** – Introduction, quick actions (View Projects, Contact Me, Download Resume), social links, and profile card
- **About** – Academic overview, quick snapshot, and focus areas
- **Skills** – Filterable technical skills (Frontend, Blockchain, Backend & DB, Tools) and a separate *Currently Learning* section
- **Projects** – Featured projects (**DonorChain**, **Food Donation Platform**, **Personal Portfolio Website**, **Pulse Fitness**) with category filters and details modals, plus a separate *Experimental & Learning* section
- **Education** – B.Sc. in Blockchain Technology (Savitribai Phule Pune University, Third Year, Expected Graduation: 2027), Navodita Infotech internship task entry, and certifications
- **Contact** – Clickable email, phone, location, LinkedIn, and GitHub links, copy-email button, and a validated contact form *(client-side validation only; requires a service like Formspree or a backend endpoint to send emails)*

## Key Features

- **Responsive Design** – Adapts cleanly across mobile, tablet, and desktop screens
- **Light / Dark Theme** – Toggleable theme persisted via `localStorage`
- **Mobile Navigation** – Accessible hamburger menu drawer with backdrop and keyboard `Esc` support
- **Project Filtering** – Category filter tabs for projects and technical skills, plus accessible project details modals
- **Resume Download** – Direct download/view links for `assets/Shubham_Kale_Resume.pdf` in both the Home and About sections

## Project Structure

```text
Task 1 Portfolio/
├── index.html
├── style.css
├── script.js
├── .gitignore
├── README.md
└── assets/
    ├── favicon.svg
    ├── profile-photo.jpg
    └── Shubham_Kale_Resume.pdf
```

## How to Run Locally

1. **Open Directly in a Browser:**  
   Navigate to the project folder and double-click `index.html`.

2. **Using VS Code Live Server (Recommended):**  
   Open the project folder in VS Code, install the **Live Server** extension, right-click `index.html`, and select **Open with Live Server**.

3. **Using Python's Built-in HTTP Server:**  
   Open a terminal in the project root directory and run:
   ```bash
   python -m http.server 8000
   ```
   Then visit `http://localhost:8000` in your browser.

## Live Website

- **Deployed URL:** `[Add your Vercel URL here after deployment]`

## Author

**Shubham Kale**  
Third Year B.Sc. Blockchain Technology · Savitribai Phule Pune University · Pune, India

- **GitHub:** [https://github.com/Shubhamkale5692](https://github.com/Shubhamkale5692)
- **LinkedIn:** [https://www.linkedin.com/in/shubhamkale5692/](https://www.linkedin.com/in/shubhamkale5692/)
