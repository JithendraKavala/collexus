'use client'

import { useState, useEffect } from 'react'
import { 
  BookOpen,
  Search,
  Filter,
  Eye,
  Download,
  Clock,
  User,
  Calendar,
  Star
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

interface Book {
  id: number
  title: string
  author: string
  isbn: string
  category: string
  publisher: string
  year: number
  copies: number
  available: number
  location: string
  description: string
  rating: number
  coverImage?: string
}

export default function LibrarySearchPage() {
  const [books, setBooks] = useState<Book[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<string>('all')

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const mockBooks: Book[] = [
          {
            id: 1,
            title: 'Data Structures and Algorithms in Java',
            author: 'Robert Lafore',
            isbn: '978-0133008846',
            category: 'Computer Science',
            publisher: 'Pearson',
            year: 2017,
            copies: 5,
            available: 3,
            location: 'Shelf A-101',
            description: 'Comprehensive guide to data structures and algorithms with Java implementation.',
            rating: 4.5
          },
          {
            id: 2,
            title: 'Database System Concepts',
            author: 'Abraham Silberschatz',
            isbn: '978-0073523323',
            category: 'Computer Science',
            publisher: 'McGraw-Hill',
            year: 2019,
            copies: 3,
            available: 1,
            location: 'Shelf A-102',
            description: 'Fundamental concepts of database systems and their applications.',
            rating: 4.8
          },
          {
            id: 3,
            title: 'Computer Networks: A Systems Approach',
            author: 'Larry L. Peterson',
            isbn: '978-0123850591',
            category: 'Computer Science',
            publisher: 'Morgan Kaufmann',
            year: 2011,
            copies: 4,
            available: 2,
            location: 'Shelf A-103',
            description: 'Comprehensive textbook on computer networking principles and protocols.',
            rating: 4.6
          },
          {
            id: 4,
            title: 'Software Engineering: A Practitioner\'s Approach',
            author: 'Roger S. Pressman',
            isbn: '978-0078022128',
            category: 'Computer Science',
            publisher: 'McGraw-Hill',
            year: 2014,
            copies: 2,
            available: 0,
            location: 'Shelf A-104',
            description: 'Practical approach to software engineering principles and practices.',
            rating: 4.3
          },
          {
            id: 5,
            title: 'Machine Learning: A Probabilistic Perspective',
            author: 'Kevin P. Murphy',
            isbn: '978-0262018029',
            category: 'Computer Science',
            publisher: 'MIT Press',
            year: 2012,
            copies: 3,
            available: 1,
            location: 'Shelf A-105',
            description: 'Advanced machine learning concepts with probabilistic foundations.',
            rating: 4.7
          }
        ]
        
        setBooks(mockBooks)
      } catch (error) {
        console.error('Failed to fetch books:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchBooks()
  }, [])

  const filteredBooks = books.filter(book => {
    const matchesCategory = selectedCategory === 'all' || book.category === selectedCategory
    const matchesSearch = book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         book.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         book.isbn.includes(searchTerm)
    
    return matchesCategory && matchesSearch
  })

  const categories = Array.from(new Set(books.map(b => b.category)))

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center space-y-4">
          <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-muted-foreground">Loading library catalog...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Library Book Search</h1>
          <p className="text-muted-foreground">
            Search and browse the library catalog
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm">
            <Eye className="h-4 w-4 mr-2" />
            My Borrowed Books
          </Button>
        </div>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardHeader>
          <CardTitle>Search Books</CardTitle>
          <CardDescription>
            Find books by title, author, or ISBN
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center space-x-4">
            <div className="relative flex-1">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by title, author, or ISBN..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-8"
              />
            </div>
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {categories.map((category) => (
                  <SelectItem key={category} value={category}>{category}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Search Results */}
      <Card>
        <CardHeader>
          <CardTitle>Search Results</CardTitle>
          <CardDescription>
            {filteredBooks.length} books found
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredBooks.map((book) => (
              <div key={book.id} className="p-4 rounded-lg border">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <h4 className="font-medium">{book.title}</h4>
                      <Badge variant="outline" className="text-xs">
                        {book.category}
                      </Badge>
                      {book.available > 0 ? (
                        <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                          Available
                        </Badge>
                      ) : (
                        <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">
                          Not Available
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">{book.description}</p>
                    <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                      <span className="flex items-center space-x-1">
                        <User className="h-3 w-3" />
                        <span>{book.author}</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <BookOpen className="h-3 w-3" />
                        <span>ISBN: {book.isbn}</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <Calendar className="h-3 w-3" />
                        <span>{book.year}</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <Star className="h-3 w-3" />
                        <span>{book.rating}/5</span>
                      </span>
                    </div>
                  </div>
                  <div className="text-right ml-4">
                    <div className="text-sm text-muted-foreground">Availability</div>
                    <div className="font-medium text-green-600">{book.available}/{book.copies}</div>
                    <div className="text-sm text-muted-foreground">copies</div>
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm mb-4">
                  <div>
                    <p className="text-muted-foreground">Publisher</p>
                    <p className="font-medium">{book.publisher}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Location</p>
                    <p className="font-medium">{book.location}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Total Copies</p>
                    <p className="font-medium">{book.copies}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Available</p>
                    <p className="font-medium text-green-600">{book.available}</p>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Button variant="outline" size="sm">
                      <Eye className="h-4 w-4 mr-2" />
                      View Details
                    </Button>
                    <Button variant="outline" size="sm">
                      <Download className="h-4 w-4 mr-2" />
                      Download Info
                    </Button>
                  </div>
                  {book.available > 0 ? (
                    <Button size="sm">
                      <BookOpen className="h-4 w-4 mr-2" />
                      Borrow Book
                    </Button>
                  ) : (
                    <Button size="sm" variant="outline" disabled>
                      <Clock className="h-4 w-4 mr-2" />
                      Not Available
                    </Button>
                  )}
                </div>
              </div>
            ))}
            
            {filteredBooks.length === 0 && (
              <div className="text-center py-8">
                <BookOpen className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">No books found for the selected criteria.</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

