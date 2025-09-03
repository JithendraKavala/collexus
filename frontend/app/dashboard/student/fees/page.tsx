'use client'

import { useState, useEffect } from 'react'
import { 
  CreditCard,
  DollarSign,
  Calendar,
  Receipt,
  AlertCircle,
  CheckCircle,
  Clock,
  Download,
  Eye,
  Printer,
  Plus,
  Filter,
  Search
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Progress } from '@/components/ui/progress'
import { Separator } from '@/components/ui/separator'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

interface FeeStructure {
  id: number
  semester: number
  academicYear: string
  totalAmount: number
  paidAmount: number
  dueAmount: number
  dueDate: string
  status: 'paid' | 'partial' | 'unpaid' | 'overdue'
  breakdown: FeeBreakdown[]
}

interface FeeBreakdown {
  id: number
  category: string
  amount: number
  paidAmount: number
  dueAmount: number
  status: 'paid' | 'partial' | 'unpaid'
}

interface FeeTransaction {
  id: number
  date: string
  amount: number
  paymentMethod: string
  transactionId: string
  status: 'success' | 'pending' | 'failed'
  description: string
  receiptUrl?: string
}

interface FeeSummary {
  totalFees: number
  totalPaid: number
  totalDue: number
  overdueAmount: number
  upcomingDue: number
  nextDueDate: string
  paymentHistory: FeeTransaction[]
}

export default function FeesPage() {
  const [feeSummary, setFeeSummary] = useState<FeeSummary | null>(null)
  const [feeStructures, setFeeStructures] = useState<FeeStructure[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedSemester, setSelectedSemester] = useState<number>(4)
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    const fetchFees = async () => {
      try {
        // Mock data - replace with actual API call
        const mockFeeSummary: FeeSummary = {
          totalFees: 150000,
          totalPaid: 125000,
          totalDue: 25000,
          overdueAmount: 5000,
          upcomingDue: 20000,
          nextDueDate: '2024-02-15',
          paymentHistory: [
            {
              id: 1,
              date: '2024-01-15',
              amount: 50000,
              paymentMethod: 'Online Banking',
              transactionId: 'TXN123456',
              status: 'success',
              description: 'Semester 4 Tuition Fee',
              receiptUrl: '/receipts/txn123456.pdf'
            },
            {
              id: 2,
              date: '2024-01-10',
              amount: 25000,
              paymentMethod: 'Credit Card',
              transactionId: 'TXN123457',
              status: 'success',
              description: 'Hostel Fee Payment',
              receiptUrl: '/receipts/txn123457.pdf'
            },
            {
              id: 3,
              date: '2024-01-05',
              amount: 50000,
              paymentMethod: 'UPI',
              transactionId: 'TXN123458',
              status: 'success',
              description: 'Semester 3 Tuition Fee',
              receiptUrl: '/receipts/txn123458.pdf'
            }
          ]
        }
        
        const mockFeeStructures: FeeStructure[] = [
          {
            id: 1,
            semester: 1,
            academicYear: '2022-23',
            totalAmount: 50000,
            paidAmount: 50000,
            dueAmount: 0,
            dueDate: '2022-08-15',
            status: 'paid',
            breakdown: [
              {
                id: 1,
                category: 'Tuition Fee',
                amount: 40000,
                paidAmount: 40000,
                dueAmount: 0,
                status: 'paid'
              },
              {
                id: 2,
                category: 'Library Fee',
                amount: 5000,
                paidAmount: 5000,
                dueAmount: 0,
                status: 'paid'
              },
              {
                id: 3,
                category: 'Laboratory Fee',
                amount: 5000,
                paidAmount: 5000,
                dueAmount: 0,
                status: 'paid'
              }
            ]
          },
          {
            id: 2,
            semester: 2,
            academicYear: '2022-23',
            totalAmount: 50000,
            paidAmount: 50000,
            dueAmount: 0,
            dueDate: '2023-01-15',
            status: 'paid',
            breakdown: [
              {
                id: 4,
                category: 'Tuition Fee',
                amount: 40000,
                paidAmount: 40000,
                dueAmount: 0,
                status: 'paid'
              },
              {
                id: 5,
                category: 'Library Fee',
                amount: 5000,
                paidAmount: 5000,
                dueAmount: 0,
                status: 'paid'
              },
              {
                id: 6,
                category: 'Laboratory Fee',
                amount: 5000,
                paidAmount: 5000,
                dueAmount: 0,
                status: 'paid'
              }
            ]
          },
          {
            id: 3,
            semester: 3,
            academicYear: '2023-24',
            totalAmount: 50000,
            paidAmount: 50000,
            dueAmount: 0,
            dueDate: '2023-08-15',
            status: 'paid',
            breakdown: [
              {
                id: 7,
                category: 'Tuition Fee',
                amount: 40000,
                paidAmount: 40000,
                dueAmount: 0,
                status: 'paid'
              },
              {
                id: 8,
                category: 'Library Fee',
                amount: 5000,
                paidAmount: 5000,
                dueAmount: 0,
                status: 'paid'
              },
              {
                id: 9,
                category: 'Laboratory Fee',
                amount: 5000,
                paidAmount: 5000,
                dueAmount: 0,
                status: 'paid'
              }
            ]
          },
          {
            id: 4,
            semester: 4,
            academicYear: '2023-24',
            totalAmount: 50000,
            paidAmount: 25000,
            dueAmount: 25000,
            dueDate: '2024-02-15',
            status: 'partial',
            breakdown: [
              {
                id: 10,
                category: 'Tuition Fee',
                amount: 40000,
                paidAmount: 20000,
                dueAmount: 20000,
                status: 'partial'
              },
              {
                id: 11,
                category: 'Library Fee',
                amount: 5000,
                paidAmount: 2500,
                dueAmount: 2500,
                status: 'partial'
              },
              {
                id: 12,
                category: 'Laboratory Fee',
                amount: 5000,
                paidAmount: 2500,
                dueAmount: 2500,
                status: 'partial'
              }
            ]
          }
        ]
        
        setFeeSummary(mockFeeSummary)
        setFeeStructures(mockFeeStructures)
      } catch (error) {
        console.error('Failed to fetch fees:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchFees()
  }, [])

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'paid':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
      case 'partial':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
      case 'unpaid':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
      case 'overdue':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
    }
  }

  const getTransactionStatusColor = (status: string) => {
    switch (status) {
      case 'success':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
      case 'failed':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'paid':
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case 'partial':
        return <Clock className="h-4 w-4 text-yellow-600" />
      case 'unpaid':
      case 'overdue':
        return <AlertCircle className="h-4 w-4 text-red-600" />
      default:
        return <Clock className="h-4 w-4 text-gray-600" />
    }
  }

  const filteredTransactions = feeSummary?.paymentHistory.filter(transaction =>
    transaction.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    transaction.transactionId.toLowerCase().includes(searchTerm.toLowerCase())
  ) || []

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center space-y-4">
          <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-muted-foreground">Loading fee information...</p>
        </div>
      </div>
    )
  }

  if (!feeSummary) {
    return (
      <div className="text-center py-12">
        <CreditCard className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
        <h3 className="text-lg font-semibold mb-2">Fee Information Not Found</h3>
        <p className="text-muted-foreground">Unable to load fee information.</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Fee Details</h1>
          <p className="text-muted-foreground">
            View and manage your academic fees and payments
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm">
            <Eye className="h-4 w-4 mr-2" />
            View
          </Button>
          <Button variant="outline" size="sm">
            <Printer className="h-4 w-4 mr-2" />
            Print
          </Button>
          <Button size="sm">
            <Plus className="h-4 w-4 mr-2" />
            Pay Fees
          </Button>
        </div>
      </div>

      {/* Fee Summary */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Fees</CardTitle>
            <DollarSign className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">₹{feeSummary.totalFees.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              Total academic fees
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Paid</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">₹{feeSummary.totalPaid.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              Amount paid
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Due</CardTitle>
            <AlertCircle className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">₹{feeSummary.totalDue.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              Pending amount
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Overdue</CardTitle>
            <Clock className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">₹{feeSummary.overdueAmount.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              Overdue amount
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Payment Progress */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <CreditCard className="h-5 w-5" />
            <span>Payment Progress</span>
          </CardTitle>
          <CardDescription>
            Your overall fee payment progress
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Payment Progress</span>
              <span className="font-medium">{Math.round((feeSummary.totalPaid / feeSummary.totalFees) * 100)}%</span>
            </div>
            <Progress value={(feeSummary.totalPaid / feeSummary.totalFees) * 100} className="h-2" />
          </div>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-muted-foreground">Next Due Date</p>
              <p className="font-medium">{new Date(feeSummary.nextDueDate).toLocaleDateString()}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Upcoming Due</p>
              <p className="font-medium text-red-600">₹{feeSummary.upcomingDue.toLocaleString()}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Fee Details Tabs */}
      <Card>
        <CardHeader>
          <CardTitle>Fee Details</CardTitle>
          <CardDescription>
            Detailed breakdown of your fees and payment history
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="semester" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="semester">Semester-wise</TabsTrigger>
              <TabsTrigger value="transactions">Payment History</TabsTrigger>
              <TabsTrigger value="breakdown">Fee Breakdown</TabsTrigger>
            </TabsList>
            
            <TabsContent value="semester" className="space-y-6 mt-6">
              <div className="space-y-4">
                {feeStructures.map((semester) => (
                  <div key={semester.id} className="p-4 rounded-lg border">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h4 className="font-medium">Semester {semester.semester}</h4>
                        <p className="text-sm text-muted-foreground">
                          Academic Year: {semester.academicYear} • Due Date: {new Date(semester.dueDate).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="flex items-center space-x-2">
                        {getStatusIcon(semester.status)}
                        <Badge className={getStatusColor(semester.status)}>
                          {semester.status.charAt(0).toUpperCase() + semester.status.slice(1)}
                        </Badge>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-3 gap-4 text-sm mb-4">
                      <div>
                        <p className="text-muted-foreground">Total Amount</p>
                        <p className="font-medium">₹{semester.totalAmount.toLocaleString()}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Paid Amount</p>
                        <p className="font-medium text-green-600">₹{semester.paidAmount.toLocaleString()}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Due Amount</p>
                        <p className="font-medium text-red-600">₹{semester.dueAmount.toLocaleString()}</p>
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Payment Progress</span>
                        <span className="font-medium">{Math.round((semester.paidAmount / semester.totalAmount) * 100)}%</span>
                      </div>
                      <Progress value={(semester.paidAmount / semester.totalAmount) * 100} className="h-2" />
                    </div>
                    
                    {semester.dueAmount > 0 && (
                      <div className="mt-4 pt-4 border-t">
                        <Button size="sm" className="w-full">
                          Pay ₹{semester.dueAmount.toLocaleString()}
                        </Button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </TabsContent>
            
            <TabsContent value="transactions" className="space-y-6 mt-6">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold">Payment History</h3>
                <div className="relative">
                  <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search transactions..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-8 w-64"
                  />
                </div>
              </div>
              
              <div className="space-y-4">
                {filteredTransactions.map((transaction) => (
                  <div key={transaction.id} className="flex items-center justify-between p-4 rounded-lg border">
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                        <CreditCard className="h-5 w-5 text-primary-foreground" />
                      </div>
                      <div>
                        <h4 className="font-medium">{transaction.description}</h4>
                        <p className="text-sm text-muted-foreground">
                          {transaction.paymentMethod} • {transaction.transactionId}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {new Date(transaction.date).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="text-right">
                        <p className="font-medium">₹{transaction.amount.toLocaleString()}</p>
                        <Badge className={getTransactionStatusColor(transaction.status)}>
                          {transaction.status.charAt(0).toUpperCase() + transaction.status.slice(1)}
                        </Badge>
                      </div>
                      {transaction.receiptUrl && (
                        <Button variant="outline" size="sm">
                          <Download className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
                
                {filteredTransactions.length === 0 && (
                  <div className="text-center py-8">
                    <Receipt className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">No transactions found.</p>
                  </div>
                )}
              </div>
            </TabsContent>
            
            <TabsContent value="breakdown" className="space-y-6 mt-6">
              <div className="space-y-4">
                {feeStructures.find(sem => sem.semester === selectedSemester)?.breakdown.map((item) => (
                  <div key={item.id} className="flex items-center justify-between p-4 rounded-lg border">
                    <div>
                      <h4 className="font-medium">{item.category}</h4>
                      <p className="text-sm text-muted-foreground">
                        Semester {selectedSemester}
                      </p>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <p className="text-sm text-muted-foreground">Total: ₹{item.amount.toLocaleString()}</p>
                        <p className="text-sm text-green-600">Paid: ₹{item.paidAmount.toLocaleString()}</p>
                        {item.dueAmount > 0 && (
                          <p className="text-sm text-red-600">Due: ₹{item.dueAmount.toLocaleString()}</p>
                        )}
                      </div>
                      <Badge className={getStatusColor(item.status)}>
                        {item.status.charAt(0).toUpperCase() + item.status.slice(1)}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}

