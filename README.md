# Tushar Talan - Portfolio Website

A modern, responsive, and professional portfolio website built with React.js and Tailwind CSS.

## Features

- 🌓 **Dark/Light Theme** - Toggle between dark and light modes
- 📱 **Fully Responsive** - Optimized for mobile, tablet, and desktop
- 🎨 **Modern UI/UX** - Clean, professional design with smooth animations
- ⚡ **Fast Performance** - Built with Vite for optimal performance
- 🎯 **SEO Friendly** - Semantic HTML and proper meta tags
- 🎭 **Smooth Animations** - Engaging transitions and hover effects

## Tech Stack

- **React.js** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **React Icons** - Icon library

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository or navigate to the project directory
2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
portfolio/
├── src/
│   ├── components/      # React components
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Skills.jsx
│   │   ├── Experience.jsx
│   │   ├── Projects.jsx
│   │   ├── Education.jsx
│   │   ├── Contact.jsx
│   │   └── Footer.jsx
│   ├── context/         # React context
│   │   └── ThemeContext.jsx
│   ├── App.jsx          # Main app component
│   ├── main.jsx         # Entry point
│   └── index.css        # Global styles
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## Customization

### Update Personal Information

Edit the following files to update your personal information:

- **Hero Section**: `src/components/Hero.jsx`
- **About Section**: `src/components/About.jsx`
- **Skills**: `src/components/Skills.jsx`
- **Experience**: `src/components/Experience.jsx`
- **Projects**: `src/components/Projects.jsx`
- **Education**: `src/components/Education.jsx`
- **Contact**: `src/components/Contact.jsx`

### Change Theme Colors

Edit `tailwind.config.js` to customize the color scheme:

```javascript
colors: {
  primary: {
    // Update these values to your preferred colors
  }
}
```

### Add Your Projects

Update the `projects` array in `src/components/Projects.jsx` with your actual projects.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is open source and available under the MIT License.

## Contact

Tushar Talan
- Email: tushartalan158@gmail.com
- LinkedIn: [linkedin.com/in/tushartalan](https://linkedin.com/in/tushartalan)
- GitHub: [github.com/tushartalan](https://github.com/tushartalan)

