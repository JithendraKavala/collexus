import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  Calendar, 
  MapPin, 
  Clock, 
  Users, 
  Filter,
  Search,
  ArrowRight
} from 'lucide-react'
import { eventsData, getUpcomingEvents } from '@/data/college'
import { generateMetadata, generateEventSchema, generateBreadcrumbSchema } from '@/lib/metadata'
import type { Metadata } from 'next'
import Header from '@/components/header'
import Footer from '@/components/footer'

export const metadata: Metadata = generateMetadata({
  title: 'Events',
  description: 'Discover upcoming academic, cultural, technical, and sports events at Sri Vasavi Engineering College.',
  keywords: ['college events', 'academic events', 'technical festivals', 'cultural programs', 'workshops'],
  url: '/events'
})

export default function EventsPage() {
  const upcomingEvents = getUpcomingEvents()
  const allEvents = eventsData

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

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Breadcrumb Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(generateBreadcrumbSchema([
            { name: 'Home', url: '/' },
            { name: 'Events', url: '/events' }
          ])),
        }}
      />

      {/* Hero Section */}
      <section className="py-16 px-4 text-center bg-muted/30">
        <div className="container mx-auto max-w-4xl">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            College Events & Activities
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Discover exciting academic, cultural, technical, and sports events happening at our campus.
            Stay updated with the latest happenings and participate in enriching experiences.
          </p>
          
          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">{upcomingEvents.length}</div>
              <div className="text-sm text-muted-foreground">Upcoming</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">{allEvents.filter(e => e.category === 'technical').length}</div>
              <div className="text-sm text-muted-foreground">Technical</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">{allEvents.filter(e => e.category === 'cultural').length}</div>
              <div className="text-sm text-muted-foreground">Cultural</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">{allEvents.filter(e => e.category === 'academic').length}</div>
              <div className="text-sm text-muted-foreground">Academic</div>
            </div>
          </div>
        </div>
      </section>

      {/* Events Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          {/* Filters */}
          <div className="flex flex-col sm:flex-row items-center justify-between mb-8 gap-4">
            <div className="flex items-center space-x-2">
              <Filter className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm font-medium">Filter by:</span>
              <div className="flex flex-wrap gap-2">
                {['all', 'academic', 'cultural', 'technical', 'sports', 'workshop'].map((category) => (
                  <Badge 
                    key={category} 
                    variant="outline" 
                    className="cursor-pointer hover:bg-primary hover:text-primary-foreground"
                  >
                    {category.charAt(0).toUpperCase() + category.slice(1)}
                  </Badge>
                ))}
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <Search className="h-4 w-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search events..."
                className="px-3 py-2 border border-border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>
          </div>

          {/* Events Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {allEvents.map((event) => (
              <Card key={event.id} className="hover:shadow-lg transition-shadow group">
                <CardHeader>
                  <div className="flex items-center justify-between mb-3">
                    <Badge className={getCategoryColor(event.category)}>
                      {event.category.charAt(0).toUpperCase() + event.category.slice(1)}
                    </Badge>
                    {event.featured && (
                      <Badge variant="outline" className="text-xs">
                        Featured
                      </Badge>
                    )}
                  </div>
                  
                  <CardTitle className="text-lg group-hover:text-primary transition-colors">
                    {event.title}
                  </CardTitle>
                  
                  <CardDescription className="line-clamp-2">
                    {event.description}
                  </CardDescription>
                </CardHeader>
                
                <CardContent className="space-y-4">
                  <div className="space-y-2 text-sm text-muted-foreground">
                    <div className="flex items-center space-x-2">
                      <Calendar className="h-4 w-4" />
                      <span>{formatDate(event.date)}</span>
                    </div>
                    
                    {event.endDate && (
                      <div className="flex items-center space-x-2">
                        <Clock className="h-4 w-4" />
                        <span>Ends: {formatDate(event.endDate)}</span>
                      </div>
                    )}
                    
                    <div className="flex items-center space-x-2">
                      <Clock className="h-4 w-4" />
                      <span>{event.time}</span>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <MapPin className="h-4 w-4" />
                      <span>{event.location}</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      {event.registration && (
                        <Badge variant="outline" className="text-xs">
                          Registration Open
                        </Badge>
                      )}
                      {!isEventUpcoming(event.date) && (
                        <Badge variant="outline" className="text-xs text-red-600">
                          Past Event
                        </Badge>
                      )}
                    </div>
                    
                    <Button size="sm" variant="outline" asChild>
                      <Link href={`/events/${event.slug}`}>
                        View Details <ArrowRight className="ml-1 h-3 w-3" />
                      </Link>
                    </Button>
                  </div>
                  
                  {event.registration && event.registrationDeadline && (
                    <div className="pt-3 border-t border-border">
                      <p className="text-xs text-muted-foreground">
                        Registration deadline: {new Date(event.registrationDeadline).toLocaleDateString()}
                      </p>
                      <Button size="sm" className="w-full mt-2">
                        Register Now
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>

          {/* No Events State */}
          {allEvents.length === 0 && (
            <div className="text-center py-12">
              <Calendar className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-lg font-semibold mb-2">No Events Found</h3>
              <p className="text-muted-foreground mb-4">
                There are no events scheduled at the moment.
              </p>
              <Button variant="outline" asChild>
                <Link href="/">Back to Home</Link>
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold mb-6">
            Want to Stay Updated?
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Access the student portal to get personalized event notifications and manage your registrations.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild>
              <Link href="/auth/login">Access Student Portal</Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link href="/">Back to Home</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Event Schema for SEO */}
      {allEvents.map((event) => (
        <script
          key={event.id}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(generateEventSchema(event)),
          }}
        />
      ))}
      <Footer />
    </div>
  )
}
