import fs from 'fs';
import express from 'express';
import { createServer } from 'vite';
import { initDB, db } from '../backend/databaseInitialization.ts';

initDB();

const app = express();

const vite = await createServer({
  server: {
    middlewareMode: true,
  },
  appType: 'custom',
});

app.use(vite.middlewares);
app.use(express.json());

// Calls

//// Start of Student

app.post(/\/apis\/insertStudentwMajor/, (req, res) => {
  console.log("Test", req.body);
  console.log("Test2", req.body.firstName);
  db.all(
        `INSERT INTO Student 
        (StudentFirstName, StudentLastName, ClassYear, StudentEmail, StudentMajor) 
        VALUES(?,?,?,?,?)`,
        [req.body.firstName,req.body.lastName,req.body.classYear,req.body.email,req.body.major],
        (err, rows) => {
        res.json(rows);
        }
  )});

app.post(/\/apis\/insertStudentwoMajor/, (req, res) => {
    db.all(
    `INSERT INTO Student 
    (StudentFirstName, StudentLastName, ClassYear, StudentEmail) 
    VALUES(?,?,?,?)`,
    [req.body.firstName,req.body.lastName,req.body.classYear,req.body.email],
    (err, rows) => {
    res.json(rows);
    }
    )
}
);

app.get(/\/apis\/selectStudentIDByDetails/, (req,res) => {
    db.all(
    `SELECT StudentID from Student WHERE
    StudentFirstName = ? AND 
    StudentLastName = ? AND 
    ClassYear = ? AND 
    StudentEmail = ? AND 
    StudentMajor = ?`,
    [req.body.StudentFirstName,req.body.StudentLastName,req.body.ClassYear,req.body.StudentEmail,req.body.StudentMajor],
    (err, rows) => {
    res.json(rows);
    }
)});

app.get(/\/apis\/selectStudentIDByDetails/, (req,res) => {
  db.all(
  `SELECT StudentID from Student WHERE
  StudentFirstName = ? AND 
  StudentLastName = ? AND 
  ClassYear = ? AND 
  StudentEmail = ?`,
  [req.body.StudentFirstName,req.body.StudentLastName,req.body.ClassYear,req.body.StudentEmail],
  (err, rows) => {
  res.json(rows);
  }
  );
});

app.post(/\/apis\/deleteFromStudentByDetails/, (req, res) => {
  db.all(
    `DELETE FROM Student
    WHERE StudentFirstName = ?
    AND StudentLastName = ?
    AND ClassYear = ?
    AND StudentEmail = ?
    AND StudentMajor = ?`,
    [req.body.StudentFirstName,req.body.StudentLastName,req.body.ClassYear,req.body.StudentEmail,req.body.StudentMajor],
    (err, rows) => {
    res.json(rows);
    }
  )
});

app.post(/\/apis\/deleteFromStudentbyStudentID/, (req, res) => {
  db.all(
    `DELETE FROM Student
    WHERE StudentID = ?`,
    [req.body.studentID],
    (err, rows) => {
      res.json(rows);
      }
  )});

app.get(/\/apis\/selectFromStudentByDetailswMajor/, (req, res) => {
    db.all(
      `SELECT * FROM Student
      WHERE StudentFirstName = ?
      AND StudentLastName = ?
      AND ClassYear = ?
      AND StudentEmail = ?
      AND StudentMajor = ?`,
      [req.body.StudentFirstName,req.body.StudentLastName,req.body.ClassYear,req.body.StudentEmail,req.body.StudentMajor],
      (err, rows) => {
        res.json(rows);
      }
    );})

  app.get(/\/apis\/selectFromStudentByDetails/, (req, res) => {
    db.all(
      `SELECT * FROM Student
      WHERE StudentFirstName = ?
      AND StudentLastName = ?
      AND ClassYear = ?
      AND StudentEmail = ?`,
      [req.body.StudentFirstName,req.body.StudentLastName,req.body.ClassYear,req.body.StudentEmail],
      (err, rows) => {
        res.json(rows);
      }
    );
  }
)

app.get(/\/apis\/selectFromStudentByFirstName/, (req,res) => {
  db.all(
    `SELECT * FROM Student WHERE StudentFirstName = ?`,
    [req.body.StudentFirstName],
    (err,rows) => {
      res.json(rows);
    }
  )
}
);

app.get(/\/apis\/selectFromStudentByLastName/, (req,res) => {
  db.all(
    `SELECT * FROM Student WHERE StudentLastName = ?`,
    [req.body.StudentLastName],
    (err,rows) => {
      res.json(rows);
    }
  )
}
);

app.get(/\/apis\/selectStudentByName/, (req,res) => {
  db.all(
    `SELECT * FROM Student WHERE StudentFirstName = ? AND StudentLastName = ?`,
    [req.body.StudentFirstName,req.body.StudentLastName],
    (err,rows) => {
      res.json(rows);
    }
  )
})

app.get(/\/apis\/selectFromStudentByClassYear/, (req,res) => {
  db.all(
    `SELECT * FROM Student WHERE ClassYear = ?`,
    [req.body.studentClassYear],
    (err,rows) => {
      res.json(rows);
    }
  )
}
);

app.get(/\/apis\/selectFromStudentByEmail/, (req,res) => {
  db.all(
    `SELECT * FROM Student WHERE StudentEmail = ?`,
    [req.body.StudentEmail],
    (err,rows) => {
      res.json(rows);
    }
  )
}
);

app.get(/\/apis\/selectFromStudentByMajor/, (req,res) => {
  db.all(
    `SELECT * FROM Student WHERE StudentMajor = ?`,
    [req.body.StudentMajor],
    (err,rows) => {
      res.json(rows);
    }
  )
}
);


app.get(/\/apis\/selectFromStudentByID/, (req,res) => {
  db.all(
    `SELECT * FROM Student WHERE StudentID = ?`,
    [req.body.studentID],
    (err,rows) => {
      res.json(rows);
    }
  )
}
);


//// End of Student

//// Start of Instructor

app.post(/\/apis\/insertIntoInstructorwDepartment/, (req, res) => {
            db.all(
                  `INSERT INTO Instructor 
                  (InstructorFirstName, InstructorLastName, InstructorRank, InstructorEmail, InstructorDepartment) 
                  VALUES(?,?,?,?,?)`,
                  [req.body.instructorFirstName,req.body.instructorLastName,req.body.instructorRank,req.body.instructorEmail,req.body.instructorDepartment],
                  (err, rows) => {
                  res.json(rows);
                  }
            )})
  app.post(/\/apis\/insertIntoInstructorwoDepartment/, (req, res) => {
            db.all(
            `INSERT INTO Instructor 
            (InstructorFirstName, InstructorLastName, InstructorRank, InstructorEmail) 
            VALUES(?,?,?,?)`,
            [req.body.instructorFirstName,req.body.instructorLastName,req.body.instructorRank,req.body.instructorEmail],
            (err, rows) => {
            res.json(rows);
            }
            )
      }
);

app.post(/\/apis\/deleteFromInstructorByDetails/, (req, res) => {
  db.all(
    `DELETE FROM Instructor
    WHERE InstructorFirstName = ?
    AND InstructorLastName = ?
    AND InstructorRank = ?
    AND InstructorEmail = ?
    AND InstructorDepartment = ?`,
    [req.body.instructorFirstName,req.body.instructorLastName,req.body.instructorRank,req.body.instructorEmail,req.body.instructorDepartment],
    (err, rows) => {
    res.json(rows);
    }
  )
});

app.post(/\/apis\/deleteFromInstructorByInstructorID/, (req, res) => {
  db.all(
    `DELETE FROM Instructor
    WHERE InstructorID = ?`,
    [req.body.instructorID],
    (err, rows) => {
      res.json(rows);
      }
  )});

app.get(/\/apis\/selectFromInstructorByDetailswDepartment/, (req, res) => {
    db.all(
      `SELECT * FROM Instructor
      WHERE InstructorFirstName = ?
      AND InstructorLastName = ?
      AND InstructorRank = ?
      AND InstructorEmail = ?
      AND InstructorDepartment = ?`,
      [req.body.instructorFirstName,req.body.instructorLastName,req.body.instructorRank,req.body.instructorEmail,req.body.instructorDepartment],
      (err, rows) => {
        res.json(rows);
      }
    );});

  app.get(/\/apis\/selectFromInstructorByDetailswoDepartment/, (req, res) => {
    db.all(
      `SELECT * FROM Instructor
      WHERE InstructorFirstName = ?
      AND InstructorLastName = ?
      AND InstructorRank = ?
      AND InstructorEmail = ?`,
      [req.body.instructorFirstName,req.body.instructorLastName,req.body.instructorRank,req.body.instructorEmail],
      (err, rows) => {
        res.json(rows);
      }
    );
  }
)
  
app.get(/\/apis\/selectInstructorIDByDetailswDepartment/, (req, res) => {
  db.all(
    `SELECT InstructorID FROM Instructor
    WHERE InstructorFirstName = ?
    AND InstructorLastName = ?
    AND InstructorRank = ?
    AND InstructorEmail = ?
    AND InstructorDepartment = ?`,
    [req.body.instructorFirstName,req.body.instructorLastName,req.body.instructorRank,req.body.instructorEmail,req.body.instructorDepartment],
    (err, rows) => {
      res.json(rows);
    }
  );});
app.get(/\/apis\/selectInstructorIDByDetailswoDepartment/, (req, res) => {
      db.all(
        `SELECT InstructorID FROM Instructor
        WHERE InstructorFirstName = ?
        AND InstructorLastName = ?
        AND InstructorRank = ?
        AND InstructorEmail = ?`,
        [req.body.instructorFirstName,req.body.instructorLastName,req.body.instructorRank,req.body.instructorEmail],
        (err, rows) => {
          res.json(rows);
        }
      );
    });

  app.get(/\/apis\/selectFromInstructorByFirstName/, (req,res) => {
    db.all(
      `SELECT * FROM Instructor WHERE InstructorFirstName = ?`,
      [req.body.instructorFirstName],
      (err,rows) => {
        res.json(rows);
      }
    )
  }
  );

  app.get(/\/apis\/selectFromInstructorByLastName/, (req,res) => {
    db.all(
      `SELECT * FROM Instructor WHERE InstructorLastName = ?`,
      [req.body.instructorLastName],
      (err,rows) => {
        res.json(rows);
      }
    )
  }
  );

  app.get(/\/apis\/selectInstructorByName/,(req,res) => {
    db.all(
      `select * FROM Instructor WHERE InstructorFirstName = ? AND InstructorLastName = ?`,
      [req.body.instructorFirstName,req.body.instructorLastName],
      (err,rows) => {
        res.json(rows);
      }
    )
  })

  app.get(/\/apis\/selectFromInstructorByInstructorRank/, (req,res) => {
    db.all(
      `SELECT * FROM Instructor WHERE InstructorRank = ?`,
      [req.body.instructorRank],
      (err,rows) => {
        res.json(rows);
      }
    )
  }
  );

  app.get(/\/apis\/selectInstructorByEmail/, (req,res) => {
    db.all(
      `SELECT * FROM Instructor WHERE InstructorEmail = ?`,
      [req.body.instructorEmail],
      (err,rows) => {
        res.json(rows);
      }
    )
  }
  );

  app.get(/\/apis\/selectInstructorByDepartment/, (req,res) => {
    db.all(
      `SELECT * FROM Instructor WHERE InstructorDepartment = ?`,
      [req.body.instructorDepartment],
      (err,rows) => {
        res.json(rows);
      }
    )
  }
  );

  app.get(/\/apis\/selectFromInstructorByID/, (req,res) => {
    db.all(
      `SELECT * FROM Instructor WHERE InstructorID = ?`,
      [req.body.instructorID],
      (err,rows) => {
        res.json(rows);
      }
    )
  }
  );


//// End of Instructor

//// Start of Course

  app.post(/\/apis\/insertIntoCoursewRoom&Name/, (req,res) => {
      db.all(
        `INSERT INTO Course ( 
        Semester,
        Year, 
        CoursePrefix, 
        CourseNumber, 
        CourseSection, 
        DaysOffered, 
        TimeOffered, 
        CreditHours, 
        InstructorID, 
        EnrollmentCap, 
        CourseName, 
        Room) VALUES (?,?,?,?,?,?,?,?,?,?,?)`,
        [req.body.semester, req.body.Year,req.body.coursePrefix,req.body.courseNumber,req.body.courseSection,req.body.daysOffered,req.body.timeOffered,req.body.creditHours,
          req.body.instructorID,
          req.body.enrollmentCap, req.body.courseName,req.body.courseRoom
        ],
        (err,rows) => {
          res.json(rows);
        }
      )});
  app.post(/\/apis\/insertIntoCoursewName/, (req,res) => {
    db.all(
        `INSERT INTO Course (
        Year, 
        CoursePrefix, 
        CourseNumber, 
        CourseSection, 
        DaysOffered, 
        TimeOffered, 
        CreditHours, 
        InstructorID, 
        EnrollmentCap, 
        CourseName)`,
        [req.body.courseYear,req.body.coursePrefix,req.body.courseNumber,req.body.courseSection,req.body.daysOffered,req.body.timeOffered,req.body.creditHours,
          req.body.instructorID,
          req.body.enrollmentCap, req.body.courseName
        ],
        (err,rows) => {
          res.json(rows);
        }
      )});

  app.post(/\/apis\/insertIntoCoursewRoom/, (req,res) => {
    db.all(
        `INSERT INTO Course ( 
        Year, 
        CoursePrefix, 
        CourseNumber, 
        CourseSection, 
        DaysOffered, 
        TimeOffered, 
        CreditHours, 
        InstructorID, 
        EnrollmentCap, 
        Room)`,
        [req.body.courseYear,req.body.coursePrefix,req.body.courseNumber,req.body.courseSection,req.body.daysOffered,req.body.timeOffered,req.body.creditHours,
          req.body.instructorID,
          req.body.enrollmentCap,req.body.courseRoom
        ],
        (err,rows) => {
          res.json(rows);
        }
      )});

  app.post(/\/apis\/insertIntoCoursewoRoom&Name/, (req,res) => {
    db.all(
        `INSERT INTO Course (
        Year, 
        CoursePrefix, 
        CourseNumber, 
        CourseSection, 
        DaysOffered, 
        TimeOffered, 
        CreditHours, 
        InstructorID, 
        EnrollmentCap)`,
        [req.body.courseYear,req.body.coursePrefix,req.body.courseNumber,req.body.courseSection,req.body.daysOffered,req.body.timeOffered,req.body.creditHours,
          req.body.instructorID,
          req.body.enrollmentCap
        ],
        (err,rows) => {
          res.json(rows);
        }
      )});

  app.get(/\/apis\/selectCourseIDByDetails/, (req,res) => {
    db.all(
        `SELECT CourseID FROM Course WHERE
        Year = ? AND 
        CoursePrefix = ? AND
        CourseNumber = ? AND 
        CourseSection = ? AND
        DaysOffered = ? AND
        TimeOffered = ? AND
        CreditHours = ? AND
        InstructorID = ? AND
        EnrollmentCap = ?`,
        [req.body.courseYear,req.body.coursePrefix,req.body.courseNumber,req.body.courseSection,req.body.daysOffered,req.body.timeOffered,req.body.creditHours,
          req.body.instructorID,
          req.body.enrollmentCap],
        (err,rows) => {
          res.json(rows);
        }
    )
  })

  app.get(/\/apis\/deleteCourseByID/, (req,res) => {
    db.all(
      `DELETE FROM Course WHERE CourseID = ?`,
      [req.body.courseID],
      (err,rows) => {
        res.json(rows);
      }
    )
  })

  app.get(/\/apis\/selectCourseByID/, (req,res) => {
    db.all(
      `SELECT * FROM Course WHERE CourseID = ?`,
      [req.body.courseID],
      (err,rows) => {
        res.json(rows);
      }
    )
  })

  app.get(/\/apis\/selectCourseByYear/, (req,res) => {
    db.all(
      `SELECT * FROM Course WHERE Semester = ? AND Year = ?`,
      [req.body.courseSemester,req.body.courseYear],
      (err,rows) => {
        res.json(rows);
      }
    )
  })

  app.get(/\/apis\/selectCourseByPrefix/, (req,res) => {
    db.all(
      `SELECT * FROM Course WHERE CoursePrefix = ?`,
      [req.body.coursePrefix],
      (err,rows) => {
        res.json(rows);
      }
    )
  })

  app.get(/\/apis\/selectCourseByNumber/, (req,res) => {
    db.all(
      `SELECT * FROM Course WHERE CourseNumber = ? AND CourseSection = ?`,
      [req.body.courseNumber, req.body.courseSection],
      (err,rows) => {
        res.json(rows);
      }
    )
  })

  app.get(/\/apis\/selectCourseByTime/, (req,res) => {
    db.all(
      `SELECT * FROM Course WHERE DaysOffered = ? AND TimeOffered = ?`,
      [req.body.daysOffered,req.body.timeOffered],
      (err,rows) => {
        res.json(rows);
      }
    )
  })

  app.get(/\/apis\/selectCourseByInstructor/, (req,res) => {
    db.all(
      `SELECT * FROM Course WHERE InstructorID = ?`,
      [req.body.instructorID],
      (err,rows) => {
        res.json(rows);
      }
    )
  })

  app.get(/\/apis\/selectCourseByName/, (req,res) => {
    db.all(
      `SELECT * FROM Course WHERE CourseName = ?`,
      [req.body.courseName],
      (err,rows) => {
        res.json(rows);
      }
    )
  })


//// Enrollments

  app.post(/\/apis\/enrollStudent/, (req,res) => {
    db.all(
      `INSERT INTO Enrollment (CourseID, StudentID)
      VALUES (?, ?)`,
      [req.body.CourseID, req.body.StudentID],
      (err, rows) => {
        res.json(rows);
      }
    )
  })

  app.post(/\/apis\/dropCourse/, (req, res) => {
    db.all(
      `DELETE FROM Enrollment WHERE CourseNumber = ? AND StudentID = ?`,
      [req.body.courseID,req.body.studentID],
      (err, rows) => {
        res.json(rows);
      }
    )
  })


// Call Build

app.get(/.*/, async (req, res) => {
  const url = req.originalUrl;

  try {
    const template = await vite.transformIndexHtml(url, fs.readFileSync('./index.html', 'utf-8'));

    const html = template.replace(`<!--outlet-->`, "");
    res.status(200).set({ 'Content-Type': 'text/html' }).end(html);
  } catch (error) {
    res.status(500).end(error);
  }
});

app.listen(4173, () => {
  console.log('http://localhost:4173');
});

