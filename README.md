# Nitesh Kumar - Applied AI Engineer Portfolio

A sophisticated, clean, and recruiter-friendly portfolio website showcasing my work in Computer Vision, Agentic AI, and Machine Learning.

## 🌐 Live Demo
**Website:** [https://nit0511.github.io](https://nit0511.github.io)

## 📋 Features

- **Modern Design**: Clean, sophisticated dark theme with teal accent colors
- **Fully Responsive**: Works beautifully on desktop, tablet, and mobile
- **Smooth Animations**: Scroll-triggered animations and hover effects
- **Recruiter-Focused**: Clear sections for experience, projects, skills, and contact
- **Performance Optimized**: Lightweight, fast-loading static site
- **Accessible**: Semantic HTML, proper contrast ratios, keyboard navigation

## 🛠️ Tech Stack

- **HTML5** - Semantic markup
- **Tailwind CSS** - Utility-first styling (via CDN)
- **Vanilla JavaScript** - Intersection Observer for scroll animations
- **Space Grotesk & JetBrains Mono** - Modern typography from Google Fonts
- **GitHub Pages** - Free hosting

## 📁 Project Structure

```
nitesh.github.io/
├── index.html          # Main portfolio page
├── README.md           # This file
├── .nojekyll           # Disables Jekyll processing on GitHub Pages
└── assets/             # (Optional) Images, PDFs, etc.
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
- **Hero**: Name, title, summary
- **About**: Professional journey, highlights
- **Experience**: Work history with achievements
- **Projects**: Featured projects with tech stacks
- **Skills**: Technical competencies by category
- **Education**: Degrees, certifications, publications
- **Contact**: Email, LinkedIn, GitHub, phone

### Adding Images
Place images in `assets/images/` and reference them:
```html
<img src="assets/images/project-screenshot.png" alt="Project screenshot" class="w-full h-auto rounded-xl">
```

## 📱 Sections

1. **Hero** - Introduction with current focus areas
2. **About** - Professional journey & core competencies
3. **Experience** - Timeline of roles with key achievements
4. **Projects** - 6 featured projects with tech tags
5. **Skills** - Categorized technical skills with proficiency bars
6. **Education** - Degrees, certifications, publications
7. **Contact** - Multiple ways to connect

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