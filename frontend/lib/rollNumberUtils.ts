// Roll Number Utility Functions

export interface RollNumberInfo {
  year: number
  branchCode: string
  positionCode: string
  fullYear: number
  isValid: boolean
}

/**
 * Validates if a roll number follows the correct format: YYA81ABBCC
 * @param rollNumber - The roll number to validate
 * @returns boolean indicating if the format is valid
 */
export function validateRollNumber(rollNumber: string): boolean {
  if (!rollNumber || typeof rollNumber !== 'string') {
    return false
  }

  // Pattern: YYA81ABBCC or YYA81ABACC (for positions > 99)
  const pattern = /^\d{2}A81A\d{2}\d{2}$|^\d{2}A81A\d{2}A\d+$/
  return pattern.test(rollNumber)
}

/**
 * Parses a roll number and extracts its components
 * @param rollNumber - The roll number to parse
 * @returns RollNumberInfo object with parsed components
 */
export function parseRollNumber(rollNumber: string): RollNumberInfo {
  if (!validateRollNumber(rollNumber)) {
    return {
      year: 0,
      branchCode: '',
      positionCode: '',
      fullYear: 0,
      isValid: false
    }
  }

  const year = parseInt(rollNumber.substring(0, 2)) + 2000
  const branchCode = rollNumber.substring(6, 8)
  const positionCode = rollNumber.substring(8, 10)

  return {
    year: parseInt(rollNumber.substring(0, 2)),
    branchCode,
    positionCode,
    fullYear: year,
    isValid: true
  }
}

/**
 * Gets the branch name from branch code
 * @param branchCode - The 2-digit branch code
 * @returns The full branch name
 */
export function getBranchName(branchCode: string): string {
  const branchMap: { [key: string]: string } = {
    '01': 'Computer Science and Engineering',
    '02': 'Electronics and Communication Engineering',
    '03': 'Mechanical Engineering',
    '04': 'Civil Engineering',
    '05': 'Electrical and Electronics Engineering',
    '06': 'Information Technology',
    '07': 'Software Engineering',
    '08': 'Artificial Intelligence & Machine Learning',
    '09': 'Data Science',
    '10': 'Computer Science & Artificial Intelligence',
    '11': 'Computer Science & Technology',
    '12': 'Artificial Intelligence & Data Science',
    '13': 'Bachelor of Computer Applications',
    '14': 'Master of Computer Applications'
  }

  return branchMap[branchCode] || 'Unknown Branch'
}

/**
 * Gets the branch code from branch name
 * @param branchName - The full branch name
 * @returns The 2-digit branch code
 */
export function getBranchCode(branchName: string): string {
  const branchMap: { [key: string]: string } = {
    'Computer Science and Engineering': '01',
    'Computer Science Engineering': '01',
    'Computer Science': '01',
    'CSE': '01',
    'Electronics and Communication Engineering': '02',
    'Electronics & Communication Engineering': '02',
    'ECE': '02',
    'Mechanical Engineering': '03',
    'MECH': '03',
    'Civil Engineering': '04',
    'Electrical and Electronics Engineering': '05',
    'Electrical & Electronics Engineering': '05',
    'Information Technology': '06',
    'Software Engineering': '07',
    'Artificial Intelligence & Machine Learning': '08',
    'Artificial Intelligence': '08',
    'AIML': '08',
    'Data Science': '09',
    'Computer Science & Artificial Intelligence': '10',
    'Computer Science with AI': '10',
    'Computer Science with Data Science': '10',
    'Computer Science & Technology': '11',
    'Artificial Intelligence & Data Science': '12',
    'Bachelor of Computer Applications': '13',
    'BCA': '13',
    'Master of Computer Applications': '14',
    'MCA': '14'
  }

  return branchMap[branchName] || '99'
}

/**
 * Generates a roll number for a given year, branch, and position
 * @param year - The admission year (e.g., 2024)
 * @param branchName - The branch name
 * @param position - The student's position in alphabetical order
 * @returns The generated roll number
 */
export function generateRollNumber(year: number, branchName: string, position: number): string {
  const yearSuffix = year.toString().substring(2, 4)
  const branchCode = getBranchCode(branchName)
  
  let positionCode: string
  if (position <= 99) {
    positionCode = position.toString().padStart(2, '0')
  } else {
    positionCode = 'A' + (position - 99).toString()
  }

  return `${yearSuffix}A81A${branchCode}${positionCode}`
}

/**
 * Checks if a roll number belongs to a specific year
 * @param rollNumber - The roll number to check
 * @param year - The year to check against
 * @returns boolean indicating if the roll number belongs to the year
 */
export function isRollNumberFromYear(rollNumber: string, year: number): boolean {
  const parsed = parseRollNumber(rollNumber)
  return parsed.fullYear === year
}

/**
 * Checks if a roll number belongs to a specific branch
 * @param rollNumber - The roll number to check
 * @param branchName - The branch name to check against
 * @returns boolean indicating if the roll number belongs to the branch
 */
export function isRollNumberFromBranch(rollNumber: string, branchName: string): boolean {
  const parsed = parseRollNumber(rollNumber)
  const expectedBranchCode = getBranchCode(branchName)
  return parsed.branchCode === expectedBranchCode
}

/**
 * Formats a roll number for display
 * @param rollNumber - The roll number to format
 * @returns Formatted roll number string
 */
export function formatRollNumber(rollNumber: string): string {
  if (!validateRollNumber(rollNumber)) {
    return rollNumber
  }

  const parsed = parseRollNumber(rollNumber)
  const branchName = getBranchName(parsed.branchCode)
  
  return `${rollNumber} (${parsed.fullYear}, ${branchName})`
}
