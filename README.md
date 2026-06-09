# Oshadhini Wanuththara - Portfolio Website

A modern, creative portfolio website built with HTML, CSS, and JavaScript. This portfolio showcases your professional profile, skills, projects, and experiences.

## Features

✨ **Modern Design**
- Clean, minimalist interface with modern aesthetics
- Smooth animations and transitions
- Responsive design that works on all devices
- Beautiful gradient color scheme

📱 **Responsive Layout**
- Mobile-friendly navigation
- Optimized for desktop, tablet, and mobile devices
- Hamburger menu for mobile screens

🎨 **Key Sections**
- **Hero Section**: Eye-catching introduction with profile photo
- **About Me**: Brief professional bio
- **Education**: Timeline view of educational background
- **Certifications**: Display your professional certifications
- **Skills**: Visual skill progression bars for different categories
- **Projects**: Showcase your best work with project cards
- **Contact**: Get in touch form and contact information
- **Social Links**: Links to LinkedIn, GitHub, Twitter, and Instagram

⚡ **Interactive Elements**
- Smooth scroll navigation
- Hover effects on all interactive elements
- Animated progress bars
- Form validation

## Setup Instructions

### 1. **Add Your Profile Photo**
   - Place your profile photo in the `assets` folder
   - Name it `profile.jpg` (or update the filename in index.html)
   - Recommended size: Square image (200x200px or larger)
   - Supported formats: JPG, PNG, WebP

### 2. **Update Your Information**
   Edit `index.html` and update:
   - Email address (in contact section)
   - Phone number (in contact section)
   - Social media links (LinkedIn, GitHub, Twitter, Instagram)
   - CV link (currently linked to your CV PDF)
   - About me text
   - Certifications
   - Projects
   - Skills and proficiency levels

### 3. **Link Your CV**
   The CV download button points to your CV PDF. Make sure it's accessible:
   - Option A: Keep it in your OneDrive and share the link
   - Option B: Copy the PDF to the project folder and update the link in HTML

### 4. **Customize Colors (Optional)**
   Edit the CSS variables in `styles.css`:
   ```css
   :root {
       --primary-color: #6366f1;      /* Main purple */
       --secondary-color: #8b5cf6;    /* Light purple */
       --accent-color: #ec4899;       /* Pink accent */
   }
   ```

### 5. **View Your Website**
   - Open `index.html` in your web browser
   - Or use a local server:
     ```bash
     # Using Python 3
     python -m http.server 8000
     
     # Or using Node.js
     npx http-server
     ```
   - Then open: `http://localhost:8000`

## File Structure

```
portfolio/
├── index.html          # Main HTML file
├── styles.css          # Styling
├── script.js           # Interactive features
├── README.md           # This file
└── assets/
    └── profile.jpg     # Your profile photo
```

## Customization Guide

### Update Contact Information
In `index.html`, find the contact section and update:
```html
<p>oshadhini@email.com</p>
<p>+94 (0) 123 456 7890</p>
<p>Sri Lanka</p>
```

### Update Projects
Replace the sample projects with your actual projects. Each project card includes:
- Title
- Description
- Technology tags
- Link to project

### Update Skills
Modify skill names and proficiency percentages:
```html
<span>JavaScript</span>
<div class="skill-bar">
    <div class="skill-progress" style="width: 85%"></div>
</div>
```

### Add More Certifications
Duplicate the cert-card and update:
```html
<div class="cert-card">
    <div class="cert-icon">
        <i class="fas fa-certificate"></i>
    </div>
    <h3>Your Certification Name</h3>
    <p>Description of your certification</p>
</div>
```

## Deployment Options

### 1. **GitHub Pages** (Free & Easy)
   - Push your files to a GitHub repository
   - Enable GitHub Pages in repository settings
   - Your site will be live at: `https://yourusername.github.io/portfolio`

### 2. **Netlify** (Free & Easy)
   - Sign up at netlify.com
   - Drag and drop your portfolio folder
   - Get a live URL instantly

### 3. **Vercel** (Free & Fast)
   - Sign up at vercel.com
   - Connect your GitHub repository or upload files
   - Automatic deployment on updates

### 4. **Web Hosting** (Custom Domain)
   - Use services like Bluehost, SiteGround, or Hostinger
   - Upload files via FTP
   - Configure custom domain

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Tips for Best Results

1. **Profile Photo**: Use a professional headshot with good lighting
2. **Content**: Keep descriptions concise and impactful
3. **Projects**: Include links to GitHub repositories or live demos
4. **Colors**: Customize the gradient colors to match your personal brand
5. **Contact Info**: Make it easy for visitors to reach you
6. **Regular Updates**: Keep your portfolio fresh with new projects and skills

## Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Modern styling with gradients and animations
- **JavaScript**: Interactivity and smooth scrolling
- **Font Awesome**: Icons
- **Google Fonts**: Typography

## License

Feel free to use this template for your portfolio. No attribution required.

---

**Ready to showcase your work?** Start by updating your information and adding your profile photo!
