import { Metadata } from 'next'
import { collegeData } from '@/data/college'

export interface PageMetadata {
  title: string
  description: string
  keywords?: string[]
  image?: string
  url?: string
}

export function generateMetadata({
  title,
  description,
  keywords = [],
  image = '/images/og-default.jpg',
  url
}: PageMetadata): Metadata {
  const fullTitle = `${title} | ${collegeData.name}`
  const fullDescription = `${description} ${collegeData.description}`
  
  const baseKeywords = [
    'Sri Vasavi Engineering College',
    'Engineering College',
    'JNTUK',
    'AICTE approved',
    'NBA accredited',
    'Tadepalligudem',
    'Andhra Pradesh',
    'Engineering Education'
  ]
  
  const allKeywords = [...baseKeywords, ...keywords].join(', ')

  return {
    title: fullTitle,
    description: fullDescription,
    keywords: allKeywords,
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
      url: url || 'https://srivasaviengg.ac.in',
      siteName: collegeData.name,
      title: fullTitle,
      description: fullDescription,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: fullTitle,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description: fullDescription,
      images: [image],
      creator: '@srivasaviengg',
      site: '@srivasaviengg',
    },
    alternates: {
      canonical: url || 'https://srivasaviengg.ac.in',
    },
    verification: {
      google: 'your-google-verification-code',
      yandex: 'your-yandex-verification-code',
      yahoo: 'your-yahoo-verification-code',
    },
  }
}

export function generateOrganizationSchema() {
  return {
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
}

export function generateEventSchema(event: any) {
  const startDate = new Date(event.date).toISOString()
  const endDate = event.endDate ? new Date(event.endDate).toISOString() : startDate
  
  return {
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: event.title,
    description: event.description,
    startDate: startDate,
    endDate: endDate,
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    location: {
      '@type': 'Place',
      name: event.location,
      address: {
        '@type': 'PostalAddress',
        streetAddress: collegeData.address.street,
        addressLocality: collegeData.address.city,
        addressRegion: collegeData.address.state,
        postalCode: collegeData.address.pincode,
        addressCountry: collegeData.address.country,
      },
    },
    organizer: {
      '@type': 'EducationalOrganization',
      name: collegeData.name,
      url: collegeData.contact.website,
    },
    offers: event.registration ? {
      '@type': 'Offer',
      availability: 'https://schema.org/InStock',
      validFrom: new Date().toISOString(),
      validThrough: event.registrationDeadline ? new Date(event.registrationDeadline).toISOString() : startDate,
      price: '0',
      priceCurrency: 'INR',
    } : undefined,
    image: event.image ? `https://srivasaviengg.ac.in${event.image}` : undefined,
    category: event.category,
    keywords: [event.category, 'engineering', 'education', 'college event'],
  }
}

export function generateBreadcrumbSchema(items: Array<{ name: string; url: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  }
}















