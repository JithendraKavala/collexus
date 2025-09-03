"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { 
  Upload, 
  Download, 
  FileSpreadsheet, 
  CheckCircle, 
  XCircle, 
  AlertTriangle,
  AlertCircle,
  ArrowLeft,
  GraduationCap,
  Users
} from "lucide-react"
import Link from "next/link"

export default function BulkImport() {
  const [activeTab, setActiveTab] = useState("students")
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [uploadStatus, setUploadStatus] = useState<'idle' | 'uploading' | 'success' | 'error'>('idle')
  const [validationResults, setValidationResults] = useState<any>(null)
  const [importType, setImportType] = useState<string>('STUDENT')

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file && file.type === 'text/csv') {
      setSelectedFile(file)
      setUploadStatus('idle')
    }
  }

  const handleUpload = async () => {
    if (!selectedFile) return
    
    setUploadStatus('uploading')
    // Simulate upload delay
    setTimeout(() => {
      setUploadStatus('success')
      setValidationResults({
        totalRows: 150,
        successfulRows: 142,
        failedRows: 8,
        errors: [
          { row: 15, field: 'email', message: 'Invalid email format' },
          { row: 23, field: 'phone', message: 'Phone number required' },
          { row: 45, field: 'department', message: 'Department not found' }
        ]
      })
    }, 2000)
  }

  const downloadTemplate = (type: 'students' | 'faculty') => {
    // Simulate template download
    const link = document.createElement('a')
    link.href = '#'
    link.download = `${type}-template.csv`
    link.click()
  }

  const handleDownloadTemplate = () => {
    const templateType = importType === 'STUDENT' ? 'students' : 'faculty'
    downloadTemplate(templateType)
  }

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Bulk Import</h1>
        <p className="text-muted-foreground">
          Import multiple students or faculty members via CSV upload
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Import Configuration */}
        <Card>
          <CardHeader>
            <CardTitle>Import Configuration</CardTitle>
            <CardDescription>
              Select import type and upload your CSV file
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="importType">Import Type</Label>
              <Select value={importType} onValueChange={setImportType}>
                <SelectTrigger>
                  <SelectValue placeholder="Select import type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="STUDENT">
                    <div className="flex items-center space-x-2">
                      <GraduationCap className="h-4 w-4" />
                      <span>Students</span>
                    </div>
                  </SelectItem>
                  <SelectItem value="FACULTY">
                    <div className="flex items-center space-x-2">
                      <Users className="h-4 w-4" />
                      <span>Faculty</span>
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Download Template</Label>
              <Button 
                variant="outline" 
                onClick={handleDownloadTemplate}
                className="w-full"
              >
                <Download className="mr-2 h-4 w-4" />
                Download {importType === "STUDENT" ? "Student" : "Faculty"} Template
              </Button>
            </div>

            <div className="space-y-2">
              <Label htmlFor="csvFile">Upload CSV File</Label>
              <div className="border-2 border-dashed border-border rounded-lg p-6 text-center">
                <Upload className="mx-auto h-12 w-12 text-muted-foreground" />
                <p className="mt-2 text-sm text-muted-foreground">
                  {selectedFile ? selectedFile.name : "Click to upload CSV or drag and drop"}
                </p>
                <p className="text-xs text-muted-foreground">CSV files only, max 5MB</p>
                <Input
                  id="csvFile"
                  type="file"
                  accept=".csv"
                  onChange={handleFileSelect}
                  className="mt-4"
                />
              </div>
            </div>

            {selectedFile && (
              <div className="space-y-2">
                <Button 
                  onClick={handleUpload} 
                  disabled={uploadStatus === 'uploading'}
                  className="w-full"
                >
                  {uploadStatus === 'uploading' ? "Validating..." : "Validate CSV"}
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Preview and Results */}
        <Card>
          <CardHeader>
            <CardTitle>Preview & Results</CardTitle>
            <CardDescription>
              Review your data and validation results
            </CardDescription>
          </CardHeader>
          <CardContent>
            {selectedFile ? (
              <div className="space-y-4">
                <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                  <FileSpreadsheet className="h-4 w-4" />
                  <span>{selectedFile.name} - {validationResults?.data?.length || 0} rows</span>
                </div>

                {validationResults ? (
                  <div className="space-y-4">
                    <Alert>
                      <CheckCircle className="h-4 w-4" />
                      <AlertDescription>
                        <div className="space-y-2">
                          <div><strong>Total Rows:</strong> {validationResults.totalRows}</div>
                          <div><strong>Valid Rows:</strong> {validationResults.validRows}</div>
                          <div><strong>Invalid Rows:</strong> {validationResults.invalidRows}</div>
                        </div>
                      </AlertDescription>
                    </Alert>

                    {validationResults.errors.length > 0 && (
                      <Alert variant="destructive">
                        <AlertCircle className="h-4 w-4" />
                        <AlertDescription>
                          <div className="space-y-1">
                            <div className="font-medium">Validation Errors:</div>
                            {validationResults.errors.map((error: any, index: number) => (
                              <div key={index} className="text-sm">
                                Row {error.row}: {error.field} - {error.message}
                              </div>
                            ))}
                          </div>
                        </AlertDescription>
                      </Alert>
                    )}

                    {validationResults.validRows > 0 && (
                      <Button 
                        onClick={handleUpload} 
                        disabled={uploadStatus === 'uploading'}
                        className="w-full"
                      >
                        {uploadStatus === 'uploading' ? "Importing..." : `Import ${validationResults.validRows} Valid Rows`}
                      </Button>
                    )}
                  </div>
                ) : (
                  <div className="text-sm text-muted-foreground">
                    Click "Validate CSV" to check your data
                  </div>
                )}

                <div className="space-y-2">
                  <Label className="text-sm">Data Preview (First 10 rows)</Label>
                  <div className="max-h-64 overflow-y-auto border rounded-md p-2">
                    <table className="w-full text-xs">
                      <thead>
                        <tr className="border-b">
                          {validationResults?.data?.length > 0 && Object.keys(validationResults.data[0]).map(header => (
                            <th key={header} className="text-left p-1">{header}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {validationResults?.data?.slice(0, 10).map((row: any, index: number) => (
                          <tr key={index} className="border-b">
                            {Object.values(row).map((value: any, colIndex: number) => (
                              <td key={colIndex} className="p-1 text-xs">
                                {String(value).length > 20 ? String(value).substring(0, 20) + "..." : String(value)}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center text-muted-foreground py-8">
                <FileSpreadsheet className="mx-auto h-12 w-12 mb-4" />
                <p>Upload a CSV file to get started</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Instructions */}
      <Card>
        <CardHeader>
          <CardTitle>Instructions</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-medium mb-2">Student CSV Format</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Required: name, email, phone, program, departmentCode</li>
                <li>• Dates: Use YYYY-MM-DD format</li>
                <li>• Boolean: Use true/false for hostelNeeded</li>
                <li>• Phone: 10-15 digits only</li>
                <li>• Email: Valid email format required</li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-medium mb-2">Faculty CSV Format</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Required: name, email, phone, departmentCode, designation</li>
                <li>• Specializations: Use semicolon (;) to separate multiple values</li>
                <li>• Experience: Numeric value in years</li>
                <li>• Dates: Use YYYY-MM-DD format</li>
                <li>• Publications: Numeric value</li>
              </ul>
            </div>
          </div>
          
          <Alert>
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              <strong>Important:</strong> All imported users will receive invitation emails to set their passwords. 
              Make sure email addresses are correct and accessible.
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>
    </div>
  )
}
