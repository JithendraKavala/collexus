"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { 
  Users, 
  Building2, 
  CheckCircle, 
  XCircle, 
  Clock, 
  ArrowLeft
} from "lucide-react"
import Link from "next/link"

export default function ReviewHodProposals() {
  const [proposals, setProposals] = useState([
    {
      id: 1,
      facultyName: "Dr. Robert Johnson",
      facultyEmail: "robert.johnson@college.edu",
      department: "Computer Science Engineering",
      departmentCode: "CSE",
      proposedAt: "2024-01-15T10:30:00Z",
      experienceYears: 15,
      qualifications: "Ph.D. in Computer Science",
      specializations: ["Machine Learning", "Data Science"],
      status: "PENDING"
    },
    {
      id: 2,
      facultyName: "Dr. Sarah Wilson",
      facultyEmail: "sarah.wilson@college.edu",
      department: "Electronics & Communication",
      departmentCode: "ECE",
      proposedAt: "2024-01-14T14:20:00Z",
      experienceYears: 12,
      qualifications: "Ph.D. in Electronics",
      specializations: ["VLSI Design", "Digital Electronics"],
      status: "APPROVED"
    },
    {
      id: 3,
      facultyName: "Dr. Michael Chen",
      facultyEmail: "michael.chen@college.edu",
      department: "Mechanical Engineering",
      departmentCode: "ME",
      proposedAt: "2024-01-13T09:15:00Z",
      experienceYears: 18,
      qualifications: "Ph.D. in Mechanical Engineering",
      specializations: ["Robotics", "Automation"],
      status: "REJECTED"
    }
  ])

  const handleApprove = (id: number) => {
    setProposals(prev => prev.map(p => 
      p.id === id ? { ...p, status: 'APPROVED' } : p
    ))
  }

  const handleReject = (id: number) => {
    setProposals(prev => prev.map(p => 
      p.id === id ? { ...p, status: 'REJECTED' } : p
    ))
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'PENDING':
        return <Badge className="bg-yellow-100 text-yellow-800">Pending Review</Badge>
      case 'APPROVED':
        return <Badge className="bg-green-100 text-green-800">Approved</Badge>
      case 'REJECTED':
        return <Badge className="bg-red-100 text-red-800">Rejected</Badge>
      default:
        return <Badge variant="outline">{status}</Badge>
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  return (
    <div className="container mx-auto p-6 space-y-6">
      {/* Back to Admissions Dashboard Button */}
      <div className="flex items-center space-x-4">
        <Link 
          href="/admissions" 
          className="flex items-center space-x-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Admissions Dashboard</span>
        </Link>
      </div>

      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Review HOD Proposals</h1>
        <p className="text-muted-foreground">
          Review and approve/reject faculty proposals for Head of Department positions
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Review</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{proposals.filter(p => p.status === 'PENDING').length}</div>
            <p className="text-xs text-muted-foreground">
              Awaiting admin decision
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Approved</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {proposals.filter(p => p.status === "APPROVED").length}
            </div>
            <p className="text-xs text-muted-foreground">
              Successfully assigned
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Proposals</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{proposals.length}</div>
            <p className="text-xs text-muted-foreground">
              All time proposals
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Pending Proposals */}
      {proposals.filter(p => p.status === 'PENDING').length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Clock className="h-5 w-5" />
              <span>Pending Review</span>
              <Badge variant="secondary">{proposals.filter(p => p.status === 'PENDING').length}</Badge>
            </CardTitle>
            <CardDescription>
              These proposals require your review and decision
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {proposals.filter(p => p.status === 'PENDING').map(proposal => (
              <div key={proposal.id} className="border rounded-lg p-4 space-y-4">
                <div className="flex items-start justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <h3 className="text-lg font-medium">{proposal.facultyName}</h3>
                      {getStatusBadge(proposal.status)}
                    </div>
                    <p className="text-sm text-muted-foreground">{proposal.facultyEmail}</p>
                    <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                      <span className="flex items-center space-x-1">
                        <Building2 className="h-4 w-4" />
                        <span>{proposal.department} ({proposal.departmentCode})</span>
                      </span>
                      <span>Proposed: {formatDate(proposal.proposedAt)}</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="font-medium text-sm">Qualifications</h4>
                  <ul className="list-disc list-inside text-sm text-muted-foreground">
                    <li>{proposal.qualifications}</li>
                    <li>Experience: {proposal.experienceYears} years</li>
                    <li>Specializations: {proposal.specializations.join(', ')}</li>
                  </ul>
                </div>

                <div className="flex space-x-2">
                  <Button 
                    onClick={() => handleApprove(proposal.id)}
                    className="flex-1"
                  >
                    <CheckCircle className="mr-2 h-4 w-4" />
                    Approve as HOD
                  </Button>
                  <Button 
                    variant="outline"
                    onClick={() => handleReject(proposal.id)}
                    className="flex-1"
                  >
                    <XCircle className="mr-2 h-4 w-4" />
                    Reject
                  </Button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {/* Reviewed Proposals */}
      {proposals.filter(p => p.status !== 'PENDING').length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Users className="h-5 w-5" />
              <span>Reviewed Proposals</span>
              <Badge variant="secondary">{proposals.filter(p => p.status !== 'PENDING').length}</Badge>
            </CardTitle>
            <CardDescription>
              Previously reviewed and decided proposals
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {proposals.filter(p => p.status !== 'PENDING').map(proposal => (
              <div key={proposal.id} className="border rounded-lg p-4 space-y-4">
                <div className="flex items-start justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <h3 className="text-lg font-medium">{proposal.facultyName}</h3>
                      {getStatusBadge(proposal.status)}
                    </div>
                    <p className="text-sm text-muted-foreground">{proposal.facultyEmail}</p>
                    <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                      <span className="flex items-center space-x-1">
                        <Building2 className="h-4 w-4" />
                        <span>{proposal.department} ({proposal.departmentCode})</span>
                      </span>
                      <span>Proposed: {formatDate(proposal.proposedAt)}</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="font-medium text-sm">Qualifications</h4>
                  <ul className="list-disc list-inside text-sm text-muted-foreground">
                    <li>{proposal.qualifications}</li>
                    <li>Experience: {proposal.experienceYears} years</li>
                    <li>Specializations: {proposal.specializations.join(', ')}</li>
                  </ul>
                </div>

                {proposal.status === "APPROVED" && (
                  <Badge className="bg-green-100 text-green-800">Approved</Badge>
                )}

                {proposal.status === "REJECTED" && (
                  <Badge className="bg-red-100 text-red-800">Rejected</Badge>
                )}
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {/* No Proposals */}
      {proposals.length === 0 && (
        <Card>
          <CardContent className="text-center py-12">
            <Users className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
            <h3 className="text-lg font-medium mb-2">No HOD Proposals</h3>
            <p className="text-muted-foreground">
              There are currently no HOD proposals to review.
            </p>
          </CardContent>
        </Card>
      )}

      {/* Information Alert */}
      {/* The original file had an Alert component here, but the new_code_to_apply_changes_from did not include it.
          Assuming the intent was to remove it or that the Alert component was removed from imports.
          Since the new_code_to_apply_changes_from did not include the Alert component,
          and the original file had it, I will remove it as it's not in the new_code_to_apply_changes_from.
          If the user intended to keep it, they should have included it in the new_code_to_apply_changes_from.
          Given the new_code_to_apply_changes_from only provided the back button, I will remove the Alert. */}
    </div>
  )
}
