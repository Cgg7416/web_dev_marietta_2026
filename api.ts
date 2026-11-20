import { makeStudent, makeInstructor,  makeCourse} from "./types.ts";
import type {Student, Instructor, Course, Enrollment} from "./types.ts";

export async function addStudent(firstName: string, lastName: string, classRank: string, email: string, major?:string) {
      const student = makeStudent(firstName,lastName,classRank,email,major);
      if (major != undefined) {
            try {
                  const send = await fetch("apis/insertStudentwMajor", {method:"POST",body:JSON.stringify(student)});
                  console.log("Success");
                  if (send.status == 200) {
                              return await send.json();
                        } else {
                              return null;
                        }
            } catch (error) {
                  console.log(error);
                  return false;
            }
      } else {
            try {
            const send = await fetch("apis/insertStudentwoMajor", {method:"POST",body:JSON.stringify(student)});
            console.log("Success");
            if (send.status == 200) {
                        return await send.json();
                  } else {
                        return null;
                  }
      } catch (error) {
            console.log(error);
            return false;
      }
      }
      
}

export async function removeStudent(studentId?: number, student? : Student, firstName?: string, lastName?: string, classRank?: string, email?: string, major?:string) {
      if (student == null && firstName != null && lastName != null && classRank != null && email != null) {
            student = makeStudent(firstName,lastName,classRank,email,major);
      }

      if (studentId != null) {
            try {
                  const send = await fetch("apis/deleteFromStudentByStudentID", {method:"POST",body:JSON.stringify(studentId)});
                  console.log("Success");
                  if (send.status == 200) {
                        return await send.json();
                  } else {
                        return null;
                  }
            } catch (error) {
                  console.log(error);
                  return false;
            }
      } else if (student != null) {
            try {
                  const send = await fetch("apis/deleteFromStudentByDetails", {method:"POST",body:JSON.stringify(studentId)});
                  console.log("Success");
                  if (send.status == 200) {
                        return await send.json();
                  } else {
                        return null;
                  }
            } catch (error) {
                  console.log(error);
                  return false;
            }

      } else {
            console.log("No data provided");
      }
}

export async function selectStudent(firstName? : string, lastName? : string, major? : string, classRank? : string, email? : string, studentId? : number) {
      
      if (studentId != null) {
            const params = new URLSearchParams();
            params.append("studentID", studentId.toFixed());
            try {
                  const send = await fetch(`apis/selectFromStudentByID?${params}`);
                  console.log("Success");
                  if (send.status == 200) {
                        return await send.json();
                  } else {
                        return null;
                  }
            } catch (error) {
                  console.log(error);
                  return false;
            }

      } else if (firstName != null && lastName != null && email != null && classRank != null && major != null) {
            const params = new URLSearchParams();
            params.append("studentFirstName", firstName);
            params.append("studentLastName", lastName);
            params.append("studentEmail", email);
            params.append("studentClassYear", classRank);
            params.append("studentMajor", major);
            try {
                  const send = await fetch(`apis/selectFromStudentByDetailswMajor?${params}`);
                  console.log("Success");
                  if (send.status == 200) {
                        return await send.json();
                  } else {
                        return null;
                  }
            } catch (error) {
                  console.log(error);
                  return false;
            }

      } else if (firstName != null && lastName != null) {
            const params = new URLSearchParams();
            params.append("studentFirstName", firstName);
            params.append("studentLastName", lastName);
            try {
                  const send = await fetch(`apis/selectStudentByName?${params}`);
                  console.log("Success");
                  if (send.status == 200) {
                        return await send.json();
                  } else {
                        return null;
                  }
            } catch (error) {
                  console.log(error);
                  return false;
            }

      } else if (firstName != null) {
            const params = new URLSearchParams();
            params.append("studentFirstName", firstName);
            try {
                  const send = await fetch(`apis/selectFromStudentByFirstName?${params}`);
                  console.log("Success");
                  if (send.status == 200) {
                        return await send.json();
                  } else {
                        return null;
                  }
            } catch (error) {
                  console.log(error);
                  return false;
            }

      } else if (lastName != null) {
            const params = new URLSearchParams();
            params.append("studentLastName", lastName);
            try {
                  const send = await fetch(`apis/selectFromStudentByLastName?${params}`);
                  console.log("Success");
                  if (send.status == 200) {
                        return await send.json();
                  } else {
                        return null;
                  }
            } catch (error) {
                  console.log(error);
                  return false;
            }
            
      } else if (classRank != null) {
            const params = new URLSearchParams();
            params.append("studentClassYear", classRank);
            try {
                  const send = await fetch(`apis/selectFromStudentByClassYear?${params}`);
                  console.log("Success");
                  if (send.status == 200) {
                        return await send.json();
                  } else {
                        return null;
                  }
            } catch (error) {
                  console.log(error);
                  return false;
            }
            
      } else if (email != null) {
            const params = new URLSearchParams();
            params.append("studentEmail", email);
            try {
                  const send = await fetch(`apis/selectFromStudentByEmail?${params}`);
                  console.log("Success");
                  if (send.status == 200) {
                        return await send.json();
                  } else {
                        return null;
                  }
            } catch (error) {
                  console.log(error);
                  return false;
            }
            
      } else if (major != null) {
            const params = new URLSearchParams();
            params.append("studentMajor", major);
            try {
                  const send = await fetch(`apis/selectFromStudentByMajor?${params}`);
                  console.log("Success");
                  if (send.status == 200) {
                        return await send.json();
                  } else {
                        return null;
                  }
            } catch (error) {
                  console.log(error);
                  return false;
            }
            
      } else {
            return null;
      }
}

export async function addInstructor(firstName: string, lastName: string, rank: string, email: string, department? : string) {
      const instructor = makeInstructor(firstName,lastName,rank,email,department);

      if (department != undefined) {
            try {
            const send = await fetch("apis/insertIntoInstructorwDepartment", {method:"POST",body:JSON.stringify(instructor)});
                  console.log("Success");
                  if (send.status == 200) {
                        return await send.json();
                  } else {
                        return null;
                  }
            } catch (error) {
                  console.log(error);
                  return false;
            }
      } else {
            try {
            const send = await fetch("apis/insertIntoInstructorwoDepartment", {method:"POST",body:JSON.stringify(instructor)});
                  console.log("Success");
                  if (send.status == 200) {
                        return await send.json();
                  } else {
                        return null;
                  }
            } catch (error) {
                  console.log(error);
                  return false;
            }
      }

}

export async function deleteInstructor(instructor? : Instructor, firstName? : string, lastName? : string, rank?: string, email? : string, department? : string, instructorID?: number) {
      if (instructor == null && firstName != null && lastName != null && rank != null && email != null) {
            instructor = makeInstructor(firstName,lastName,rank,email,department);
      }
      if (instructorID != null) {
            try {
            const send = await fetch("apis/deleteFromInstructorByInstructorID", {method:"POST",body:JSON.stringify(instructorID)});
                  console.log("Success");
                  if (send.status == 200) {
                        return await send.json();
                  } else {
                        return null;
                  }
            } catch (error) {
                  console.log(error);
                  return false;
            }
            
      } else if (instructor != null) {
            try {
            const send = await fetch("apis/deleteFromInstructorByDetails", {method:"POST",body:JSON.stringify(instructor)});
                  console.log("Success");
                  if (send.status == 200) {
                        return await send.json();
                  } else {
                        return null;
                  }
            } catch (error) {
                  console.log(error);
                  return false;
            }
            
      } else {
            console.log("No data provided");
      }
}

export async function selectInstructor(instructor? : Instructor, firstName? : string, lastName? : string, rank?: string, email? : string, department? : string, instructorID?: number) {

      if (instructorID != null) {
            const params = new URLSearchParams();
            params.append("instructorID", instructorID.toFixed());
            try {
                  const send = await fetch(`apis/selectFromInstructorByID?${params}`);
                  console.log("Success");
                  if (send.status == 200) {
                        return await send.json();
                  } else {
                        return null;
                  }
            } catch (error) {
                  console.log(error);
                  return false;
            }
            
      } else if (firstName != null && lastName != null && email != null && rank != null && department != null) {
            const params = new URLSearchParams();
            params.append("instructorFirstName", firstName);
            params.append("instructorLastName", lastName);
            params.append("instructorEmail", email);
            params.append("instructorRank", rank);
            params.append("instructorDepartment", department);
            try {
                  const send = await fetch(`apis/insertIntoInstructorwDepartment?${params}`);
                  console.log("Success"); 
                  if (send.status == 200) {
                        return await send.json();
                  } else {
                        return null;
                  }
            } catch (error) {
                  console.log(error);
                  return false;
            }
            
      } else if (firstName != null && lastName != null) {
            const params = new URLSearchParams();
            params.append("instructorFirstName", firstName);
            params.append("instructorLastName", lastName);
            try {
                  const send = await fetch(`apis/selectInstructorByName?${params}`);
                  console.log("Success");
                  if (send.status == 200) {
                        return await send.json();
                  } else {
                        return null;
                  }
            } catch (error) {
                  console.log(error);
                  return false;
            }
            
      } else if (firstName != null) {
            const params = new URLSearchParams();
            params.append("instructorFirstName", firstName);
            try {
                  const send = await fetch(`apis/selectInstructorByFirstName?${params}`);
                  console.log("Success");
                  if (send.status == 200) {
                        return await send.json();
                  } else {
                        return null;
                  }
            } catch (error) {
                  console.log(error);
                  return false;
            }
            
      } else if (lastName != null) {
            const params = new URLSearchParams();
            params.append("instructorLastName", lastName);
            try {
                  const send = await fetch(`apis/selectInstructorByLastName?${params}`);
                  console.log("Success");
                  if (send.status == 200) {
                        return await send.json();
                  } else {
                        return null;
                  }
            } catch (error) {
                  console.log(error);
                  return false;
            }
            
      } else if (rank != null) {
            const params = new URLSearchParams();
            params.append("instructorRank", rank);
            try {
                  const send = await fetch(`apis/selectFromInstructorByInstructorRank?${params}`);
                  console.log("Success");
                  if (send.status == 200) {
                        return await send.json();
                  } else {
                        return null;
                  }
            } catch (error) {
                  console.log(error);
                  return false;
            }

      } else if (email != null) {
            const params = new URLSearchParams();
            params.append("instructorEmail", email);
            try {
                  const send = await fetch(`apis/selectInstructorByEmail?${params}`);
                  console.log("Success");
                  if (send.status == 200) {
                        return await send.json();
                  } else {
                        return null;
                  }
            } catch (error) {
                  console.log(error);
                  return false;
            }

      } else if (department != null) {
            const params = new URLSearchParams();
            params.append("instructorDepartment", department);
            try {
                  const send = await fetch(`apis/selectInstructorByDepartment?${params}`);
                  console.log("Success");
                  if (send.status == 200) {
                        return await send.json();
                  } else {
                        return null;
                  }
            } catch (error) {
                  console.log(error);
                  return false;
            }

      } else {
            return null;
      }
}

export async function addCourse(semester: string,
      year: number,
      coursePrefix: string,
      courseNumber: number,
      courseSection: number,
      daysOffered: string,
      timeOffered: string, 
      creditHours: number,
      enrollmentCap: number,
      instructor? : Instructor,
      instructorFirstName? : string, instructorLastName? : string, instructorRank?: string, instructorEmail? : string, instructorDepartment? : string,

      courseName?: string,
      room?: string) {

      let course : Course | null = null;

      if (instructor == null && instructorFirstName != null && instructorLastName != null && instructorRank != null && instructorEmail != null) {
            instructor = makeInstructor(instructorFirstName,instructorLastName,instructorRank, instructorEmail,instructorDepartment)
            course = makeCourse(semester,year,coursePrefix,courseNumber,courseSection,daysOffered,timeOffered,creditHours,instructor,enrollmentCap,courseName,room);
      } else if (instructor != null) {
            course = makeCourse(semester,year,coursePrefix,courseNumber,courseSection,daysOffered,timeOffered,creditHours,instructor,enrollmentCap,courseName,room);
      } else {
            return Error("Course unassigned");
      }

      
      if (course != null) {
            try {
            const send = await fetch("apis/insertIntoCoursewRoom&Name", {method:"POST",body:JSON.stringify(course)});
                  console.log("Success");
                  if (send.status == 200) {
                        return await send.json();
                  } else {
                        return null;
                  }
            } catch (error) {
                  console.log(error);
                  return false;
            }
      } else {
            return Error("No instructor given");
      }

}

export async function removeCourse(courseID: number) {
      try {
            const send = await fetch("apis/deleteCourseByID&Name", {method:"POST",body:JSON.stringify(courseID)});
                  console.log("Success");
                  if (send.status == 200) {
                        return await send.json();
                  } else {
                        return null;
                  }
            } catch (error) {
                  console.log(error);
                  return false;
            }
}

export async function selectCourse(courseID? : number, semester?: string,
year?: number,
coursePrefix?: string,
courseNumber?: number,
courseSection?: number,
daysOffered?: string,
timeOffered?: string, 
creditHours?: number,
instructor? : Instructor,
instructorFirstName? : string, instructorLastName? : string, instructorRank?: string, instructorEmail? : string, instructorDepartment? : string, instructorID?: number,
enrollmentCap?: number,
courseName?: string,
room?: string) {

      if (instructor == null && instructorFirstName != null && instructorLastName != null && instructorRank != null && instructorEmail != null) {
            instructor = makeInstructor(instructorFirstName,instructorLastName,instructorRank, instructorEmail,instructorDepartment)
      }

      if (courseID != null) {
            const params = new URLSearchParams();
            params.append("courseID", courseID.toFixed());
            try {
                  const send = await fetch(`apis/selectCourseByID?${params}`);
                  console.log("Success");
                  if (send.status == 200) {
                        return await send.json();
                  } else {
                        return null;
                  }
            } catch (error) {
                  console.log(error);
                  return false;
            }

      } else if (semester != null && year != null) {
            const params = new URLSearchParams();
            params.append("courseSemester", semester);
            params.append("courseYear", year.toFixed());
            try {
                  const send = await fetch(`apis/selectCourseByYear?${params}`);
                  console.log("Success");
                  if (send.status == 200) {
                        return await send.json();
                  } else {
                        return null;
                  }
            } catch (error) {
                  console.log(error);
                  return false;
            }
            
      } else if (coursePrefix != null) {
            const params = new URLSearchParams();
            params.append("coursePrefix", coursePrefix);
            try {
                  const send = await fetch(`apis/selectCourseByPrefix?${params}`);
                  console.log("Success");
                  if (send.status == 200) {
                        return await send.json();
                  } else {
                        return null;
                  }
            } catch (error) {
                  console.log(error);
                  return false;
            }
            
      } else if (courseNumber != null && courseSection != null) {
            const params = new URLSearchParams();
            params.append("courseNumber", courseNumber.toFixed());
            params.append("courseSection", courseSection.toFixed());
            try {
                  const send = await fetch(`apis/selectCourseByNumber?${params}`);
                  console.log("Success");
                  if (send.status == 200) {
                        return await send.json();
                  } else {
                        return null;
                  }
            } catch (error) {
                  console.log(error);
                  return false;
            }
            
      } else if (daysOffered != null && timeOffered != null) {
            const params = new URLSearchParams();
            params.append("daysOffered", daysOffered);
            params.append("timeOffered", timeOffered);
            try {
                  const send = await fetch(`apis/selectCourseByTime?${params}`);
                  console.log("Success");
                  if (send.status == 200) {
                        return await send.json();
                  } else {
                        return null;
                  }
            } catch (error) {
                  console.log(error);
                  return false;
            }
            
      } else if (instructorID != null) {
            const params = new URLSearchParams();
            params.append("instructorID", instructorID.toFixed());
            try {
                  const send = await fetch(`apis/selectCourseByInstructor?${params}`);
                  console.log("Success");
                  if (send.status == 200) {
                        return await send.json();
                  } else {
                        return null;
                  }
            } catch (error) {
                  console.log(error);
                  return false;
            }
            
      } else if (courseName != null) {
            const params = new URLSearchParams();
            params.append("courseName", courseName);
            try {
                  const send = await fetch(`apis/selectCourseByName?${params}`);
                  console.log("Success");
                  if (send.status == 200) {
                        return await send.json();
                  } else {
                        return null;
                  }
            } catch (error) {
                  console.log(error);
                  return false;
            }
            
      } else {
            return Error("Insufficient Detail provided");
      }
}

export async function enrollStudent(studentID : number, courseID: number) {

      try {
            const send = await fetch("apis/enrollStudent", {method:"POST",body:JSON.stringify({studentID,courseID})});
            console.log("Success");
            if (send.status == 200) {
                        return await send.json();
                  } else {
                        return null;
                  }
      } catch (error) {
            console.log(error);
            return false;
      }

}

export async function dropCourse(studentID : number, courseID: number){

      try {
            const send = await fetch("apis/dropCourse", {method:"POST",body:JSON.stringify({studentID,courseID})});
            console.log("Success");
            if (send.status == 200) {
                        return await send.json();
                  } else {
                        return null;
                  }
      } catch (error) {
            console.log(error);
            return false;
      }
}

export async function selectStudentID(student? : Student, firstName? : string, lastName? : string, major? : string, classRank? : string, email? : string) {

      if (firstName != undefined && lastName != undefined && email != undefined && classRank != undefined && major != undefined) {
            const params = new URLSearchParams();
            params.append("studentFirstName", firstName);
            params.append("studentLastName", lastName);
            params.append("studentEmail", email);
            params.append("studentClassYear", classRank);
            params.append("studentMajor", major);
            try {
                  const send = await fetch(`apis/selectFromStudentByDetailswMajor?${params}`);
                  console.log("Success");
                  if (send.status == 200) {
                        return await send.json();
                  } else {
                        return null;
                  }
            } catch (error) {
                  console.log(error);
                  return false;
            }
      } else if (firstName != undefined && lastName != undefined && email != undefined && classRank != undefined && major == undefined) {
            const params = new URLSearchParams();
            params.append("studentFirstName", firstName);
            params.append("studentLastName", lastName);
            params.append("studentEmail", email);
            params.append("studentClassYear", classRank);
            try {
                  const send = await fetch(`apis/selectFromStudentByDetails?${params}`);
                  console.log("Success");
                  if (send.status == 200) {
                        return await send.json();
                  } else {
                        return null;
                  }
            } catch (error) {
                  console.log(error);
                  return false;
            }
      } else if (student != undefined && student.major != undefined) {
            const params = new URLSearchParams();
            params.append("studentFirstName", student.firstName);
            params.append("studentLastName", student.lastName);
            params.append("studentEmail", student.email);
            params.append("studentClassYear", student.classYear);
            params.append("studentMajor", student.major);
            try {
                  const send = await fetch(`apis/selectFromStudentByDetailswMajor?${params}`);
                  console.log("Success");
                  if (send.status == 200) {
                        return await send.json();
                  } else {
                        return null;
                  }
            } catch (error) {
                  console.log(error);
                  return false;
            }
      } else if (student != undefined) {
            const params = new URLSearchParams();
            params.append("studentFirstName", student.firstName);
            params.append("studentLastName", student.lastName);
            params.append("studentEmail", student.email);
            params.append("studentClassYear", student.classYear);
            try {
                  const send = await fetch(`apis/selectFromStudentByDetails?${params}`);
                  console.log("Success");
                  if (send.status == 200) {
                        return await send.json();
                  } else {
                        return null;
                  }
            } catch (error) {
                  console.log(error);
                  return false;
            }
      } else {
            console.log("Insufficient input");
      }
}

export async function selectInstructorID(instructor? : Instructor, firstName? : string, lastName? : string, department? : string, rank? : string, email? : string) {
      if (firstName != undefined && lastName != undefined && email != undefined && rank != undefined && department != undefined) {
            const params = new URLSearchParams();
            params.append("InstructorFirstName", firstName);
            params.append("InstructorLastName", lastName);
            params.append("InstructorEmail", email);
            params.append("InstructorRank", rank);
            params.append("InstructorDepartment", department);
            try {
                  const send = await fetch(`apis/selectFromInstructorByDetailswDepartment?${params}`);
                  console.log("Success");
                  if (send.status == 200) {
                        return await send.json();
                  } else {
                        return null;
                  }
            } catch (error) {
                  console.log(error);
                  return false;
            }
      } else if (firstName != undefined && lastName != undefined && email != undefined && rank != undefined) {
            const params = new URLSearchParams();
            params.append("InstructorFirstName", firstName);
            params.append("InstructorLastName", lastName);
            params.append("InstructorEmail", email);
            params.append("InstructorRank", rank);
            try {
                  const send = await fetch(`apis/selectFromInstructorByDetailswoDepartment?${params}`);
                  console.log("Success");
                  if (send.status == 200) {
                        return await send.json();
                  } else {
                        return null;
                  }
            } catch (error) {
                  console.log(error);
                  return false;
            }
      } else if (instructor != undefined && instructor.department != undefined) {
            const params = new URLSearchParams();
            params.append("InstructorFirstName", instructor.firstName);
            params.append("InstructorLastName", instructor.lastName);
            params.append("InstructorEmail", instructor.email);
            params.append("InstructorRank", instructor.rank);
            params.append("InstructorDepartment", instructor.department);
            try {
                  const send = await fetch(`apis/selectFromInstructorByDetailswDepartment?${params}`);
                  console.log("Success");
                  if (send.status == 200) {
                        return await send.json();
                  } else {
                        return null;
                  }
            } catch (error) {
                  console.log(error);
                  return false;
            }
      } else if (instructor != undefined) {
            const params = new URLSearchParams();
            params.append("InstructorFirstName", instructor.firstName);
            params.append("InstructorLastName", instructor.lastName);
            params.append("InstructorEmail", instructor.email);
            params.append("InstructorRank", instructor.rank);
            try {
                  const send = await fetch(`apis/selectFromInstructorByDetailswoDepartment?${params}`);
                  console.log("Success");
                  if (send.status == 200) {
                        return await send.json();
                  } else {
                        return null;
                  }
            } catch (error) {
                  console.log(error);
                  return false;
            }
      } else {
            console.log("Insufficient input");
      }
}

export async function selectCourseID(course? : Course, instructor?: Instructor, instructorID?: number) {
      if (course != undefined && (instructor != undefined || instructorID != undefined)) {
            const params = new URLSearchParams();
            params.append("Year", course.year.toFixed());
            params.append("CoursePrefix", course.coursePrefix);
            params.append("CourseNumber", course.courseNumber.toFixed());
            params.append("CourseSection", course.courseSection.toFixed());
            params.append("DaysOffered", course.daysOffered);
            params.append("TimeOffered", course?.timeOffered);
            params.append("CreditHours", course?.creditHours.toFixed());
            params.append("InstructorID", instructorID || await selectInstructorID(instructor));
            params.append("EnrollmentCap", course?.enrollmentCap.toFixed());
            try {
                  const send = await fetch(`apis/selectCourseIDByDetails?${params}`);
                  console.log("Success");
                  if (send.status == 200) {
                        return await send.json();
                  } else {
                        return null;
                  }
            } catch (error) {
                  console.log(error);
                  return false;
            }
      } else {
            console.log("Insufficient input")
      }
} 