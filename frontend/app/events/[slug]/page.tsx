import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  Calendar, 
  MapPin, 
  Clock, 
  Users, 
  ArrowLeft,
  ExternalLink,
  Phone,
  Mail,
  CalendarDays,
  Clock3
} from 'lucide-react'
import { getEventBySlug, eventsData } from '@/data/college'
import { generateMetadata as generatePageMetadata, generateEventSchema, generateBreadcrumbSchema } from '@/lib/metadata'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

interface EventPageProps {
  params: {
    slug: string
  }
}

export async function generateMetadata({ params }: EventPageProps): Promise<Metadata> {
  const event = getEventBySlug(params.slug)
  
  if (!event) {
    return {
      title: 'Event Not Found',
      description: 'The requested event could not be found.'
    }
  }

  return generatePageMetadata({
    title: event.title,
    description: event.description,
    keywords: [event.category, 'college event', 'engineering college', 'Sri Vasavi'],
    image: event.image || '/images/og-default.jpg',
    url: `/events/${event.slug}`
  })
}

export async function generateStaticParams() {
  return eventsData.map((event) => ({
    slug: event.slug,
  }))
}

export default function EventPage({ params }: EventPageProps) {
  const event = getEventBySlug(params.slug)

  if (!event) {
    notFound()
  }

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'academic':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
      case 'cultural':
        return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200'
      case 'technical':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
      case 'sports':
        return 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200'
      case 'workshop':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
    }
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-IN', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  const isEventUpcoming = (dateString: string) => {
    const eventDate = new Date(dateString)
    const today = new Date()
    return eventDate >= today
  }

  const isRegistrationOpen = () => {
    if (!event.registration || !event.registrationDeadline) return false
    const deadline = new Date(event.registrationDeadline)
    const today = new Date()
    return deadline >= today
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="container flex h-16 items-center justify-between px-4 md:px-6">
          <div className="flex items-center space-x-2">
            <Link href="/events" className="flex items-center space-x-2">
              <ArrowLeft className="h-4 w-4" />
              <span className="font-bold text-lg">Back to Events</span>
            </Link>
          </div>
          <div className="flex items-center space-x-4">
            <Button variant="outline" asChild>
              <Link href="/events">All Events</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/auth/login">Student Portal</Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Breadcrumb Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(generateBreadcrumbSchema([
            { name: 'Home', url: '/' },
            { name: 'Events', url: '/events' },
            { name: event.title, url: `/events/${event.slug}` }
          ])),
        }}
      />

      {/* Event Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(generateEventSchema(event)),
        }}
      />

      {/* Hero Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="mb-8">
            <div className="flex items-center space-x-2 mb-4">
              <Badge className={getCategoryColor(event.category)}>
                {event.category.charAt(0).toUpperCase() + event.category.slice(1)}
              </Badge>
              {event.featured && (
                <Badge variant="outline">Featured Event</Badge>
              )}
              {!isEventUpcoming(event.date) && (
                <Badge variant="outline" className="text-red-600">
                  Past Event
                </Badge>
              )}
            </div>
            
            <h1 className="text-3xl md:text-4xl font-bold mb-4">
              {event.title}
            </h1>
            
            <p className="text-lg text-muted-foreground mb-6">
              {event.description}
            </p>
          </div>

          {/* Event Details Grid */}
          <div className="grid md:grid-cols-2 gap-8 mb-8">
            {/* Left Column - Event Info */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Calendar className="h-5 w-5" />
                    <span>Event Details</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <CalendarDays className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <p className="font-medium">Date</p>
                      <p className="text-sm text-muted-foreground">{formatDate(event.date)}</p>
                      {event.endDate && (
                        <p className="text-sm text-muted-foreground">
                          to {formatDate(event.endDate)}
                        </p>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <Clock3 className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <p className="font-medium">Time</p>
                      <p className="text-sm text-muted-foreground">{event.time}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <MapPin className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <p className="font-medium">Location</p>
                      <p className="text-sm text-muted-foreground">{event.location}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Registration Section */}
              {event.registration && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Users className="h-5 w-5" />
                      <span>Registration</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {isRegistrationOpen() ? (
                      <>
                        <p className="text-sm text-muted-foreground">
                          Registration is open for this event.
                        </p>
                        {event.registrationDeadline && (
                          <p className="text-sm text-muted-foreground">
                            <strong>Deadline:</strong> {new Date(event.registrationDeadline).toLocaleDateString()}
                          </p>
                        )}
                        <Button className="w-full">
                          Register Now
                        </Button>
                      </>
                    ) : (
                      <>
                        <p className="text-sm text-muted-foreground">
                          Registration for this event is closed.
                        </p>
                        {event.registrationDeadline && (
                          <p className="text-sm text-muted-foreground">
                            <strong>Registration closed on:</strong> {new Date(event.registrationDeadline).toLocaleDateString()}
                          </p>
                        )}
                      </>
                    )}
                  </CardContent>
                </Card>
              )}

              {/* Contact Information */}
              {event.contactPerson && event.contactEmail && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Phone className="h-5 w-5" />
                      <span>Contact</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <Users className="h-4 w-4 text-muted-foreground" />
                      <div>
                        <p className="font-medium">{event.contactPerson}</p>
                        <p className="text-sm text-muted-foreground">Event Coordinator</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-3">
                      <Mail className="h-4 w-4 text-muted-foreground" />
                      <a 
                        href={`mailto:${event.contactEmail}`}
                        className="text-sm text-primary hover:underline"
                      >
                        {event.contactEmail}
                      </a>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>

            {/* Right Column - Event Content */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Event Description</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="prose prose-sm max-w-none">
                    <p className="text-muted-foreground leading-relaxed">
                      {event.content}
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Event Image Placeholder */}
              {event.image && (
                <Card>
                  <CardContent className="p-0">
                    <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
                      <div className="text-center text-muted-foreground">
                        <Calendar className="h-12 w-12 mx-auto mb-2" />
                        <p className="text-sm">Event Image</p>
                        <p className="text-xs">Image placeholder for {event.title}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Quick Actions */}
              <Card>
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button variant="outline" className="w-full" asChild>
                    <Link href="/events">
                      <ArrowLeft className="h-4 w-4 mr-2" />
                      Back to All Events
                    </Link>
                  </Button>
                  
                  <Button variant="outline" className="w-full" asChild>
                    <Link href="/">
                      <ExternalLink className="h-4 w-4 mr-2" />
                      Visit Homepage
                    </Link>
                  </Button>
                  
                  <Button className="w-full" asChild>
                    <Link href="/auth/login">
                      Access Student Portal
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Related Events */}
          <div className="border-t border-border pt-8">
            <h2 className="text-2xl font-bold mb-6">Related Events</h2>
            <div className="grid md:grid-cols-3 gap-4">
              {eventsData
                .filter(e => e.id !== event.id && e.category === event.category)
                .slice(0, 3)
                .map((relatedEvent) => (
                  <Card key={relatedEvent.id} className="hover:shadow-md transition-shadow">
                    <CardHeader>
                      <div className="flex items-center justify-between mb-2">
                        <Badge className={getCategoryColor(relatedEvent.category)}>
                          {relatedEvent.category}
                        </Badge>
                      </div>
                      <CardTitle className="text-sm">{relatedEvent.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2 text-xs text-muted-foreground">
                        <div className="flex items-center space-x-2">
                          <Calendar className="h-3 w-3" />
                          <span>{new Date(relatedEvent.date).toLocaleDateString()}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <MapPin className="h-3 w-3" />
                          <span>{relatedEvent.location}</span>
                        </div>
                      </div>
                      <Button size="sm" variant="outline" className="w-full mt-3" asChild>
                        <Link href={`/events/${relatedEvent.slug}`}>
                          View Details
                        </Link>
                      </Button>
                    </CardContent>
                  </Card>
                ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
