# Portfolio Website

A modern, interactive portfolio website built with React and Vite. Showcases projects, skills, and contact information with smooth animations and responsive design.

## Features

- **Responsive Design**: Fully responsive layout that works seamlessly on desktop, tablet, and mobile devices
- **Project Showcase**: Interactive project cards that redirect to project repositories or live demos
- **Skills Display**: Visual representation of technical skills with proficiency levels
- **Smooth Animations**: Scroll reveal effects and smooth transitions for enhanced user experience
- **Contact Section**: Easy access to social profiles and resume download
- **Custom Cursor**: Custom cursor animation for better visual appeal
- **Navigation Bar**: Fixed navigation with scroll detection for better UX
- **Performance Optimized**: Built with Vite for fast development and optimized production builds

## Tech Stack

- **Frontend Framework**: React 18
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **3D Graphics**: Three.js
- **State Management**: Redux Toolkit
- **Real-time Communication**: Socket.io

## Installation

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Setup

1. Clone the repository
```bash
git clone <repository-url>
cd PortfolioReact
```

2. Install dependencies
```bash
npm install
```

3. Start development server
```bash
npm run dev
```

4. Build for production
```bash
npm run build
```

5. Preview production build
```bash
npm run preview
```

## Project Structure

```
src/
├── app/
│   ├── App.jsx                 # Main app component
│   ├── App.css                 # Global styles
│   ├── components/
│   │   ├── NavBar.jsx          # Navigation component
│   │   ├── HeroSection.jsx     # Hero/landing section
│   │   ├── AboutSection.jsx    # About me section
│   │   ├── WorkSection.jsx     # Projects showcase
│   │   ├── SkillsSection.jsx   # Technical skills
│   │   ├── ContactSection.jsx  # Contact information
│   │   ├── Footer.jsx          # Footer component
│   │   ├── ScrollReveal.jsx    # Scroll animation wrapper
│   │   ├── ThreeScene.jsx      # 3D background scene
│   │   ├── CustomCursor.jsx    # Custom cursor component
│   │   ├── ProgressBar.jsx     # Progress indicator
│   │   └── SectionHeader.jsx   # Section header component
│   └── data/
│       └── portfolioData.js    # All portfolio data (projects, skills, links)
├── assets/                     # Images and static files
└── main.jsx                    # Entry point
```

## Key Features Breakdown

### 1. Navigation
- Sticky navigation bar that appears at the top
- Links to main sections: About, Work, Skills, Contact
- Resume download button
- Responsive mobile menu

### 2. Hero Section
- Eye-catching landing section with 3D background
- Call-to-action button
- Animated statistics (projects, technologies, AI apps, hackathon wins)

### 3. Projects Section
- Grid layout of all projects
- Each project card shows:
  - Project tag/category
  - Title
  - Description
  - Year
- Click any project to open repository or live demo in new tab

### 4. Skills Section
- Categorized technical skills
- Visual progress bars showing proficiency levels
- Covers: JavaScript/Java, React, Node.js, MongoDB, REST APIs, Redux, CSS, Git, etc.

### 5. Contact Section
- Direct links to:
  - Email
  - LinkedIn
  - GitHub
- Resume download functionality

## Configuration

### Adding Projects

Edit `src/app/data/portfolioData.js` and add new projects to the `projects` array:

```javascript
{
  tag: 'Category',
  title: 'Project Name',
  description: 'Project description',
  year: 'Year',
  link: 'https://link-to-project.com'
}
```

### Updating Skills

Edit the `skills` array in `src/app/data/portfolioData.js`:

```javascript
{ name: 'Skill Name', level: 85 }  // level is 0-100
```

### Contact Links

Update `contactLinks` array to modify social media and contact information.

## Portfolio Data

All portfolio content is centralized in `src/app/data/portfolioData.js` for easy management:
- Navigation links
- Project information
- Skills and proficiency levels
- Contact information
- Statistics

## Animations & Effects

- **Scroll Reveal**: Elements animate in as you scroll down the page
- **3D Background**: Interactive Three.js scene in hero section
- **Custom Cursor**: Animated cursor following mouse movement
- **Smooth Transitions**: CSS transitions on interactive elements
- **Framer Motion**: Advanced animations for enhanced UX

## Development

### Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

### Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Deployment

The project can be deployed to various platforms:

### Vercel
```bash
npm i -g vercel
vercel
```

### Netlify
Connect your GitHub repository to Netlify for automatic deployments.

### Traditional Hosting
```bash
npm run build
# Upload the 'dist' folder to your hosting provider
```

## Performance

- Lazy loading for images
- Code splitting with Vite
- Optimized animations
- Mobile-first responsive design
- Lighthouse optimized

## Future Enhancements

- Blog section
- Project filtering
- Dark mode toggle
- Internationalization (i18n)
- CMS integration for content management

## License

This project is open source and available for personal use.

## Author

**Pranav Choudhary**

- GitHub: [@Pranav-Choudhary-35](https://github.com/Pranav-Choudhary-35)
- LinkedIn: [pranav-cse](https://www.linkedin.com/in/pranav-cse/)
- Email: pranavchoudhary498@gmail.com

---

Built with React + Vite | Portfolio Website
