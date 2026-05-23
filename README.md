# Pavakie Website

A modern Next.js 14 website built with TypeScript, Tailwind CSS, and Framer Motion for Pavakie - a leading software development and training company.

## 🚀 Features

### Core Features
- ⚡ **Next.js 14** with App Router and TypeScript
- 🎨 **Tailwind CSS** for styling with custom color scheme
- 🎯 **Framer Motion** for smooth animations and transitions
- 📱 **Fully Responsive** design for all devices
- 🔍 **SEO Optimized** with structured data and meta tags
- 📈 **Sitemap Generation** with next-sitemap
- 🖼️ **WebP Image Optimization** with next/image
- ♿ **Accessibility** compliant components

### Pages Structure
- **Home (`/`)** - Hero section, services overview, training highlight, testimonials slider, CTA banner
- **About (`/about`)** - Company story, core values, team, achievements
- **Services (`/services`)** - Web development, mobile apps, ERP solutions, billing software, custom software
- **Training (`/training`)** - Training programs with details and registration information
- **Portfolio (`/portfolio`)** - Case studies and projects with filtering capabilities
- **Blog (`/blog`)** - Articles and insights with featured content
- **Careers (`/careers`)** - Job openings, internships, company culture
- **Contact (`/contact`)** - Contact form, office information, interactive map placeholder

### Special Components
- **LinkedIn Post Carousel** - Swiper.js powered carousel with manual images support
- **Responsive Navigation** - Sticky navbar with mobile hamburger menu
- **Animated Sections** - Framer Motion reveal animations
- **Interactive Cards** - Hover effects on service and portfolio cards
- **Testimonials Slider** - Auto-playing testimonials with navigation controls

## 🛠️ Technologies Used

- **Frontend**: Next.js 14, React 19, TypeScript
- **Styling**: Tailwind CSS, Custom CSS animations
- **Animations**: Framer Motion
- **Icons**: Heroicons
- **Carousel**: Swiper.js
- **SEO**: next-seo, next-sitemap
- **Build Tools**: PostCSS, Autoprefixer
- **Linting**: ESLint with Next.js config

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd pavakie-website
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📜 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run postbuild` - Generate sitemap (runs automatically after build)

## 🎨 Customization

### Colors
The project uses a custom color scheme defined in `tailwind.config.js`:
- **Primary**: Blue color palette (50-900)
- **Background/Foreground**: CSS variables for theme support

### LinkedIn Carousel
1. Add your LinkedIn post images to `/public/linkedin-posts/`
2. Update the `linkedinPosts` array in `src/components/LinkedInPostCarousel.tsx`
3. Uncomment the Image component and remove the placeholder

### Content Management
- Update company information in the respective page files
- Modify testimonials in `src/components/sections/TestimonialsSlider.tsx`
- Customize services in `src/components/sections/ServicesOverview.tsx`
- Add your team information and photos in the About page

## 🔧 Configuration Files

- `next.config.js` - Next.js configuration with image optimization
- `tailwind.config.js` - Tailwind CSS configuration with custom theme
- `postcss.config.js` - PostCSS configuration for Tailwind
- `tsconfig.json` - TypeScript configuration
- `next-sitemap.config.mjs` - Sitemap generation configuration
- `.eslintrc.json` - ESLint configuration

## 📱 Mobile Responsiveness

The website is fully responsive with:
- Mobile-first design approach
- Hamburger menu for mobile navigation
- Responsive grid layouts
- Touch-friendly interactive elements
- Optimized images for different screen sizes

## 🎯 SEO Features

- Dynamic meta tags for each page
- Open Graph and Twitter Card support
- Structured data markup
- XML sitemap generation
- Robots.txt generation
- Canonical URLs
- Image optimization with WebP format

## 🚀 Deployment

The project is ready for deployment on platforms like:
- **Vercel** (recommended for Next.js)
- **Netlify**
- **AWS Amplify**
- **Traditional hosting** with Node.js support

### Environment Variables
Create a `.env.local` file for environment-specific configuration:
```env
SITE_URL=https://yourdomain.com
NEXT_PUBLIC_GA_ID=your-google-analytics-id
```

## 📄 Project Structure

```
src/
├── app/                    # App Router pages
│   ├── about/             # About page
│   ├── blog/              # Blog page
│   ├── careers/           # Careers page
│   ├── contact/           # Contact page
│   ├── portfolio/         # Portfolio page
│   ├── services/          # Services page
│   ├── training/          # Training page
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/            # Reusable components
│   ├── layout/           # Layout components
│   │   ├── Footer.tsx
│   │   └── Navbar.tsx
│   ├── sections/         # Page sections
│   │   ├── CTABanner.tsx
│   │   ├── HeroSection.tsx
│   │   ├── ServicesOverview.tsx
│   │   ├── TestimonialsSlider.tsx
│   │   └── TrainingHighlight.tsx
│   └── LinkedInPostCarousel.tsx
public/                    # Static assets
├── linkedin-posts/        # LinkedIn post images
├── logo.svg              # Company logo
└── logo-white.svg        # White variant logo
```

## 🤝 Contributing

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📧 Support

For support and questions, contact us at:
- Email: hello@pavakie.com
- Phone: +1 (555) 123-4567
- Website: https://pavakie.com

## 📝 License

This project is licensed under the ISC License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Next.js team for the amazing framework
- Tailwind CSS for the utility-first CSS framework
- Framer Motion for smooth animations
- Heroicons for beautiful icons
- Swiper.js for the carousel functionality

---

**Built with ❤️ by the Pavakie Team**
