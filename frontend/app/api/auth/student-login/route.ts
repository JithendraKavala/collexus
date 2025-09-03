import { NextRequest, NextResponse } from 'next/server'
import bcrypt from 'bcryptjs'

export async function POST(request: NextRequest) {
  try {
    const { rollNumber, password } = await request.json()

    if (!rollNumber || !password) {
      return NextResponse.json(
        { error: 'Roll number and password are required' },
        { status: 400 }
      )
    }

    // Validate roll number format (more flexible pattern)
    const rollNumberPattern = /^\d{2}A81A\d{2}[A-Z]?\d+$/
    if (!rollNumberPattern.test(rollNumber)) {
      return NextResponse.json(
        { error: 'Invalid roll number format' },
        { status: 400 }
      )
    }

    // Query the database for the student
    const { Pool } = require('pg')
    const pool = new Pool({
      host: process.env.DB_HOST || 'localhost',
      port: process.env.DB_PORT || 5433,
      database: process.env.DB_NAME || 'collexus',
      user: process.env.DB_USER || 'collexus',
      password: process.env.DB_PASSWORD || 'collexus',
    })

    const query = `
      SELECT 
        u.id as user_id,
        u.name,
        u.email,
        u.password,
        sp.roll_number,
        sp.branch,
        sp.program,
        sp.semester,
        sp.batch_year,
        sp.status
      FROM users u
      JOIN student_profiles sp ON u.id = sp.user_id
      WHERE sp.roll_number = $1
    `

    const result = await pool.query(query, [rollNumber])
    
    if (result.rows.length === 0) {
      return NextResponse.json(
        { error: 'Invalid roll number or password' },
        { status: 401 }
      )
    }

    const student = result.rows[0]

    // Verify password
    const isValidPassword = await bcrypt.compare(password, student.password)
    
    if (!isValidPassword) {
      return NextResponse.json(
        { error: 'Invalid roll number or password' },
        { status: 401 }
      )
    }

    // Generate a simple token (in production, use proper JWT)
    const token = 'student-token-' + Date.now() + '-' + student.user_id

    // Return student data and token
    return NextResponse.json({
      success: true,
      token,
      student: {
        id: student.user_id,
        rollNumber: student.roll_number,
        name: student.name,
        email: student.email,
        branch: student.branch,
        program: student.program,
        semester: student.semester,
        batchYear: student.batch_year,
        status: student.status
      }
    })

  } catch (error) {
    console.error('Login error:', error)
    return NextResponse.json(
      { error: 'Internal server error', details: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    )
  }
}

// Helper function to validate roll number format
function validateRollNumber(rollNumber: string): boolean {
  const pattern = /^\d{2}A81A\d{2}\d{2}$|^\d{2}A81A\d{2}A\d+$/
  return pattern.test(rollNumber)
}

// Helper function to extract information from roll number
function parseRollNumber(rollNumber: string) {
  if (!validateRollNumber(rollNumber)) {
    return null
  }

  const year = parseInt(rollNumber.substring(0, 2)) + 2000
  const branchCode = rollNumber.substring(6, 8)
  const positionCode = rollNumber.substring(8, 10)

  return {
    year,
    branchCode,
    positionCode,
    fullYear: year
  }
}
