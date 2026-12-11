// Ordered strongest first — this is the order the grid renders in.
// Only projects that are being actively grown into real applications live here;
// older practice builds stay on GitHub.
export const projects = [
  {
    id: 'petshop',
    title: "Pet's Shop",
    tag: 'E-commerce',
    description:
      'A pet-food storefront rebuilt from a static React landing into a typed Next.js app: a 38-product catalog with URL-driven filters, sorting and pagination, statically generated product pages with reviews, and a persistent cart. Cart and filter logic are pure functions covered by 55 Vitest tests.',
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS 4', 'Vitest'],
    image: '/projects/petshop.png',
    alt: "Pet's Shop catalog with category and brand filters, a sort menu and product cards showing ratings and discounts",
    demo: 'https://glittery-lokum-f2cdd8.netlify.app/',
    repo: 'https://github.com/kikenriq/pets-shop',
    featured: true,
  },
  {
    id: 'analytix',
    title: 'AnalytiX',
    tag: 'SaaS Landing',
    description:
      'Landing page for an analytics platform, built with TypeScript and accessible Radix UI primitives, with smooth scrolling and motion-driven section reveals.',
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Radix UI'],
    image: '/projects/analytix.jpg',
    alt: 'AnalytiX landing page showing a dark hero above an analytics dashboard with revenue and sales metrics',
    demo: 'https://analytix-saas-landing-page-gamma.vercel.app/',
    repo: 'https://github.com/kikenriq/analytix-saas-landing-page',
    featured: true,
  },
  {
    id: 'carland',
    title: 'Carland Rentals',
    tag: 'Web App',
    description:
      'A car-rental platform with location, date and hour pickers, built around a bold high-contrast interface.',
    stack: ['React', 'Tailwind CSS'],
    image: '/projects/carland.jpg',
    alt: 'Carland Rentals homepage showing a red car beside the headline Explore the Finest Global Offers',
    demo: 'https://carland-rouge.vercel.app/',
    repo: 'https://github.com/kikenriq/carland',
    featured: true,
  },
];
