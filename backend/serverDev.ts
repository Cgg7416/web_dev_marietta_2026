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
  db.all(
        `INSERT INTO Student 
        (StudentFirstName, StudentLastName, ClassYear, StudentEmail, StudentMajor) 
        VALUES(?,?,?,?,?)`,
        [req.body.firstName,req.body.lastName,req.body.classYear,req.body.email,req.body.major],
        (err, rows) => {
        if (err) { res.status(500);} else { res.json(rows);}
        }
  )});

app.post(/\/apis\/insertStudentwoMajor/, (req, res) => {
    db.all(
    `INSERT INTO Student 
    (StudentFirstName, StudentLastName, ClassYear, StudentEmail) 
    VALUES(?,?,?,?)`,
    [req.body.firstName,req.body.lastName,req.body.classYear,req.body.email],
    (err, rows) => {
    if (err) { res.status(500);} else { res.json(rows);}
    }
    )
}
);

app.get(/\/apis\/selectStudentIDByDetailswMajor/, (req,res) => {
    db.all(
    `SELECT StudentID from Student WHERE
    StudentFirstName = ? AND 
    StudentLastName = ? AND 
    ClassYear = ? AND 
    StudentEmail = ? AND 
    StudentMajor = ?`,
    [req.query.firstName,req.query.lastName,req.query.classYear,req.query.email,req.query.major],
    (err, rows) => {
    if (err) { res.status(500);} else { res.json(rows[0]);}
    }
)});

app.get(/\/apis\/selectStudentIDByDetails/, (req,res) => {
  db.all(
  `SELECT StudentID from Student WHERE
  StudentFirstName = ? AND 
  StudentLastName = ? AND 
  ClassYear = ? AND 
  StudentEmail = ?`,
  [req.query.firstName,req.query.lastName,req.query.classYear,req.query.email],
  (err, rows) => {
  if (err) { res.status(500);} else { res.json(rows[0]);}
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
    [req.body.firstName,req.body.lastName,req.body.classYear,req.body.email,req.body.major],
    (err, rows) => {
    if (err) { res.status(500);} else { res.json(rows);}
    }
  )
});

app.post(/\/apis\/deleteFromStudentbyStudentID/, (req, res) => {
  db.all(
    `DELETE FROM Student
    WHERE StudentID = ?`,
    [req.body.studentID],
    (err, rows) => {
      if (err) { res.status(500);} else { res.json(rows);}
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
      [req.query.firstName,req.query.lastName,req.query.classYear,req.query.email,req.query.major],
      (err, rows) => {
        if (err) { res.status(500);} else { res.json(rows);}
      }
    );})

  app.get(/\/apis\/selectFromStudentByDetails/, (req, res) => {
    db.all(
      `SELECT * FROM Student
      WHERE StudentFirstName = ?
      AND StudentLastName = ?
      AND ClassYear = ?
      AND StudentEmail = ?`,
      [req.query.firstName,req.query.lastName,req.query.classYear,req.query.email],
      (err, rows) => {
        if (err) { res.status(500);} else { res.json(rows);}
      }
    );
  }
)

app.get(/\/apis\/selectFromStudentByFirstName/, (req,res) => {
  db.all(
    `SELECT * FROM Student WHERE StudentFirstName = ?`,
    [req.query.firstName],
    (err,rows) => {
      if (err) { res.status(500);} else { res.json(rows);}
    }
  )
}
);

app.get(/\/apis\/selectFromStudentByLastName/, (req,res) => {
  db.all(
    `SELECT * FROM Student WHERE StudentLastName = ?`,
    [req.query.lastName],
    (err,rows) => {
      if (err) { res.status(500);} else { res.json(rows);}
    }
  )
}
);

app.get(/\/apis\/selectStudentByName/, (req,res) => {
  db.all(
    `SELECT * FROM Student WHERE StudentFirstName = ? AND StudentLastName = ?`,
    [req.query.firstName,req.query.lastName],
    (err,rows) => {
      if (err) { res.status(500);} else { res.json(rows);}
    }
  )
})

app.get(/\/apis\/selectFromStudentByClassYear/, (req,res) => {
  db.all(
    `SELECT * FROM Student WHERE ClassYear = ?`,
    [req.query.classYear],
    (err,rows) => {
      if (err) { res.status(500);} else { res.json(rows);}
    }
  )
}
);

app.get(/\/apis\/selectFromStudentByEmail/, (req,res) => {
  db.all(
    `SELECT * FROM Student WHERE StudentEmail = ?`,
    [req.query.email],
    (err,rows) => {
      if (err) { res.status(500);} else { res.json(rows);}
    }
  )
}
);

app.get(/\/apis\/selectFromStudentByMajor/, (req,res) => {
  db.all(
    `SELECT * FROM Student WHERE StudentMajor = ?`,
    [req.query.major],
    (err,rows) => {
      if (err) { res.status(500);} else { res.json(rows);}
    }
  )
}
);


app.get(/\/apis\/selectFromStudentByID/, (req,res) => {
  db.all(
    `SELECT * FROM Student WHERE StudentID = ?`,
    [req.query.studentID],
    (err,rows) => {
      if (err) { res.status(500);} else { res.json(rows);}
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
                  [req.body.firstName,req.body.lastName,req.body.rank,req.body.email,req.body.department],
                  (err, rows) => {
                  if (err) { res.status(500);} else { res.json(rows);}
                  }
            )})
  app.post(/\/apis\/insertIntoInstructorwoDepartment/, (req, res) => {
            db.all(
            `INSERT INTO Instructor 
            (InstructorFirstName, InstructorLastName, InstructorRank, InstructorEmail) 
            VALUES(?,?,?,?)`,
            [req.body.firstName,req.body.lastName,req.body.rank,req.body.email],
            (err, rows) => {
            if (err) { res.status(500);} else { res.json(rows);}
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
    [req.body.firstName,req.body.lastName,req.body.rank,req.body.email,req.body.department],
    (err, rows) => {
    if (err) { res.status(500);} else { res.json(rows);}
    }
  )
});

app.post(/\/apis\/deleteFromInstructorByInstructorID/, (req, res) => {
  db.all(
    `DELETE FROM Instructor
    WHERE InstructorID = ?`,
    [req.body.instructorID],
    (err, rows) => {
      if (err) { res.status(500);} else { res.json(rows);}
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
      [req.query.firstName,req.query.lastName,req.query.rank,req.query.email,req.query.department],
      (err, rows) => {
        if (err) { res.status(500);} else { res.json(rows);}
      }
    );});

  app.get(/\/apis\/selectFromInstructorByDetailswoDepartment/, (req, res) => {
    db.all(
      `SELECT * FROM Instructor
      WHERE InstructorFirstName = ?
      AND InstructorLastName = ?
      AND InstructorRank = ?
      AND InstructorEmail = ?`,
      [req.query.firstName,req.query.lastName,req.query.rank,req.query.email],
      (err, rows) => {
        if (err) { res.status(500);} else { res.json(rows);}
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
    [req.query.firstName,req.query.lastName,req.query.rank,req.query.email,req.query.department],
    (err, rows) => {
      if (err) { res.status(500);} else { console.log(res); res.json(rows[0]);}
    }
  );});
  
app.get(/\/apis\/selectInstructorIDByDetailswoDepartment/, (req, res) => {
      db.all(
        `SELECT InstructorID FROM Instructor
        WHERE InstructorFirstName = ?
        AND InstructorLastName = ?
        AND InstructorRank = ?
        AND InstructorEmail = ?`,
        [req.query.firstName,req.query.lastName,req.query.rank,req.query.email],
        (err, rows) => {
          if (err) { res.status(500);} else { console.log(res); res.json(rows[0]);}
        }
      );
    });

  app.get(/\/apis\/selectFromInstructorByFirstName/, (req,res) => {
    db.all(
      `SELECT * FROM Instructor WHERE InstructorFirstName = ?`,
      [req.query.firstName],
      (err,rows) => {
        if (err) { res.status(500);} else { res.json(rows);}
      }
    )
  }
  );

  app.get(/\/apis\/selectFromInstructorByLastName/, (req,res) => {
    db.all(
      `SELECT * FROM Instructor WHERE InstructorLastName = ?`,
      [req.query.lastName],
      (err,rows) => {
        if (err) { res.status(500);} else { res.json(rows);}
      }
    )
  }
  );

  app.get(/\/apis\/selectInstructorByName/,(req,res) => {
    db.all(
      `select * FROM Instructor WHERE InstructorFirstName = ? AND InstructorLastName = ?`,
      [req.query.firstName,req.query.lastName],
      (err,rows) => {
        if (err) { res.status(500);} else { res.json(rows);}
      }
    )
  })

  app.get(/\/apis\/selectFromInstructorByInstructorRank/, (req,res) => {
    db.all(
      `SELECT * FROM Instructor WHERE InstructorRank = ?`,
      [req.query.rank],
      (err,rows) => {
        if (err) { res.status(500);} else { res.json(rows);}
      }
    )
  }
  );

  app.get(/\/apis\/selectInstructorByEmail/, (req,res) => {
    db.all(
      `SELECT * FROM Instructor WHERE InstructorEmail = ?`,
      [req.query.email],
      (err,rows) => {
        if (err) { res.status(500);} else { res.json(rows);}
      }
    )
  }
  );

  app.get(/\/apis\/selectInstructorByDepartment/, (req,res) => {
    db.all(
      `SELECT * FROM Instructor WHERE InstructorDepartment = ?`,
      [req.query.department],
      (err,rows) => {
        if (err) { res.status(500);} else { res.json(rows);}
      }
    )
  }
  );

  app.get(/\/apis\/selectFromInstructorByID/, (req,res) => {
    db.all(
      `SELECT * FROM Instructor WHERE InstructorID = ?`,
      [req.query.instructorID],
      (err,rows) => {
        if (err) { res.status(500);} else { res.json(rows);}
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
        [req.body.semester, req.body.year,req.body.coursePrefix,req.body.courseNumber,req.body.courseSection,req.body.daysOffered,req.body.timeOffered,req.body.creditHours,
          req.body.instructorID,
          req.body.enrollmentCap, req.body.courseName,req.body.courseRoom
        ],
        (err,rows) => {
          if (err) { res.status(500);} else { res.json(rows);}
        }
      )});
  app.post(/\/apis\/insertIntoCoursewName/, (req,res) => {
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
        CourseName) VALUES(?,?,?,?,?,?,?,?,?,?)`,
        [req.body.semester,req.body.year,req.body.coursePrefix,req.body.courseNumber,req.body.courseSection,req.body.daysOffered,req.body.timeOffered,req.body.creditHours,
          req.body.instructorID,
          req.body.enrollmentCap, req.body.courseName
        ],
        (err,rows) => {
          if (err) { res.status(500);} else { res.json(rows);}
        }
      )});

  app.post(/\/apis\/insertIntoCoursewRoom/, (req,res) => {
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
        Room) VALUES(?,?,?,?,?,?,?,?,?,?)`,
        [req.body.semester,req.body.year,req.body.coursePrefix,req.body.courseNumber,req.body.courseSection,req.body.daysOffered,req.body.timeOffered,req.body.creditHours,
          req.body.instructorID,
          req.body.enrollmentCap,req.body.courseRoom
        ],
        (err,rows) => {
          if (err) { res.status(500);} else { res.json(rows);}
        }
      )});

  app.post(/\/apis\/insertIntoCoursewoRoom&Name/, (req,res) => {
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
        EnrollmentCap) VALUES(?,?,?,?,?,?,?,?,?,?)`,
        [req.body.semester,req.body.year,req.body.coursePrefix,req.body.courseNumber,req.body.courseSection,req.body.daysOffered,req.body.timeOffered,req.body.creditHours,
          req.body.instructorID,
          req.body.enrollmentCap
        ],
        (err,rows) => {
          if (err) { res.status(500);} else { res.json(rows);}
        }
      )});

  app.get(/\/apis\/selectCourseIDByDetails/, (req,res) => {
    db.all(
        `SELECT CourseID FROM Course WHERE
        Semester = ? AND
        Year = ? AND 
        CoursePrefix = ? AND
        CourseNumber = ? AND 
        CourseSection = ? AND
        DaysOffered = ? AND
        TimeOffered = ? AND
        CreditHours = ? AND
        InstructorID = ? AND
        EnrollmentCap = ?`,
        [req.query.semester, req.query.year,req.query.coursePrefix,req.query.courseNumber,req.query.courseSection,req.query.daysOffered,req.query.timeOffered,req.query.creditHours,
          req.query.instructorID,
          req.query.enrollmentCap],
        (err,rows) => {
          if (err) { res.status(500);} else { res.json(rows);}
        }
    )
  })

  app.get(/\/apis\/deleteCourseByID/, (req,res) => {
    db.all(
      `DELETE FROM Course WHERE CourseID = ?`,
      [req.body.courseID],
      (err,rows) => {
        if (err) { res.status(500);} else { res.json(rows);}
      }
    )
  })

  app.get(/\/apis\/selectCourseByID/, (req,res) => {
    db.all(
      `SELECT * FROM Course WHERE CourseID = ?`,
      [req.query.courseID],
      (err,rows) => {
        if (err) { res.status(500);} else { res.json(rows);}
      }
    )
  })

  app.get(/\/apis\/selectCourseByYear/, (req,res) => {
    db.all(
      `SELECT * FROM Course WHERE Semester = ? AND Year = ?`,
      [req.query.semester,req.query.year],
      (err,rows) => {
        if (err) { res.status(500);} else { res.json(rows);}
      }
    )
  })

  app.get(/\/apis\/selectCourseByPrefix/, (req,res) => {
    db.all(
      `SELECT * FROM Course WHERE CoursePrefix = ?`,
      [req.query.coursePrefix],
      (err,rows) => {
        if (err) { res.status(500);} else { res.json(rows);}
      }
    )
  })

  app.get(/\/apis\/selectCourseByNumber/, (req,res) => {
    db.all(
      `SELECT * FROM Course WHERE CourseNumber = ? AND CourseSection = ?`,
      [req.query.courseNumber, req.query.courseSection],
      (err,rows) => {
        if (err) { res.status(500);} else { res.json(rows);}
      }
    )
  })

  app.get(/\/apis\/selectCourseByTime/, (req,res) => {
    db.all(
      `SELECT * FROM Course WHERE DaysOffered = ? AND TimeOffered = ?`,
      [req.query.daysOffered,req.query.timeOffered],
      (err,rows) => {
        if (err) { res.status(500);} else { res.json(rows);}
      }
    )
  })

  app.get(/\/apis\/selectCourseByInstructor/, (req,res) => {
    db.all(
      `SELECT * FROM Course WHERE InstructorID = ?`,
      [req.query.instructorID],
      (err,rows) => {
        if (err) { res.status(500);} else { res.json(rows);}
      }
    )
  })

  app.get(/\/apis\/selectCourseByName/, (req,res) => {
    db.all(
      `SELECT * FROM Course WHERE CourseName = ?`,
      [req.query.courseName],
      (err,rows) => {
        if (err) { res.status(500);} else { res.json(rows);}
      }
    )
  })

  app.get(/\/apis\/getCourseEnrollmentCap/, (req, res) => {
    db.all(
      `SELECT EnrollmentCap FROM Course WHERE CourseID = ?`,
      [req.query.courseID],
      (err,rows) => {
        if (err) { res.status(500);} else { res.json(rows[0]);}
      }
    )
  })


//// Enrollments

  app.post(/\/apis\/enrollStudent/, (req,res) => {
    db.all(
      `INSERT INTO Enrollment (CourseID, StudentID)
      VALUES (?, ?)`,
      [req.body.courseID, req.body.studentID],
      (err, rows) => {
        if (err) { res.status(500);} else { return true;}
      }
    )
  })

  app.get(/\/apis\/getEnrollments/, (req,res) => {
    db.all(
      `SELECT COUNT (*) AS Enrollments FROM Enrollment WHERE CourseID = ?`,
      [req.query.courseID],
      (err,rows) => {
        if (err) { res.status(500);} else { res.json(rows[0]);}
      }
    )
  })

  app.get(/\/apis\/checkEnrollment/, (req,res) => {
    db.all(
      `SELECT * FROM Enrollment WHERE CourseID = ? AND StudentID = ?`,
      [req.query.courseID,req.query.studentID],
      (err,rows) => {
        if (err) { res.status(500);} else { res.json();}
      }
    )
  })

  app.post(/\/apis\/dropCourse/, (req, res) => {
    db.all(
      `DELETE FROM Enrollment WHERE CourseID = ? AND StudentID = ?`,
      [req.body.courseID,req.body.studentID],
      (err, rows) => {
        if (err) { res.status(500);} else { return true;}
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

