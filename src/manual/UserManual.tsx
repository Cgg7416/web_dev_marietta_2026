import "../index.css";

import {
  Typography,
  CardContent,
  Accordion,
  Divider,
  AccordionSummary,
  AccordionDetails,
  Card,
  List,
  ListItem,
  ListItemText
} from "@mui/material";

import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

import type { ReactNode } from "react";

// Shared Formatting

const headingStyle = {
  textAlign: "left",
  mt: "2vh",
  mb: "3vh"
};

const paragraphStyle = {
  textAlign: "left",
  mt: "1vh",
  mb: "1vh"
};

const secondaryParagraphStyle = {
  textAlign: "left",
  color: "text.secondary",
  mt: "1vh",
  mb: "1vh"
};

type ManualItem = [string, string];

// ======================================================
// MAIN USER MANUAL
// ======================================================

export default function UserManual() {
  return (
    <>
      <Card>
        <CardContent>

          <Typography variant="h6">
            Need help on another page?
          </Typography>

          <Divider />

          <ManualList
            items={[
              [
                "Press the 'Help' Button in the lower right-hand corner",
                "This will return you to the Manual page so you can view the full manual. By default, it will be set to the User Manual."
              ],
              [
                "Filling out a form? Press the '?' button beside the form title.",
                "This will bring up information about the form, including valid inputs and tips for completing the form."
              ],
              [
                "Looking for student, instructor, or course information?",
                "Use the View Courses or View Students pages to retrieve information stored in the Course Registration System."
              ],
              [
                "Not seeing recently added information?",
                "Use the available refresh button to retrieve the latest records from the database."
              ],
              [
                "Receiving an error message?",
                "Review the message displayed near the top of the form. Correct any invalid information before submitting again."
              ]
            ]}
          />

        </CardContent>
      </Card>

      <StudentFAQ />
      <InstructorFAQ />
      <AdministratorFAQ />
      <DetailedHowTo />
      <PageSummary />
      <Troubleshooting />

    </>
  );
}

// ======================================================
// REUSABLE MANUAL COMPONENTS
// ======================================================

function SectionHeading({ title }: { title: string }) {
  return (
    <>
      <Typography variant="h3" sx={headingStyle}>
        {title}
      </Typography>

      <Divider />
    </>
  );
}

function SubHeading({ title }: { title: string }) {
  return (
    <>
      <Typography
        variant="body1"
        sx={{
          textAlign: "left",
          fontWeight: "bold",
          mt: "2vh"
        }}
      >
        {title}
      </Typography>

      <Divider />
    </>
  );
}

function ManualAccordion({
  title,
  children
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <Accordion>

      <AccordionSummary expandIcon={<ExpandMoreIcon />}>
        <Typography variant="body1">
          {title}
        </Typography>
      </AccordionSummary>

      <AccordionDetails>
        {children}
      </AccordionDetails>

    </Accordion>
  );
}

function ManualList({
  items
}: {
  items: ManualItem[];
}) {
  return (
    <List>
      {items.map(([primary, secondary], index) => (
        <ListItem key={`${primary}-${index}`}>
          <ListItemText
            sx={{ textAlign: "left" }}
            primary={primary}
            secondary={secondary}
          />
        </ListItem>
      ))}
    </List>
  );
}

function FAQItem({
  question,
  answer
}: {
  question: string;
  answer: string;
}) {
  return (
    <ManualAccordion title={question}>

      <Typography variant="body2" sx={paragraphStyle}>
        {answer}
      </Typography>

    </ManualAccordion>
  );
}

function HelpReminder() {
  return (
    <Typography
      variant="body2"
      sx={{
        textAlign: "center",
        mt: "2vh"
      }}
    >
      If at any point during the process you need to
      refer to this information, click the '?' button
      beside the form title or the Help button in the
      lower right-hand corner of the website.
    </Typography>
  );
}

function SubmissionInstructions({
  message
}: {
  message: string;
}) {
  return (
    <>
      <SubHeading title="Submission" />

      <Typography
        variant="body2"
        sx={secondaryParagraphStyle}
      >
        Once you submit the information, the form will
        check that all required inputs are valid. If any
        information is missing or invalid, an error
        message will appear near the top of the form
        explaining what needs to be corrected.
      </Typography>

      <Typography
        variant="body2"
        sx={secondaryParagraphStyle}
      >
        If the information is valid, the application
        will submit the information to the database.
        Please wait for the operation to complete
        before submitting again.
      </Typography>

      <Typography
        variant="body2"
        sx={secondaryParagraphStyle}
      >
        {message}
      </Typography>

      <Typography
        variant="body2"
        sx={secondaryParagraphStyle}
      >
        If a database error occurs, the application
        will display an error message instead of a
        successful confirmation.
      </Typography>

      <HelpReminder />
    </>
  );
}

// ======================================================
// STUDENT FAQ
// ======================================================

function StudentFAQ() {
  return (
    <>
      <SectionHeading title="Student FAQ" />

      <FAQItem
        question="How do I register for courses?"
        answer="To register for a course, go to the Register Course page. Select your student record from the student dropdown and select the course you wish to register for from the course dropdown. Review the selected information and submit the registration. For more information, see How to Register for a Course in the how-to guides below."
      />

      <FAQItem
        question="How do I drop a course?"
        answer="To drop a course, go to the Drop Course page. Select your student record from the dropdown. The application will retrieve the courses you are currently registered for. Select the course you wish to drop and submit the form. For more information, see How to Drop a Course below."
      />

      <FAQItem
        question="How do I view the courses I am registered for?"
        answer="Go to the View Courses page and select Student as the viewing option. Select your student record from the dropdown and press View Courses. A table will display the courses you are currently registered for."
      />

      <FAQItem
        question="How do I know if my course registration was successful?"
        answer="A successful confirmation message will appear after the registration operation has been completed. You can also verify your registration by visiting the View Courses page, selecting Student, and viewing your registered courses."
      />

      <FAQItem
        question="Can I register for the same course twice?"
        answer="No. The registration system checks whether a student is already registered for the selected course. If an existing registration is found, the duplicate registration will be rejected."
      />

      <FAQItem
        question="What happens if a course is full?"
        answer="Each course has an enrollment cap that determines the maximum number of students permitted to register. If the course has reached its enrollment capacity, the registration will be rejected. You will need to select another available course or contact an administrator."
      />

      <FAQItem
        question="Why is my name not appearing in the student dropdown?"
        answer="Your student information must first be added to the Course Registration System through the Enroll Student page. If your information was recently added, refresh the student records or reload the page."
      />

      <FAQItem
        question="Why is a course not appearing in the registration dropdown?"
        answer="The course must first be added to the Course Registration System. Courses from previous years are excluded from the registration dropdown. If the course was recently added, refresh the available course records."
      />

      <FAQItem
        question="Can I drop a course that I am not registered for?"
        answer="No. The Drop Course page only displays courses associated with the selected student's existing registrations."
      />

      <FAQItem
        question="Will my course registrations be saved if I close the website?"
        answer="Yes. Successfully completed course registrations are stored in the application's database. Your registrations should remain available when you return to the website."
      />

    </>
  );
}

// ======================================================
// INSTRUCTOR FAQ
// ======================================================

function InstructorFAQ() {
  return (
    <>
      <SectionHeading title="Instructor FAQ" />

      <FAQItem
        question="How do I view the courses I am teaching?"
        answer="Go to the View Courses page and select Instructor as the viewing option. Select your instructor record from the dropdown and press View Courses. A table will display the courses associated with your instructor record."
      />

      <FAQItem
        question="How do I view the students registered for my course?"
        answer="Go to the View Students page and select Course as the viewing option. Select the appropriate course, section, semester, and year from the course dropdown and press View Students. A table will display the students registered for that course."
      />

      <FAQItem
        question="How do I view students registered during a particular semester?"
        answer="Go to the View Students page and select Semester as the viewing option. Select the appropriate semester and year and press View Students. The resulting table will display student registrations associated with that semester."
      />

      <FAQItem
        question="Why is my name not appearing in the instructor dropdown?"
        answer="Your instructor information must first be added to the system using the Add Instructor page. If your information was recently added, refresh the instructor records."
      />

      <FAQItem
        question="Why are no courses appearing under my instructor record?"
        answer="Courses must be created and associated with your instructor record through the Add Course page. If no courses have been assigned to you, the View Courses page will display an empty-results message."
      />

      <FAQItem
        question="How do I view the enrollment capacity of a course?"
        answer="Go to the View Courses page and select the appropriate student or instructor. The course table includes an Enrollment Cap column that displays the maximum number of students permitted to register for each course."
      />

      <FAQItem
        question="Why does a student appear more than once in the semester results?"
        answer="The semester viewing option displays individual course registrations. If a student is registered for multiple courses during the selected semester, the student may appear once for each registered course."
      />

    </>
  );
}

// ======================================================
// ADMINISTRATOR FAQ
// ======================================================

function AdministratorFAQ() {
  return (
    <>
      <SectionHeading title="Administrator FAQ" />

      <FAQItem
        question="How do I enroll a student into the system?"
        answer="Go to the Enroll Student page and complete the form using the student's information. Submit the form and wait for a successful database confirmation. For more information, see How to Enroll a Student below."
      />

      <FAQItem
        question="How do I add an instructor?"
        answer="Go to the Add Instructor page and complete the form using the instructor's information. Submit the form to add the instructor to the database. For more information, see How to Add an Instructor below."
      />

      <FAQItem
        question="How do I add a course?"
        answer="Go to the Add Course page and complete the form using the course information. The instructor associated with the course must already exist in the system. For more information, see How to Add a Course below."
      />

      <FAQItem
        question="What order should information be added to the system?"
        answer="Students and instructors should first be added using the Enroll Student and Add Instructor pages. Courses can then be created using existing instructors. Once students and courses exist, students can be registered for courses using the Register Course page."
      />

      <FAQItem
        question="How do I register an existing student for a course?"
        answer="Go to the Register Course page. Select the existing student and course from their respective dropdowns. Review the information and submit the registration."
      />

      <FAQItem
        question="How do I remove a student from a course?"
        answer="Go to the Drop Course page. Select the student and then select one of their registered courses. Submit the form to remove the student's registration. This does not remove the student's record or the course itself from the system."
      />

      <FAQItem
        question="How do I view a student's course schedule?"
        answer="Go to the View Courses page, select Student, and select the appropriate student record. Press View Courses to retrieve the student's registered courses."
      />

      <FAQItem
        question="How do I view an instructor's course schedule?"
        answer="Go to the View Courses page, select Instructor, and select the appropriate instructor record. Press View Courses to retrieve the courses assigned to that instructor."
      />

      <FAQItem
        question="How do I view a course roster?"
        answer="Go to the View Students page and select Course. Select the desired course and press View Students. The resulting table will display the students registered for that course."
      />

      <FAQItem
        question="How do I view all student registrations for a semester?"
        answer="Go to the View Students page and select Semester. Select the desired semester and year and press View Students. The resulting table will display student information and the courses associated with their registrations."
      />

      <FAQItem
        question="Do I need to enter student information every time I register a student for a course?"
        answer="No. Once a student has been added to the database, the student's information is available through the student dropdowns. You only need to select the existing student record."
      />

      <FAQItem
        question="Do I need to add an instructor before creating a course?"
        answer="Yes. The course must be associated with an existing instructor. If the instructor cannot be found, add the instructor using the Add Instructor page before attempting to create the course."
      />

      <FAQItem
        question="How do I create multiple sections of the same course?"
        answer="Each section must be added separately through the Add Course page. Enter the appropriate course information and assign a different two-digit section number to each section."
      />

      <FAQItem
        question="How do I update the available student, instructor, or course selections?"
        answer="Use the refresh button provided on the relevant page. This retrieves the latest information stored in the database. You may need to select the student, instructor, or course again after refreshing."
      />

      <FAQItem
        question="Where is the information entered into the website stored?"
        answer="Successfully submitted student, instructor, course, and registration information is stored in the Course Registration System's database. The website retrieves this information when it is needed."
      />

    </>
  );
}

// ======================================================
// HOW TO GUIDES
// ======================================================

function DetailedHowTo() {
  return (
    <>
      <SectionHeading title="How To Guides" />

      <EnrollStudentGuide />
      <AddInstructorGuide />
      <AddCourseGuide />
      <RegisterCourseGuide />
      <DropCourseGuide />
      <ViewCoursesGuide />
      <ViewStudentsGuide />

    </>
  );
}

// ======================================================
// HOW TO ENROLL A STUDENT
// ======================================================

function EnrollStudentGuide() {
  return (
    <ManualAccordion title="How to Enroll a Student">

      <Typography variant="body2" sx={paragraphStyle}>
        The Enroll Student page allows a new student
        to be added to the Course Registration System.
        Once a student has been successfully added,
        their information becomes available for course
        registration and other student-related functions.
      </Typography>

      <SubHeading title="Form Input" />

      <Typography
        variant="body2"
        sx={secondaryParagraphStyle}
      >
        After going to the Enroll Student page, you
        will need to enter the following information:
      </Typography>

      <ManualList
        items={[
          [
            "Student First Name",
            "Required. Enter the student's first name in its entirety. For example, David or Fatima. Spaces, hyphens, and apostrophes are permitted."
          ],
          [
            "Student Last Name",
            "Required. Enter the student's last name in its entirety. For example, Williams, O'Connell, al-Sayid, or de las Casas. Spaces, hyphens, and apostrophes are permitted."
          ],
          [
            "Student Class Year",
            "Required. Select the student's current class year from the dropdown. Freshman represents fewer than 30 credit hours, Sophomore represents 30-59 credit hours, Junior represents 60-89 credit hours, and Senior represents 90 or more credit hours. Freshman is the default selection."
          ],
          [
            "Student Major",
            "Optional. Enter the student's major, such as Computer Science, Mathematics, or English. Write Undeclared if the student has not declared a major. Spaces, apostrophes, and hyphens are permitted."
          ],
          [
            "Student Email",
            "Required. Enter the student's Marietta College email address. The email must contain two or three letters followed by three numbers and @marietta.edu. Examples include ab123@marietta.edu and abc123@marietta.edu."
          ]
        ]}
      />

      <SubHeading title="Example Student Information" />

      <ManualList
        items={[
          ["Student First Name", "David"],
          ["Student Last Name", "Williams"],
          ["Student Class Year", "Junior"],
          ["Student Major", "Computer Science"],
          ["Student Email", "dw123@marietta.edu"]
        ]}
      />

      <SubmissionInstructions
        message="After the student has been successfully added to the database, a confirmation message will display the submitted student information. The form will reset so another student can be added. The newly added student should now be available on the Register Course, Drop Course, and View Courses pages."
      />

    </ManualAccordion>
  );
}

// ======================================================
// HOW TO ADD AN INSTRUCTOR
// ======================================================

function AddInstructorGuide() {
  return (
    <ManualAccordion title="How to Add an Instructor">

      <Typography variant="body2" sx={paragraphStyle}>
        The Add Instructor page allows an instructor
        to be added to the Course Registration System.
        Instructors must exist in the system before
        courses can be associated with them.
      </Typography>

      <SubHeading title="Form Input" />

      <Typography
        variant="body2"
        sx={secondaryParagraphStyle}
      >
        After going to the Add Instructor page, you
        will need to enter the following information:
      </Typography>

      <ManualList
        items={[
          [
            "Instructor First Name",
            "Required. Enter the instructor's first name in its entirety. Spaces, hyphens, and apostrophes are permitted."
          ],
          [
            "Instructor Last Name",
            "Required. Enter the instructor's last name in its entirety. Spaces, hyphens, and apostrophes are permitted."
          ],
          [
            "Instructor Department",
            "Optional. Enter the instructor's department. Examples include English or Mathematics and Computer Science. Spell out department names in their entirety."
          ],
          [
            "Instructor Rank",
            "Required. Select Instructor, Assistant Professor, Associate Professor, or Professor from the dropdown. Instructor is the default selection."
          ],
          [
            "Instructor Email",
            "Required. Enter the instructor's Marietta College email address. Accepted formats include ab123@marietta.edu and abc123@marietta.edu."
          ]
        ]}
      />

      <SubHeading title="Example Instructor Information" />

      <ManualList
        items={[
          ["Instructor First Name", "Jane"],
          ["Instructor Last Name", "Smith"],
          ["Instructor Department", "Computer Science"],
          ["Instructor Rank", "Professor"],
          ["Instructor Email", "js123@marietta.edu"]
        ]}
      />

      <SubmissionInstructions
        message="After the instructor has been successfully added to the database, a confirmation message will display the submitted instructor information. The form will reset so another instructor can be added. The instructor can then be associated with courses and selected on the View Courses page."
      />

    </ManualAccordion>
  );
}

// ======================================================
// HOW TO ADD A COURSE
// ======================================================

function AddCourseGuide() {
  return (
    <ManualAccordion title="How to Add a Course">

      <Typography variant="body2" sx={paragraphStyle}>
        This page is for adding courses to the
        Course Registration System, not for enrolling
        students into existing courses. If you are
        looking to enroll a student into a course,
        go to the Register Course page instead.
      </Typography>

      <SubHeading title="Before Adding a Course" />

      <Typography
        variant="body2"
        sx={secondaryParagraphStyle}
      >
        The instructor responsible for teaching the
        course must already exist in the system.
        If the instructor has not been added, complete
        the Add Instructor form before continuing.
      </Typography>

      <SubHeading title="Form Input" />

      <Typography
        variant="body2"
        sx={secondaryParagraphStyle}
      >
        After going to the Add Course page, you will
        need to enter the following information:
      </Typography>

      <ManualList
        items={[
          [
            "Semester",
            "Required. Select Spring, Summer, or Fall. Winter semester is not currently supported."
          ],
          [
            "Course Year",
            "Required. Select the year in which the course will be offered using the date picker. The year must be within the current year and six years into the future."
          ],
          [
            "Course Prefix",
            "Required. Enter the course prefix indicating the subject or department. It must contain three or four uppercase letters, such as ART, MATH, or CSCI."
          ],
          [
            "Course Number",
            "Required. Enter a three-digit course number between 100 and 499. Graduate-level courses numbered 500 or higher are not currently supported."
          ],
          [
            "Course Section",
            "Required. Enter a two-digit section number. Enter 00 if there is only one section, or use 01 through 99 to identify individual sections. Each course section must be added separately."
          ],
          [
            "Course Name",
            "Optional. Enter the name of the course, such as Web Design and Programming or Programming 1. Letters, numbers, spaces, apostrophes, and hyphens are permitted."
          ],
          [
            "Room",
            "Optional. Enter the building name followed by a two- or three-digit room number. An optional letter may follow the room number. Examples include THOM 203, BART 289, and THOM 203A."
          ],
          [
            "Days Offered",
            "Required. Select the days on which the course will be offered. Available selections include MWF, MW, TR, Monday, Tuesday, Wednesday, and Thursday."
          ],
          [
            "Class Time",
            "Required. Select the time at which the course will be offered. The available class times depend on the selected days offered."
          ],
          [
            "Credit Hours",
            "Required. Enter the number of credit hours associated with the course. The value must be between 0 and 4. Decimal values are permitted."
          ],
          [
            "Instructor First Name",
            "Required. Enter the first name of an instructor already stored in the Course Registration System."
          ],
          [
            "Instructor Last Name",
            "Required. Enter the last name of the existing instructor. The name must match the instructor's information stored in the system."
          ],
          [
            "Enrollment Cap",
            "Required. Enter the maximum number of students permitted to register for the course. Enter a two-digit value from 01 through 99."
          ]
        ]}
      />

      <SubHeading title="Selecting Days and Class Times" />

      <Typography
        variant="body2"
        sx={secondaryParagraphStyle}
      >
        The Class Time dropdown changes depending
        on the selected Days Offered. Select the days
        first and then select one of the available
        class times.
      </Typography>

      <ManualList
        items={[
          [
            "MWF",
            "The course is offered on Monday, Wednesday, and Friday."
          ],
          [
            "MW",
            "The course is offered on Monday and Wednesday."
          ],
          [
            "TR",
            "The course is offered on Tuesday and Thursday."
          ],
          [
            "Individual Days",
            "The course is offered on the selected individual weekday."
          ],
          [
            "Changing Days Offered",
            "If you change the selected days, review the Class Time dropdown and select an appropriate time."
          ]
        ]}
      />

      <SubHeading title="Example Course Information" />

      <ManualList
        items={[
          ["Semester", "Spring"],
          ["Course Year", "2027"],
          ["Course Prefix", "CSCI"],
          ["Course Number", "330"],
          ["Course Section", "01"],
          ["Course Name", "Web Design and Programming"],
          ["Room", "THOM 203"],
          ["Days Offered", "MWF"],
          ["Class Time", "10:00 AM - 10:50 AM"],
          ["Credit Hours", "3"],
          ["Instructor First Name", "Jane"],
          ["Instructor Last Name", "Smith"],
          ["Enrollment Cap", "25"]
        ]}
      />

      <Typography
        variant="body2"
        sx={secondaryParagraphStyle}
      >
        The example instructor must already exist
        in the system. Select a valid course year
        and one of the available class times when
        completing the actual form.
      </Typography>

      <SubmissionInstructions
        message="After the course has been successfully added to the database, a confirmation message will display the submitted course information. The course should then become available on the Register Course, View Courses, and View Students pages where applicable."
      />

    </ManualAccordion>
  );
}

// ======================================================
// HOW TO REGISTER FOR A COURSE
// ======================================================

function RegisterCourseGuide() {
  return (
    <ManualAccordion title="How to Register for a Course">

      <Typography variant="body2" sx={paragraphStyle}>
        This page allows an existing student to register
        for an existing course. If the student or course
        has not been added to the system, complete the
        Enroll Student or Add Course form first.
      </Typography>

      <SubHeading title="Form Input" />

      <Typography
        variant="body2"
        sx={secondaryParagraphStyle}
      >
        Unlike previous versions of the website, student
        and course information does not need to be
        manually entered. The available selections are
        retrieved directly from the database.
      </Typography>

      <ManualList
        items={[
          [
            "Select Student",
            "Required. Select the student who will be registered for the course. The dropdown displays existing students using their names and email addresses."
          ],
          [
            "Select Course",
            "Required. Select the course for which the student wishes to register. Review the course prefix, number, section, semester, and year to ensure the correct course is selected."
          ],
          [
            "Student Information",
            "Review the displayed information to confirm that the correct student has been selected."
          ],
          [
            "Course Information",
            "Review the course name, semester, year, room, days offered, class time, credit hours, and enrollment cap before submitting."
          ]
        ]}
      />

      <SubHeading title="Registration Procedure" />

      <ManualList
        items={[
          [
            "Step 1",
            "Navigate to the Register Course page using the navigation menu."
          ],
          [
            "Step 2",
            "Wait for the student and course dropdowns to finish loading."
          ],
          [
            "Step 3",
            "Select the appropriate student."
          ],
          [
            "Step 4",
            "Select the course for which the student wishes to register."
          ],
          [
            "Step 5",
            "Review the selected student and course information."
          ],
          [
            "Step 6",
            "Press the Submit button and wait for a confirmation message."
          ],
          [
            "Step 7",
            "If desired, navigate to the View Courses page and verify that the course appears under the student's registered courses."
          ]
        ]}
      />

      <SubHeading title="Registration Restrictions" />

      <ManualList
        items={[
          [
            "Existing Student",
            "The student must already exist in the Course Registration System."
          ],
          [
            "Existing Course",
            "The course must already exist in the Course Registration System."
          ],
          [
            "Duplicate Registration",
            "A student cannot register for the same course more than once."
          ],
          [
            "Enrollment Capacity",
            "A student cannot register for a course that has reached its enrollment cap."
          ],
          [
            "Previous Course Years",
            "Courses from previous years are excluded from the available registration selections."
          ]
        ]}
      />

      <SubHeading title="Refreshing Available Information" />

      <Typography
        variant="body2"
        sx={secondaryParagraphStyle}
      >
        If a student or course was recently added to
        the system but does not appear in the dropdown,
        press Refresh Students and Courses to retrieve
        the latest information.
      </Typography>

      <SubmissionInstructions
        message="After the registration is successfully completed, a confirmation message will display the selected student and course information. The registration will be stored in the database and should appear when viewing the student's registered courses or the course's student roster."
      />

    </ManualAccordion>
  );
}

// ======================================================
// HOW TO DROP A COURSE
// ======================================================

function DropCourseGuide() {
  return (
    <ManualAccordion title="How to Drop a Course">

      <Typography variant="body2" sx={paragraphStyle}>
        The Drop Course page allows a student to be
        removed from a course for which they are
        currently registered.
      </Typography>

      <Typography variant="body2" sx={paragraphStyle}>
        Dropping a course only removes the selected
        student's registration. It does not delete
        the student or the course from the system.
      </Typography>

      <SubHeading title="Form Input" />

      <ManualList
        items={[
          [
            "Select Student",
            "Required. Select the student who wishes to drop a course from the student dropdown."
          ],
          [
            "Select Course",
            "Required. After selecting a student, the application retrieves the courses for which that student is registered. Select the course that should be dropped."
          ],
          [
            "Student Information",
            "Review the displayed student information before continuing."
          ],
          [
            "Course Information",
            "Review the selected course information, including the course prefix, number, section, semester, and year."
          ]
        ]}
      />

      <SubHeading title="Course Drop Procedure" />

      <ManualList
        items={[
          [
            "Step 1",
            "Navigate to the Drop Course page using the navigation menu."
          ],
          [
            "Step 2",
            "Select the appropriate student from the student dropdown."
          ],
          [
            "Step 3",
            "Wait for the student's registered courses to finish loading."
          ],
          [
            "Step 4",
            "Select the course the student wishes to drop."
          ],
          [
            "Step 5",
            "Review the student and course information to ensure the correct registration has been selected."
          ],
          [
            "Step 6",
            "Press the Submit button and wait for a confirmation message."
          ],
          [
            "Step 7",
            "Review the updated course dropdown. The dropped course should no longer appear among the student's registered courses."
          ]
        ]}
      />

      <SubHeading title="Refreshing Registered Courses" />

      <ManualList
        items={[
          [
            "Refresh Registered Courses",
            "Retrieves the latest courses associated with the currently selected student."
          ],
          [
            "Refresh Students",
            "Retrieves the latest student records stored in the system."
          ],
          [
            "No Registered Courses",
            "If the selected student is not registered for any courses, the application will display an appropriate message."
          ]
        ]}
      />

      <SubmissionInstructions
        message="After the course is successfully dropped, a confirmation message will display the student and course information. The student's registered course list will refresh to reflect the removal. You can also verify the change using the View Courses or View Students page."
      />

    </ManualAccordion>
  );
}

// ======================================================
// HOW TO VIEW COURSES
// ======================================================

function ViewCoursesGuide() {
  return (
    <ManualAccordion title="How to View Courses">

      <Typography variant="body2" sx={paragraphStyle}>
        The View Courses page allows users to retrieve
        courses associated with a particular student
        or instructor. Course information is retrieved
        from the database and displayed in a table.
      </Typography>

      <SubHeading title="Viewing Courses by Student" />

      <ManualList
        items={[
          [
            "Step 1",
            "Navigate to the View Courses page using the navigation menu."
          ],
          [
            "Step 2",
            "Select Student from the View Courses By dropdown."
          ],
          [
            "Step 3",
            "Select the appropriate student from the student dropdown."
          ],
          [
            "Step 4",
            "Press the View Courses button."
          ],
          [
            "Step 5",
            "Review the table containing the courses for which the selected student is registered."
          ]
        ]}
      />

      <SubHeading title="Viewing Courses by Instructor" />

      <ManualList
        items={[
          [
            "Step 1",
            "Navigate to the View Courses page."
          ],
          [
            "Step 2",
            "Select Instructor from the View Courses By dropdown."
          ],
          [
            "Step 3",
            "Select the appropriate instructor from the instructor dropdown."
          ],
          [
            "Step 4",
            "Press the View Courses button."
          ],
          [
            "Step 5",
            "Review the table containing the courses associated with the selected instructor."
          ]
        ]}
      />

      <SubHeading title="Understanding the Course Table" />

      <ManualList
        items={[
          [
            "Course Prefix",
            "Displays the subject or department associated with the course, such as CSCI or MATH."
          ],
          [
            "Course Number",
            "Displays the three-digit course number."
          ],
          [
            "Course Section",
            "Displays the section number associated with the course."
          ],
          [
            "Course Name",
            "Displays the name of the course when one has been provided."
          ],
          [
            "Semester",
            "Displays whether the course is offered during Spring, Summer, or Fall."
          ],
          [
            "Year",
            "Displays the year in which the course is offered."
          ],
          [
            "Days Offered",
            "Displays the days on which the course meets."
          ],
          [
            "Class Time",
            "Displays the scheduled meeting time of the course."
          ],
          [
            "Room",
            "Displays the building and room associated with the course when provided."
          ],
          [
            "Credit Hours",
            "Displays the number of credit hours associated with the course."
          ],
          [
            "Instructor",
            "Displayed when viewing courses by student. Identifies the instructor responsible for teaching the course."
          ],
          [
            "Enrollment Cap",
            "Displays the maximum number of students permitted to register for the course."
          ]
        ]}
      />

      <SubHeading title="Refreshing Information" />

      <Typography
        variant="body2"
        sx={secondaryParagraphStyle}
      >
        Press Refresh Students and Instructors to
        retrieve the latest student and instructor
        information from the database.
      </Typography>

      <Typography
        variant="body2"
        sx={secondaryParagraphStyle}
      >
        After a course registration or drop has been
        completed, select the appropriate student and
        press View Courses again to retrieve the
        updated course information.
      </Typography>

      <SubHeading title="No Courses Found" />

      <Typography
        variant="body2"
        sx={secondaryParagraphStyle}
      >
        If the selected student is not registered for
        any courses, or the selected instructor has
        no assigned courses, the application will
        display an empty-results message instead
        of a populated course table.
      </Typography>

      <HelpReminder />

    </ManualAccordion>
  );
}

// ======================================================
// HOW TO VIEW STUDENTS
// ======================================================

function ViewStudentsGuide() {
  return (
    <ManualAccordion title="How to View Students">

      <Typography variant="body2" sx={paragraphStyle}>
        The View Students page allows users to retrieve
        students registered for a particular course
        or during a particular semester. Student
        information is retrieved from the database
        and displayed in a table.
      </Typography>

      <SubHeading title="Viewing Students by Course" />

      <ManualList
        items={[
          [
            "Step 1",
            "Navigate to the View Students page using the navigation menu."
          ],
          [
            "Step 2",
            "Select Course from the View Students By dropdown."
          ],
          [
            "Step 3",
            "Select the desired course from the course dropdown."
          ],
          [
            "Step 4",
            "Verify that the correct course prefix, number, section, semester, and year have been selected."
          ],
          [
            "Step 5",
            "Press the View Students button."
          ],
          [
            "Step 6",
            "Review the table containing the students registered for the selected course."
          ]
        ]}
      />

      <SubHeading title="Viewing Students by Semester" />

      <ManualList
        items={[
          [
            "Step 1",
            "Navigate to the View Students page."
          ],
          [
            "Step 2",
            "Select Semester from the View Students By dropdown."
          ],
          [
            "Step 3",
            "Select the desired semester and year from the available semester selections."
          ],
          [
            "Step 4",
            "Press the View Students button."
          ],
          [
            "Step 5",
            "Review the table containing students registered for courses associated with the selected semester and year."
          ]
        ]}
      />

      <SubHeading title="Understanding the Student Table" />

      <ManualList
        items={[
          [
            "Student First Name",
            "Displays the student's first name."
          ],
          [
            "Student Last Name",
            "Displays the student's last name."
          ],
          [
            "Class Year",
            "Displays the student's class year, such as Freshman, Sophomore, Junior, or Senior."
          ],
          [
            "Major",
            "Displays the student's major when one has been provided."
          ],
          [
            "Email",
            "Displays the student's Marietta College email address."
          ],
          [
            "Course Prefix",
            "Displayed when viewing students by semester. Identifies the subject or department associated with the student's registered course."
          ],
          [
            "Course Number",
            "Displayed when viewing students by semester. Identifies the course number associated with the registration."
          ],
          [
            "Course Section",
            "Displayed when viewing students by semester. Identifies the specific section associated with the registration."
          ]
        ]}
      />

      <SubHeading title="Student and Registration Counts" />

      <Typography
        variant="body2"
        sx={secondaryParagraphStyle}
      >
        When viewing students by course, the results
        represent students registered for the selected
        course.
      </Typography>

      <Typography
        variant="body2"
        sx={secondaryParagraphStyle}
      >
        When viewing students by semester, a student
        may appear multiple times if they are registered
        for multiple courses. The number of individual
        students may therefore differ from the total
        number of course registrations.
      </Typography>

      <SubHeading title="Refreshing Available Information" />

      <Typography
        variant="body2"
        sx={secondaryParagraphStyle}
      >
        Press Refresh Courses and Semesters to retrieve
        the latest course information and update the
        available semester selections.
      </Typography>

      <Typography
        variant="body2"
        sx={secondaryParagraphStyle}
      >
        Semester selections are generated from courses
        stored in the database. If no courses exist for
        a particular semester and year, that semester
        may not appear in the dropdown.
      </Typography>

      <SubHeading title="No Students Found" />

      <Typography
        variant="body2"
        sx={secondaryParagraphStyle}
      >
        If no students are registered for the selected
        course or semester, the application will display
        an empty-results message instead of a populated
        student table.
      </Typography>

      <HelpReminder />

    </ManualAccordion>
  );
}

// ======================================================
// PAGE SUMMARIES
// ======================================================

function PageSummary() {
  return (
    <>
      <SectionHeading title="Page Summaries" />

      <ManualAccordion title="Manual">

        <Typography variant="body1">
          You are here
        </Typography>

        <Typography variant="body2" sx={paragraphStyle}>
          On this page, users can access information
          about the website and how it functions.
          The User Manual provides frequently asked
          questions, detailed how-to guides, page
          summaries, and troubleshooting information.
        </Typography>

        <Typography variant="body2" sx={paragraphStyle}>
          Programmers working on the website can access
          the Programmer Manual using the appropriate
          button at the top of the Manual page.
        </Typography>

      </ManualAccordion>

      <ManualAccordion title="Home Page">

        <Typography variant="body2" sx={paragraphStyle}>
          This page introduces the Course Registration
          System and provides a summary of the available
          functionality. Users can navigate between
          pages using the navigation menu.
        </Typography>

        <Typography variant="body2" sx={paragraphStyle}>
          On smaller screens, the navigation options
          may be accessed through the expandable
          navigation menu.
        </Typography>

      </ManualAccordion>

      <ManualAccordion title="Enroll Student">

        <Typography variant="body2" sx={paragraphStyle}>
          This page allows new students to be added
          to the Course Registration System. Student
          information is validated and submitted to
          the database.
        </Typography>

        <Typography variant="body2" sx={paragraphStyle}>
          Successfully added students become available
          for course registration, course drops, and
          viewing registered courses.
        </Typography>

      </ManualAccordion>

      <ManualAccordion title="Add Instructor">

        <Typography variant="body2" sx={paragraphStyle}>
          This page allows new instructors to be added
          to the Course Registration System.
        </Typography>

        <Typography variant="body2" sx={paragraphStyle}>
          Instructor information is validated and
          stored in the database. Existing instructors
          can then be associated with newly created
          courses and selected on the View Courses page.
        </Typography>

      </ManualAccordion>

      <ManualAccordion title="Add Course">

        <Typography variant="body2" sx={paragraphStyle}>
          This page allows courses to be added to the
          Course Registration System so that students
          can register for them.
        </Typography>

        <Typography variant="body2" sx={paragraphStyle}>
          Each course includes scheduling information,
          credit hours, an associated instructor,
          and an enrollment capacity. Successfully
          added courses are stored in the database.
        </Typography>

      </ManualAccordion>

      <ManualAccordion title="Register Course">

        <Typography variant="body2" sx={paragraphStyle}>
          This page allows students, administrators,
          and advisors to register existing students
          for existing courses.
        </Typography>

        <Typography variant="body2" sx={paragraphStyle}>
          Students and courses are selected using
          dropdowns populated with information from
          the database. The registration operation
          checks for duplicate registrations and
          course enrollment capacity.
        </Typography>

      </ManualAccordion>

      <ManualAccordion title="Drop Course">

        <Typography variant="body2" sx={paragraphStyle}>
          This page allows students, administrators,
          and advisors to remove a student's existing
          course registration.
        </Typography>

        <Typography variant="body2" sx={paragraphStyle}>
          After a student is selected, the application
          retrieves the courses for which that student
          is registered. The selected registration
          can then be removed from the database.
        </Typography>

      </ManualAccordion>

      <ManualAccordion title="View Courses">

        <Typography variant="body2" sx={paragraphStyle}>
          This page allows users to view courses
          associated with a selected student or
          instructor.
        </Typography>

        <Typography variant="body2" sx={paragraphStyle}>
          When viewing courses by student, the table
          displays the student's registered courses.
          When viewing courses by instructor, the
          table displays courses associated with
          the selected instructor.
        </Typography>

        <Typography variant="body2" sx={paragraphStyle}>
          Course information includes scheduling,
          location, credit hours, and enrollment
          capacity.
        </Typography>

      </ManualAccordion>

      <ManualAccordion title="View Students">

        <Typography variant="body2" sx={paragraphStyle}>
          This page allows users to view students
          registered for a selected course or semester.
        </Typography>

        <Typography variant="body2" sx={paragraphStyle}>
          When viewing students by course, the table
          displays the roster for the selected course.
          When viewing students by semester, the table
          displays registrations associated with the
          selected semester and year.
        </Typography>

        <Typography variant="body2" sx={paragraphStyle}>
          Student information includes names, class
          years, majors, and email addresses.
          Semester results also include course
          identification information.
        </Typography>

      </ManualAccordion>

    </>
  );
}

// ======================================================
// TROUBLESHOOTING & COMMON ISSUES
// ======================================================

function Troubleshooting() {
  return (
    <>
      <SectionHeading title="Troubleshooting & Common Issues" />

      <FAQItem
        question="Why am I receiving a validation error?"
        answer="One or more required fields may be missing or contain invalid information. Review the error message near the top of the form and correct the identified fields. The '?' button beside the form title provides additional information about accepted inputs."
      />

      <FAQItem
        question="Why is the Submit button temporarily disabled?"
        answer="The application may be retrieving information from the database or processing a previous submission. Wait for the operation to finish before attempting to submit again."
      />

      <FAQItem
        question="Why are the dropdowns empty?"
        answer="The required information may not have been added to the database, or the application may have been unable to retrieve it. Verify that the appropriate student, instructor, or course has been added and use the available refresh button."
      />

      <FAQItem
        question="Why is the course dropdown disabled on the Drop Course page?"
        answer="A student must be selected before the application can retrieve that student's registered courses. If the student has no registered courses, there will be no courses available to drop."
      />

      <FAQItem
        question="Why am I unable to add a course?"
        answer="Review the course information for validation errors. Verify that the instructor associated with the course already exists in the system and that the instructor's name has been entered correctly."
      />

      <FAQItem
        question="Why am I unable to register for a course?"
        answer="Verify that a valid student and course have been selected. The student may already be registered for the course, the course may have reached its enrollment capacity, or the application may have encountered a database error."
      />

      <FAQItem
        question="Why am I unable to drop a course?"
        answer="Verify that the selected student is currently registered for the selected course. If the registration has already been removed, refresh the student's registered courses before attempting another operation."
      />

      <FAQItem
        question="Why is recently added information not appearing?"
        answer="The page may still be displaying information retrieved before the new record was added. Press the appropriate refresh button or reload the page to retrieve the latest database information."
      />

      <FAQItem
        question="Why is a table displaying no results?"
        answer="The selected student, instructor, course, or semester may not have any associated records. Verify that the correct information has been selected and that the relevant registrations or course assignments have been completed."
      />

      <FAQItem
        question="Why does a student appear multiple times in the View Students table?"
        answer="When viewing students by semester, each row represents a course registration. A student registered for multiple courses may appear in multiple rows. This does not necessarily indicate a duplicate registration."
      />

      <FAQItem
        question="Why is the course or student table wider than my screen?"
        answer="Some tables contain several columns. If the table extends beyond the available screen width, scroll horizontally within the table to view the remaining information."
      />

      <FAQItem
        question="What should I do if a database error appears?"
        answer="Review the displayed error message and verify that the submitted information is correct. Refresh the page and check whether the intended operation was completed before attempting it again. If the problem continues, contact the system administrator."
      />

      <FAQItem
        question="What should I do if the website cannot retrieve information?"
        answer="Verify that the website is available and reload the page. If the application continues to display an error when retrieving information, the database or server may be unavailable. Contact the system administrator for assistance."
      />

      <FAQItem
        question="Does closing the website delete my information?"
        answer="No. Information that has been successfully submitted is stored in the database. Closing or refreshing the website does not normally remove stored student, instructor, course, or registration information."
      />

      <FAQItem
        question="How do I know if information was successfully saved?"
        answer="Wait for a successful confirmation message after submitting a form. You can also use the appropriate viewing page or database-driven dropdown to verify that the information is available."
      />

      <FAQItem
        question="Where can I find additional help?"
        answer="Press the '?' button beside a form title for page-specific instructions. Press the Help button in the lower right-hand corner of the website to return to this manual. Technical information is available in the Programmer Manual."
      />

    </>
  );
}