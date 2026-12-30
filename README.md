# Nitesh Kumar - Applied AI Engineer Portfolio

A sophisticated, clean, and recruiter-friendly portfolio website showcasing my work in Computer Vision, Agentic AI, and Machine Learning.

## 🌐 Live Demo
**Website:** [https://nit0511.github.io](https://nit0511.github.io)

## ✨ Features

- **Modern Dark/Light Theme** - Elegant navy/teal dark mode with clean light mode toggle
- **Fully Responsive** - Works beautifully on desktop, tablet, and mobile
- **Smooth Animations** - Scroll-triggered reveals, hover effects, staggered grid animations
- **Recruiter-Focused** - Clear sections for experience, projects, skills, blog, and contact
- **Profile Photo** - Professional profile card with fallback placeholder
- **Resume Download** - One-click PDF resume download
- **Technical Blog** - 6 articles on Agentic AI, Computer Vision, MLOps, Edge Deployment
- **Analytics Ready** - Privacy-friendly Plausible Analytics integration
- **Performance Optimized** - Lightweight, fast-loading static site
- **Accessible** - Semantic HTML, proper contrast ratios, keyboard navigation
- **Print-Friendly** - Clean print stylesheet for resume printing

## 🛠️ Tech Stack

- **HTML5** - Semantic markup
- **Tailwind CSS** - Utility-first styling (via CDN)
- **Vanilla JavaScript** - Theme toggle, Intersection Observer animations, blog rendering
- **Space Grotesk & JetBrains Mono** - Modern typography from Google Fonts
- **Plausible Analytics** - Privacy-friendly analytics (no cookies)
- **GitHub Pages** - Free hosting

## 📁 Project Structure

```
nitesh.github.io/
├── index.html              # Main portfolio page
├── 404.html                # Custom 404 page
├── .nojekyll               # Disables Jekyll processing on GitHub Pages
├── .gitignore              # Excludes virtual environments
├── README.md               # This file
├── assets/
│   ├── favicon.svg         # Site favicon
│   ├── profile.svg         # Profile placeholder image
│   └── Nitesh_Kumar_Resume.pdf  # Downloadable resume
└── (other files...)
```

## 🚀 Deployment

### Automatic Deployment (Recommended)

1. Push this repository to GitHub as `nit0511.github.io` (or your username.github.io)
2. Go to **Settings → Pages**
3. Set **Source** to "Deploy from a branch"
4. Select **main** branch and **/ (root)** folder
5. Save - your site will be live at `https://yourusername.github.io`

### Manual Deployment

```bash
# Clone the repo
git clone https://github.com/nit0511/nit0511.github.io.git
cd nit0511.github.io

# Make changes to index.html
# Commit and push
git add .
git commit -m "Update portfolio"
git push origin main
```

## 🎨 Customization

### Colors
Edit the `tailwind.config` in `index.html` to change the color scheme:
```javascript
colors: {
    navy: { 950: '#020c1b', 900: '#0a192f', 800: '#112240', 700: '#1d2d44' },
    teal: { 400: '#64ffda', 500: '#1de9b6' },
}
```

### Content
Update the following sections in `index.html`:
- **Hero**: Name, title, summary, profile photo
- **About**: Professional journey, highlights, competency bars
- **Experience**: Work history with achievements
- **Projects**: Featured projects with tech stacks
- **Skills**: Categorized technical skills
- **Blog**: Technical articles (edit `blogPosts` array in JavaScript)
- **Education**: Degrees, certifications, publications
- **Contact**: Email, LinkedIn, GitHub, phone

### Adding Your Profile Photo
Replace `assets/profile.svg` with your actual photo:
- Recommended: 400x400px, JPG/PNG/WebP
- Rename to `profile.jpg` or update the `src` in HTML

### Adding Blog Posts
Edit the `blogPosts` array in the JavaScript section at the bottom of `index.html`:
```javascript
const blogPosts = [
    {
        title: "Your Article Title",
        excerpt: "Brief description...",
        date: "Jan 2027",
        tags: ["Tag1", "Tag2", "Tag3"],
        readTime: "10 min",
        link: "#", // or actual URL
        featured: false
    },
    // ... more posts
];
```

### Analytics
The site includes Plausible Analytics. To use your own domain:
1. Sign up at [plausible.io](https://plausible.io)
2. Replace `data-domain="nit0511.github.io"` with your domain
3. Or remove the script tag to disable

## 📱 Sections

1. **Hero** - Introduction with current focus areas, CTA buttons, resume download
2. **About** - Professional journey, profile photo, highlights, competency bars
3. **Experience** - Timeline of roles with key achievements
4. **Projects** - 6 featured projects with tech tags
5. **Skills** - Categorized technical skills with proficiency indicators
6. **Blog** - Technical articles with tags and read times
7. **Education** - Degrees, certifications, publications
8. **Contact** - Multiple ways to connect + availability badges

## 🔧 Local Development

Simply open `index.html` in a browser, or use a local server:

```bash
# Python 3
python -m http.server 8000

# Node.js (if installed)
npx serve .

# PHP
php -S localhost:8000
```

Then visit `http://localhost:8000`

## 📄 License

MIT License - feel free to use this as a template for your own portfolio!

## 🤝 Connect

- **Email**: nit51196@gmail.com
- **LinkedIn**: [linkedin.com/in/niteshdiat](https://linkedin.com/in/niteshdiat)
- **GitHub**: [github.com/nit0511](https://github.com/nit0511)
- **Phone**: +91 70177 95311

---

*Built with care for recruiters and fellow engineers* ✨