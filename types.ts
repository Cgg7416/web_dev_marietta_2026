export interface Student {
      firstName: string,
      lastName: string,
      classYear: string,
      email: string,
      major?: string
}

export function makeStudent(firstName : string,lastName : string,classYear : string, email : string, major? : string) {
      const student : Student = {firstName: firstName, lastName: lastName, classYear : classYear, email: email}
      if (major != null) {
            student.major = major;
      }

      return student;
}

export interface Instructor {
      firstName: string,
      lastName: string,
      rank: string,
      email: string,
      department?: string
}

export function makeInstructor(firstName : string,lastName : string,rank : string, email : string, department? : string) {
      const instructor : Instructor = {firstName: firstName, lastName: lastName, rank : rank, email: email}
      if (department != null) {
            instructor.department = department;
      }

      return instructor;
}

export interface Course {
      semester: string,
      year: number,
      coursePrefix: string,
      courseNumber: number,
      courseSection: number,
      daysOffered: string,
      timeOffered: string, 
      creditHours: number,
      instructor: Instructor,
      enrollmentCap: number,
      courseName?: string,
      room?: string
}

export function makeCourse(semester: string,
      year: number,
      coursePrefix: string,
      courseNumber: number,
      courseSection: number,
      daysOffered: string,
      timeOffered: string, 
      creditHours: number,
      instructor: Instructor,
      enrollmentCap: number,
      courseName?: string,
      room?: string) {
            const course : Course = {
                  semester: semester,
                  year: year,
                  coursePrefix: coursePrefix,
                  courseNumber : courseNumber,
                  courseSection: courseSection,
                  daysOffered: daysOffered,
                  timeOffered: timeOffered,
                  creditHours : creditHours,
                  instructor: instructor,
                  enrollmentCap: enrollmentCap
            }
            if (courseName != null) {
                  course.courseName = courseName;
            } 
            if (room != null) {
                  course.room = room;
            }

            return course;
      }

export interface Enrollment {
      student: Student,
      course: Course
}