interface Student {
      firstName: string,
      lastName: string,
      classYear: string,
      email: string,
      major?: string
}

interface Instructor {
      firstName: string,
      lastName: string,
      rank: string,
      email: string,
      department?: string
}

interface Course {
      semester: string,
      year: string,
      coursePrefix: string,
      courseNumber: string,
      courseSection: number,
      daysOffered: string,
      timeOffered: string, 
      creditHours: number,
      instructor: Instructor,
      enrollmentCap: number,
      courseName?: string,
      room?: string
}

interface Enrollment {
      student: Student,
      course: Course
}