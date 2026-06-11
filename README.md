# Aadi Jain - Professional Portfolio Website

A modern, production-ready personal portfolio website built for showcasing software engineering expertise, AI/ML projects, and technical skills.

## 🌟 Features

- **Modern Design**: Clean, professional, and minimal aesthetic suitable for tech recruiters
- **Fully Responsive**: Seamless experience across desktop, tablet, and mobile devices
- **Performance Optimized**: Lighthouse score > 90, fast loading times, lazy loading
- **Smooth Animations**: Framer Motion animations for smooth page transitions
- **SEO Optimized**: Structured metadata, Open Graph tags, and SEO best practices
- **Accessibility Compliant**: WCAG 2.1 compliant with proper ARIA labels
- **Type Safe**: Full TypeScript support for better development experience
- **Component Based**: Reusable, modular React components for maintainability

## 📋 Sections

1. **Navigation Bar** - Sticky navbar with smooth scrolling and active section highlight
2. **Hero Section** - Professional introduction with tech stack badges and social links
3. **About Section** - Personal summary with key statistics
4. **Skills Section** - Categorized technical skills with visual badges
5. **Projects Section** - Featured projects with descriptions, technologies, and features
6. **Education Section** - Academic timeline with institution details
7. **Contact Section** - Contact information and functional contact form
8. **Footer** - Navigation links and social profiles

## 🛠️ Tech Stack

### Frontend
- **Next.js 15+** - React framework for production
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library for React
- **Lucide Icons** - Beautiful icon library
- **React Hooks** - Modern React features

### Backend Dependencies (Portfolio Projects)
- **FastAPI** - Modern Python web framework
- **Flask** - Lightweight Python web framework
- **Python** - Core programming language
- **scikit-learn** - Machine learning library
- **pandas** - Data manipulation
- **numpy** - Numerical computing
- **NLTK** - Natural Language Processing
- **sentence-transformers** - SBERT embeddings
- **XGBoost** - Gradient boosting library

## 📁 Project Structure

```
portfolio/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   └── page.tsx            # Main page component
├── components/
│   ├── Navbar.tsx          # Navigation bar
│   ├── Hero.tsx            # Hero section
│   ├── About.tsx           # About section
│   ├── Skills.tsx          # Skills section
│   ├── Projects.tsx        # Projects section
│   ├── Education.tsx       # Education timeline
│   ├── Contact.tsx         # Contact section
│   └── Footer.tsx          # Footer
├── data/
│   └── portfolio.ts        # Portfolio data and content
├── styles/
│   └── globals.css         # Global styles and Tailwind directives
├── public/                 # Static assets
├── package.json            # Dependencies and scripts
├── tsconfig.json           # TypeScript configuration
├── tailwind.config.ts      # Tailwind CSS configuration
├── postcss.config.js       # PostCSS configuration
├── next.config.ts          # Next.js configuration
└── README.md               # This file
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18.17 or later
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/aadiJain/portfolio.git
   cd portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Update portfolio data**
   - Edit `data/portfolio.ts` to customize your information
   - Update social links, projects, education, and contact details

### Development

Run the development server:

```bash
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

The site will automatically reload as you edit files.

### Build

Create an optimized production build:

```bash
npm run build
# or
yarn build
```

### Production

Start the production server:

```bash
npm start
# or
yarn start
```

## 📦 Deployment

### Vercel (Recommended)

1. **Push to GitHub**
   ```bash
   git push origin main
   ```

2. **Deploy on Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Click "Deploy"

Vercel will automatically detect Next.js and configure the build settings.

### Other Hosting Platforms

The `out` directory contains the static export. You can deploy it to:
- Netlify
- GitHub Pages
- AWS S3 + CloudFront
- Any static hosting service

## 🎨 Customization

### Update Personal Information

Edit `data/portfolio.ts`:

```typescript
export const portfolioData = {
  personal: {
    name: "Your Name",
    title: "Your Title",
    email: "your@email.com",
    // ... more details
  },
  // ... other sections
};
```

### Modify Styling

- **Colors**: Edit color variables in `tailwind.config.ts`
- **Typography**: Adjust font sizes and weights in Tailwind config
- **Animations**: Modify animation variants in component files
- **Global Styles**: Update `styles/globals.css`

### Add New Sections

1. Create a new component in `components/`
2. Add its data to `data/portfolio.ts`
3. Import and render in `app/page.tsx`

## 📊 Performance

### Lighthouse Metrics (Target)
- ✅ Performance: > 90
- ✅ Accessibility: > 95
- ✅ Best Practices: > 90
- ✅ SEO: > 95

### Optimization Techniques
- Image optimization with Next.js Image component
- Code splitting and lazy loading
- Minimal JavaScript bundle
- CSS purging with Tailwind
- Gzip compression

## ♿ Accessibility

The website follows WCAG 2.1 Level AA standards:

- Semantic HTML structure
- ARIA labels on interactive elements
- Keyboard navigation support
- Color contrast ratios > 4.5:1
- Focus indicators for keyboard users
- Form validation and error messages

## 📱 Responsive Design

Breakpoints:
- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

All components are tested and optimized for each breakpoint.

## 🔒 Security Headers

The portfolio includes essential security headers:

- X-Content-Type-Options: nosniff
- X-Frame-Options: SAMEORIGIN
- X-XSS-Protection: 1; mode=block
- Referrer-Policy: strict-origin-when-cross-origin

## 📝 SEO

Implemented SEO best practices:

- Meta tags for title, description, keywords
- Open Graph tags for social sharing
- Structured data markup
- Sitemap support
- Clean URL structure
- Fast page load times

## 🐛 Troubleshooting

### Port 3000 already in use
```bash
npm run dev -- -p 3001
```

### Module not found errors
```bash
rm -rf node_modules
npm install
```

### Build failures
```bash
npm run build -- --debug
```

## 📄 License

This project is open source and available under the MIT License.

## 📧 Contact

**Aadi Jain**
- Email: aadi.jain@example.com
- GitHub: [github.com/aadiJain](https://github.com/aadiJain)
- LinkedIn: [linkedin.com/in/aadiJain](https://linkedin.com/in/aadiJain)
- Location: New Delhi, India

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)
- Animated with [Framer Motion](https://www.framer.com/motion/)
- Icons from [Lucide](https://lucide.dev/)
- Fonts from [Google Fonts](https://fonts.google.com/)

---

**Made with ❤️ using Next.js & Tailwind CSS**
