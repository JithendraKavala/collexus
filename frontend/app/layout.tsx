import type { Metadata } from 'next'
import './globals.css'
import { ThemeProvider } from '@/components/theme-provider'
import { collegeData } from '@/data/college'

// Use system fonts as fallback
const inter = { className: 'font-sans' }

export const metadata: Metadata = {
  title: collegeData.fullName,
  description: collegeData.description,
  keywords: [
    'Sri Vasavi Engineering College',
    'Engineering College',
    'JNTUK',
    'AICTE approved',
    'NBA accredited',
    'Tadepalligudem',
    'Andhra Pradesh',
    'Engineering Education'
  ].join(', '),
  authors: [{ name: collegeData.name }],
  creator: collegeData.name,
  publisher: collegeData.name,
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
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://srivasaviengg.ac.in',
    siteName: collegeData.name,
    title: collegeData.fullName,
    description: collegeData.description,
    images: [
      {
        url: '/images/og-default.jpg',
        width: 1200,
        height: 630,
        alt: collegeData.name,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: collegeData.fullName,
    description: collegeData.description,
    images: ['/images/og-default.jpg'],
    creator: '@srivasaviengg',
    site: '@srivasaviengg',
  },
  alternates: {
    canonical: 'https://srivasaviengg.ac.in',
  },
  verification: {
    google: 'your-google-verification-code',
    yandex: 'your-yandex-verification-code',
    yahoo: 'your-yahoo-verification-code',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'EducationalOrganization',
    name: collegeData.fullName,
    alternateName: collegeData.name,
    description: collegeData.description,
    url: collegeData.contact.website,
    logo: 'https://srivasaviengg.ac.in/images/logo.png',
    foundingDate: collegeData.established,
    address: {
      '@type': 'PostalAddress',
      streetAddress: collegeData.address.street,
      addressLocality: collegeData.address.city,
      addressRegion: collegeData.address.state,
      postalCode: collegeData.address.pincode,
      addressCountry: collegeData.address.country,
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: collegeData.contact.phone[0],
      email: collegeData.contact.email,
      contactType: 'customer service',
      areaServed: collegeData.address.state,
      availableLanguage: 'English',
    },
    sameAs: [
      collegeData.social.facebook,
      collegeData.social.twitter,
      collegeData.social.linkedin,
      collegeData.social.youtube,
    ].filter(Boolean),
    department: collegeData.departments.map(dept => ({
      '@type': 'Organization',
      name: dept,
      parentOrganization: {
        '@type': 'EducationalOrganization',
        name: collegeData.name,
      },
    })),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Academic Programs',
      itemListElement: collegeData.departments.map(dept => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'EducationalProgram',
          name: dept,
          provider: {
            '@type': 'EducationalOrganization',
            name: collegeData.name,
          },
        },
      })),
    },
  }

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
      </head>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
