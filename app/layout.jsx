import './globals.css';
import { inter, spaceGrotesk, jetbrainsMono } from '@/lib/fonts';
import { site } from '@/data/site';
import ThemeScript from '@/components/ThemeScript';

export const metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.role}`,
    template: `%s · ${site.name}`,
  },
  description: site.summary,
  keywords: [
    'Enrique Farreras',
    'Front-End Developer',
    'React Developer',
    'Next.js Developer',
    'WordPress Developer',
    'Tailwind CSS',
    'Venezuela',
    'Remote Developer',
    'Portfolio',
  ],
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: site.url,
    siteName: `${site.name} — Portfolio`,
    title: `${site.name} — ${site.role}`,
    description: site.tagline,
  },
  twitter: {
    card: 'summary_large_image',
    title: `${site.name} — ${site.role}`,
    description: site.tagline,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  category: 'technology',
};

export const viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#0d0d0d' },
    { media: '(prefers-color-scheme: light)', color: '#f9f9f7' },
  ],
  width: 'device-width',
  initialScale: 1,
};

/** schema.org Person — helps search engines build a knowledge panel. */
function JsonLd() {
  const json = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: site.name,
    jobTitle: site.role,
    email: `mailto:${site.email}`,
    url: site.url,
    description: site.summary,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Caracas',
      addressCountry: 'VE',
    },
    worksFor: {
      '@type': 'Organization',
      name: site.currentRole.company,
    },
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: 'Universidad de Oriente',
    },
    knowsAbout: [
      'React',
      'Next.js',
      'JavaScript',
      'WordPress',
      'Tailwind CSS',
      'Front-End Development',
    ],
    sameAs: [
      site.socials.github,
      site.socials.linkedin,
      site.socials.behance,
    ],
  };

  return (
    <script
      type="application/ld+json"
      // Serialized server-side from a static object — no user input involved.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(json) }}
    />
  );
}

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body className="font-sans antialiased">
        <ThemeScript />
        <JsonLd />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100]
                     focus:rounded-full focus:bg-accent focus:px-5 focus:py-2.5 focus:text-sm
                     focus:font-semibold focus:text-white"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
