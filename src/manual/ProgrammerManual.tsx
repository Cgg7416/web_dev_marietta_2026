import "../index.css";

import {
  IconButton,
  List,
  ListItem,
  ListItemText,
  Typography,
  Accordion,
  Divider,
  AccordionSummary,
  AccordionDetails,
  Card,
  Tooltip,
  CardContent,
  Box
} from "@mui/material";

import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import LinkIcon from "@mui/icons-material/Link";

import type { ReactNode } from "react";

// Shared formatting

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

type DocumentationItem = [string, string];

// Main Programmer Manual

export default function ProgrammerManual() {
  return (
    <>
      <Dependencies />
      <Architecture />
      <Forms />
      <OtherFunctions />
      <Development />
    </>
  );
}

// Reusable documentation link

function DocumentationButton(
  documentation_link: string,
  tooltip: string
) {
  return (
    <Tooltip title={tooltip}>
      <IconButton
        edge="end"
        aria-label={tooltip}
        href={documentation_link}
        target="_blank"
        rel="noopener noreferrer"
      >
        <LinkIcon />
      </IconButton>
    </Tooltip>
  );
}

// Reusable section heading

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

// Reusable documentation list

function DocumentationList({
  items
}: {
  items: DocumentationItem[];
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

// Reusable expandable documentation section

function DocumentationAccordion({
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

// Reusable API documentation card

function APICard({
  name,
  description,
  inputs,
  routes,
  output
}: {
  name: string;
  description: string;
  inputs: DocumentationItem[];
  routes: DocumentationItem[];
  output?: string;
}) {
  return (
    <>
      <Card id={name}>
        <CardContent>

          <Typography variant="h5" sx={headingStyle}>
            {name}
          </Typography>

          <Typography variant="body1" sx={paragraphStyle}>
            {description}
          </Typography>

          <Typography variant="h6" sx={headingStyle}>
            Inputs
          </Typography>

          <DocumentationList items={inputs} />

          <Typography variant="h6" sx={headingStyle}>
            Routes Used
          </Typography>

          <DocumentationList items={routes} />

          {output && (
            <>
              <Typography variant="h6" sx={headingStyle}>
                Output
              </Typography>

              <Typography
                variant="body2"
                sx={paragraphStyle}
              >
                {output}
              </Typography>
            </>
          )}

        </CardContent>
      </Card>

      <Divider sx={{ mt: "5vh" }} />
    </>
  );
}

// ======================================================
// MAJOR DEPENDENCIES
// ======================================================

function Dependencies() {

  const dependencies = [
    {
      name: "React",
      description:
        "React is a JavaScript library used to build user interfaces out of individual reusable pieces called components. React is used to create all pages, forms, tables, navigation elements, and help dialogs.",
      url: "https://react.dev/"
    },
    {
      name: "Vite",
      description:
        "Vite provides the development environment and production build tools for the React application. It supports native ESM, development middleware, and hot module replacement.",
      url: "https://vite.dev/"
    },
    {
      name: "React Router",
      description:
        "React Router provides client-side navigation between pages without requiring the entire website to reload. Routes are established within main.tsx.",
      url: "https://reactrouter.com/"
    },
    {
      name: "MUI Material",
      description:
        "Material UI provides reusable React components including TextFields, Buttons, Accordions, Cards, Tables, Dialogs, Alerts, and navigation components. It is also used to implement the application's dark-mode appearance.",
      url: "https://mui.com/"
    },
    {
      name: "Material UI Icons",
      description:
        "Provides icons used throughout the website, including the navigation menu, help buttons, documentation links, and expandable accordion indicators.",
      url: "https://mui.com/material-ui/material-icons/"
    },
    {
      name: "MUI X Date Pickers",
      description:
        "Provides the DatePicker component used on the Add Course page to select the year in which a course will be offered.",
      url: "https://mui.com/x/react-date-pickers/"
    },
    {
      name: "Base UI",
      description:
        "Base UI provides accessible React components and serves as the foundation for certain custom Material UI components, including the NumberField implementation.",
      url: "https://base-ui.com/"
    },
    {
      name: "DayJS",
      description:
        "DayJS is a lightweight JavaScript library for handling dates. It is used with Material UI's DatePicker and AdapterDayjs to manage course years.",
      url: "https://day.js.org/"
    },
    {
      name: "TypeScript",
      description:
        "TypeScript provides static typing for JavaScript. It is used throughout the frontend, validation functions, API functions, and backend to establish expected data structures and parameter types.",
      url: "https://www.typescriptlang.org/"
    },
    {
      name: "Node.js",
      description:
        "Node.js provides the JavaScript runtime used to execute the Express backend, initialize the database, and run the development server.",
      url: "https://nodejs.org/"
    },
    {
      name: "ExpressJS",
      description:
        "ExpressJS provides communication between the frontend and backend. It receives HTTP requests, executes database operations, and returns responses to the frontend.",
      url: "https://expressjs.com/"
    },
    {
      name: "ExpressJS Types",
      description:
        "Provides TypeScript definitions for ExpressJS, allowing request and response objects to be used with TypeScript.",
      url: "https://www.npmjs.com/package/@types/express"
    },
    {
      name: "SQLite 3",
      description:
        "SQLite provides persistent database storage for students, instructors, courses, and enrollment records. The database is accessed through the Express backend rather than directly through React.",
      url: "https://sqlite.org/"
    },
    {
      name: "SQLite3 Node.js Package",
      description:
        "Provides the connection between the Node.js backend and the SQLite database, allowing the backend to execute SQL statements and retrieve records.",
      url: "https://www.npmjs.com/package/sqlite3"
    },
    {
      name: "Fetch API",
      description:
        "The Fetch API is a built-in browser interface used to send HTTP requests to the Express backend. It is used to retrieve database records and submit changes. It does not require a separate npm installation.",
      url: "https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API"
    },
    {
      name: "JSON",
      description:
        "JavaScript Object Notation is the data format used to transfer student, instructor, course, and enrollment information between the frontend and backend.",
      url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON"
    }
  ];

  return (
    <>
      <Typography variant="h3" sx={headingStyle}>
        Major Dependencies
      </Typography>

      <List>
        {dependencies.map((dependency) => (
          <ListItem
            key={dependency.name}
            secondaryAction={DocumentationButton(
              dependency.url,
              `View ${dependency.name} Documentation`
            )}
          >
            <ListItemText
              sx={{ textAlign: "left" }}
              primary={dependency.name}
              secondary={dependency.description}
            />
          </ListItem>
        ))}
      </List>
    </>
  );
}

// ======================================================
// FILE SYSTEM STRUCTURE
// ======================================================

function Architecture() {
  return (
    <>
      <SectionHeading title="File System Structure" />

      <DocumentationAccordion title="dist">
        <Typography variant="body2" sx={paragraphStyle}>
          This folder is generated by Vite when a production
          build is created. It contains the compiled
          application and associated assets. It is not
          typically modified during development.
        </Typography>
      </DocumentationAccordion>

      <DocumentationAccordion title="node_modules">
        <Typography variant="body2" sx={paragraphStyle}>
          This folder contains the installed modules and
          dependencies required by the application. Running
          npm install from the main project directory
          installs the dependencies listed in package.json.
          This folder should not be manually modified.
        </Typography>
      </DocumentationAccordion>

      <DocumentationAccordion title="public">
        <Typography variant="body2" sx={paragraphStyle}>
          This folder contains static assets that can be
          accessed by the browser, including the website
          icon and any additional public resources.
        </Typography>
      </DocumentationAccordion>

      <DocumentationAccordion title="src">

        <Typography variant="body2" sx={paragraphStyle}>
          This folder contains the primary frontend code
          used to create the Course Registration System.
          All pages are implemented as React components
          using TypeScript and Material UI.
        </Typography>

        <Typography variant="body2" sx={paragraphStyle}>
          The default App.tsx file from the Vite
          configuration is preserved for reference.
          The application's primary layout, navigation,
          routing, and theme are established in main.tsx.
        </Typography>

        <Typography variant="body2" sx={paragraphStyle}>
          The application operates as a single-page
          website. React Router changes the displayed
          component based on the current route without
          requiring a complete page reload.
        </Typography>

        <DocumentationAccordion title="Routes">

          <Typography variant="body2" sx={paragraphStyle}>
            All primary routes are established within
            main.tsx. Navigation buttons allow the user
            to move between the available pages.
            On smaller screens, navigation is displayed
            using an expandable hamburger menu.
          </Typography>

          <DocumentationList
            items={[
              [
                "Home — /",
                "The root page which initially loads when the user accesses the website."
              ],
              [
                "Enroll Student — /enroll_student",
                "Allows the user to add a new student to the SQLite database."
              ],
              [
                "Add Instructor — /add_instructor",
                "Allows the user to add a new instructor to the SQLite database."
              ],
              [
                "Add Course — /add_course",
                "Allows the user to create a course and associate it with an existing instructor."
              ],
              [
                "Register Course — /register_course",
                "Allows an existing student to register for an available course."
              ],
              [
                "Drop Course — /drop_course",
                "Allows an existing student to drop a course for which they are registered."
              ],
              [
                "View Courses — /view_courses",
                "Displays courses associated with a selected student or instructor."
              ],
              [
                "View Students — /view_students",
                "Displays students registered for a selected course or semester."
              ],
              [
                "Manual — /manual",
                "Provides access to the User Manual and Programmer Manual."
              ]
            ]}
          />

          <Typography variant="body2" sx={paragraphStyle}>
            The previous management routes may also be
            retained for compatibility with existing
            management pages.
          </Typography>

          <DocumentationList
            items={[
              [
                "/student_management",
                "Existing student management page."
              ],
              [
                "/instructor_management",
                "Existing instructor management page."
              ],
              [
                "/course_management",
                "Existing course management page."
              ]
            ]}
          />

        </DocumentationAccordion>

        <Typography variant="body1" sx={headingStyle}>
          Files in Main Directory
        </Typography>

        <Divider />

        <DocumentationList
          items={[
            [
              "App.css",
              "Default styling associated with the original Vite React application."
            ],
            [
              "App.tsx",
              "Default example application provided by Vite. Preserved for reference."
            ],
            [
              "ColorThemes.tsx",
              "Contains previously established color theme definitions. The active dark-mode theme is established in main.tsx."
            ],
            [
              "Home.tsx",
              "Contains the main homepage and summaries of the application's available functionality."
            ],
            [
              "index.css",
              "Contains global CSS styling applied throughout the application."
            ],
            [
              "main.tsx",
              "Contains the application layout, React Router routes, navigation menu, dark-mode theme, header, footer, and Help button."
            ],
            [
              "api.ts",
              "Contains reusable functions used by the frontend to communicate with the Express backend. Handles HTTP requests, database insertions, record retrieval, enrollment checks, and database responses."
            ],
            [
              "types.ts",
              "Contains TypeScript data structures and helper functions representing students, instructors, and courses. Includes object creation functions such as makeStudent, makeInstructor, and makeCourse."
            ]
          ]}
        />

        <Typography variant="body1" sx={headingStyle}>
          Sub-Directories
        </Typography>

        <Divider sx={{ mb: "1vh" }} />

        <Typography variant="body2" sx={paragraphStyle}>
          Additional pages and supporting functions are
          organized into the following directories.
          Further information about validation and API
          communication can be found in the Forms &
          Related Functions and Other Functionalities
          sections of this manual.
        </Typography>

        <DocumentationAccordion title="course_management">

          <DocumentationList
            items={[
              [
                "AddCourse.tsx",
                "Allows users to create courses in the SQLite database. Uses a DatePicker for the course year, controlled dropdowns for semester and class times, instructor lookup, validation, and database confirmation messages."
              ],
              [
                "AddCourseValidation.ts",
                "Contains the validation rules for the Add Course form. Also provides getClassTimes(), which determines the available class times based on the selected days."
              ],
              [
                "RegisterCourse.tsx",
                "Retrieves existing students and courses from the database. Displays database-driven dropdowns and information about the selected student and course. Calls enrollStudent() to register the student."
              ],
              [
                "RegisterCourseValidation.ts",
                "Validates that a student and course have been selected and that their database IDs are valid positive integers."
              ],
              [
                "DropCourse.tsx",
                "Retrieves existing students and dynamically retrieves the courses associated with the selected student. Calls dropCourse() to remove the selected enrollment and refreshes the registered course list."
              ],
              [
                "DropCourseValidation.ts",
                "Validates the selected studentID and courseID before an enrollment is removed."
              ],
              [
                "ViewCourses.tsx",
                "Provides student and instructor viewing modes. Retrieves the courses associated with the selected individual and displays the results in a Material UI table."
              ],
              [
                "Manage.tsx",
                "Legacy course management form from an earlier stage of development. Superseded by the dedicated course management pages."
              ]
            ]}
          />

        </DocumentationAccordion>

        <DocumentationAccordion title="user_management">

          <DocumentationList
            items={[
              [
                "Students.tsx",
                "Allows users to add new students to the SQLite database. Uses form validation, React state, the addStudent() API function, and database confirmation messages."
              ],
              [
                "StudentsValidation.ts",
                "Contains validation rules for student names, class year, major, and email address. Returns validation errors or validated student information."
              ],
              [
                "Instructors.tsx",
                "Allows users to add new instructors to the SQLite database. Uses form validation, instructor rank selection, and the addInstructor() API function."
              ],
              [
                "InstructorsValidation.ts",
                "Contains validation rules for instructor names, department, rank, and email address."
              ],
              [
                "ViewStudents.tsx",
                "Provides course and semester viewing modes. Retrieves student enrollment information from the database and displays the results in a Material UI table."
              ]
            ]}
          />

        </DocumentationAccordion>

        <DocumentationAccordion title="main_pages">

          <DocumentationList
            items={[
              [
                "ManageCourses.tsx",
                "Existing course management navigation page."
              ],
              [
                "ViewStudents.tsx",
                "Existing student management navigation component. This is separate from the database-driven ViewStudents.tsx located in user_management."
              ],
              [
                "ViewInstructors.tsx",
                "Existing instructor management navigation component."
              ]
            ]}
          />

        </DocumentationAccordion>

        <DocumentationAccordion title="manual">

          <DocumentationList
            items={[
              [
                "Manual.tsx",
                "Contains the main Manual component and allows the user to switch between the User Manual and Programmer Manual."
              ],
              [
                "ProgrammerManual.tsx",
                "Contains technical documentation covering dependencies, file system structure, validation rules, frontend functionality, API functions, backend routes, and development instructions."
              ],
              [
                "UserManual.tsx",
                "Contains documentation intended for users of the application, including frequently asked questions, how-to guides, and page summaries."
              ]
            ]}
          />

        </DocumentationAccordion>

        <DocumentationAccordion title="mui_material_components">

          <DocumentationList
            items={[
              [
                "NumberField.tsx",
                "Contains the custom Material UI NumberField component based on Base UI functionality."
              ]
            ]}
          />

        </DocumentationAccordion>

      </DocumentationAccordion>

      <DocumentationAccordion title="backend">

        <Typography variant="body2" sx={paragraphStyle}>
          This directory contains the backend implementation
          responsible for receiving HTTP requests and
          communicating with the SQLite database.
          The frontend does not directly execute SQL.
        </Typography>

        <DocumentationList
          items={[
            [
              "serverDev.ts",
              "Creates the Express development server, initializes the database, establishes API endpoints, processes HTTP requests, and serves the React application through Vite middleware."
            ],
            [
              "databaseInitialization.ts",
              "Establishes the SQLite database connection and initializes the database structure required by the application."
            ],
            [
              "SQLite Database",
              "Provides persistent storage for student, instructor, course, and enrollment information."
            ]
          ]}
        />

        <DocumentationAccordion title="Database Tables">

          <DocumentationList
            items={[
              [
                "Student",
                "Stores StudentID, StudentFirstName, StudentLastName, ClassYear, StudentEmail, and StudentMajor."
              ],
              [
                "Instructor",
                "Stores InstructorID, InstructorFirstName, InstructorLastName, InstructorRank, InstructorEmail, and InstructorDepartment."
              ],
              [
                "Course",
                "Stores CourseID, Semester, Year, CoursePrefix, CourseNumber, CourseSection, CourseName, Room, DaysOffered, TimeOffered, CreditHours, InstructorID, and EnrollmentCap."
              ],
              [
                "Enrollment",
                "Associates StudentID with CourseID to represent a student's registration in a course."
              ]
            ]}
          />

        </DocumentationAccordion>

      </DocumentationAccordion>

      <DocumentationAccordion title="Other">

        <Typography variant="body2" sx={paragraphStyle}>
          The remaining files in the main project directory
          are primarily used for application configuration,
          dependency management, development, and
          documentation.
        </Typography>

        <DocumentationList
          items={[
            [
              "index.html",
              "Provides the HTML entry point used to display the React application."
            ],
            [
              "README.md",
              "Contains project information and development instructions."
            ],
            [
              "eslint.config.js",
              "Configures ESLint rules used to identify potential code problems."
            ],
            [
              "vite.config.ts",
              "Configures Vite and the React development environment."
            ]
          ]}
        />

        <DocumentationAccordion title="JSON Files">

          <DocumentationList
            items={[
              [
                "package.json",
                "Contains project information, npm scripts, dependencies, and development dependencies."
              ],
              [
                "package-lock.json",
                "Records the specific versions of installed packages and their dependencies."
              ],
              [
                "tsconfig.app.json",
                "Configures TypeScript for the frontend application."
              ],
              [
                "tsconfig.json",
                "Provides the main TypeScript configuration and references associated configuration files."
              ],
              [
                "tsconfig.node.json",
                "Configures TypeScript for Node.js-related project files."
              ]
            ]}
          />

        </DocumentationAccordion>

      </DocumentationAccordion>

    </>
  );
}

// ======================================================
// FORMS & RELATED FUNCTIONS
// ======================================================

function Forms() {

  const nameRegex = "/^[A-Za-z '-]+$/";

  const emailRegex =
    "/^[A-Za-z]{2,3}[0-9]{3}@marietta\\.edu$/";

  return (
    <>
      <SectionHeading title="Forms & Related Functions" />

      <DocumentationAccordion title="General Form Implementation">

        <Typography variant="body2" sx={paragraphStyle}>
          Forms are implemented using React and Material UI.
          Validation functions are stored in separate
          TypeScript files to separate validation logic
          from the user interface.
        </Typography>

        <DocumentationList
          items={[
            [
              "React.useState()",
              "Stores selected values, database records, loading indicators, submission status, and confirmation messages."
            ],
            [
              "React.useEffect()",
              "Retrieves database records when pages requiring database-driven dropdowns initially load."
            ],
            [
              "FormData",
              "Retrieves submitted values using the name attributes associated with form fields."
            ],
            [
              "handleSubmit()",
              "Prevents the default browser form submission, validates the submitted information, and initiates the appropriate API operation."
            ],
            [
              "Validation Functions",
              "Return an object indicating whether validation was successful. Invalid submissions contain an array of error messages."
            ],
            [
              "Alert",
              "Displays validation errors, database errors, warnings, and successful confirmation messages within the page."
            ],
            [
              "CircularProgress",
              "Displays a loading indicator while database information is being retrieved."
            ],
            [
              "Disabled Controls",
              "Prevent additional submissions or changes to selected records while a database operation is being performed."
            ],
            [
              "Help Dialog",
              "Provides field-specific instructions and explanations of each page's functionality."
            ]
          ]}
        />

      </DocumentationAccordion>

      <DocumentationAccordion title="Enroll Student Form">

        <Typography variant="body1" sx={paragraphStyle}>
          This form is located in Students.tsx and uses
          StudentsValidation.ts to validate the submitted
          information before inserting a new student
          into the database.
        </Typography>

        <DocumentationList
          items={[
            [
              "Student First Name",
              `Required. String, limited characters. RegEx: ${nameRegex}`
            ],
            [
              "Student Last Name",
              `Required. String, limited characters. RegEx: ${nameRegex}`
            ],
            [
              "Class Year",
              "Required. Dropdown selection containing Freshman, Sophomore, Junior, and Senior. Defaults to Freshman."
            ],
            [
              "Student Major",
              `Optional. When provided, must contain valid alphabetic characters, spaces, apostrophes, or hyphens. RegEx: ${nameRegex}`
            ],
            [
              "Student Email Address",
              `Required. Must contain two or three letters followed by three digits and @marietta.edu. RegEx: ${emailRegex}`
            ]
          ]}
        />

        <Typography variant="h6" sx={headingStyle}>
          Database Implementation
        </Typography>

        <DocumentationList
          items={[
            [
              "validateStudentForm()",
              "Validates the submitted student information before a database request is made."
            ],
            [
              "addStudent()",
              "Sends validated student information to the backend through api.ts."
            ],
            [
              "Database Insertion",
              "Uses insertStudentwMajor or insertStudentwoMajor depending on whether a major was provided."
            ],
            [
              "Confirmation",
              "Displays the student's submitted information after the backend reports a successful insertion."
            ],
            [
              "Form Reset",
              "Clears the form and restores the default class year after a successful submission."
            ]
          ]}
        />

      </DocumentationAccordion>

      <DocumentationAccordion title="Add Instructor Form">

        <Typography variant="body1" sx={paragraphStyle}>
          This form is located in Instructors.tsx and uses
          InstructorsValidation.ts to validate instructor
          information before submitting it to the database.
        </Typography>

        <DocumentationList
          items={[
            [
              "Instructor First Name",
              `Required. String, limited characters. RegEx: ${nameRegex}`
            ],
            [
              "Instructor Last Name",
              `Required. String, limited characters. RegEx: ${nameRegex}`
            ],
            [
              "Instructor Department",
              `Optional. When provided, must contain valid alphabetic characters, spaces, apostrophes, or hyphens. RegEx: ${nameRegex}`
            ],
            [
              "Instructor Rank",
              "Required. Dropdown containing Instructor, Assistant Professor, Associate Professor, and Professor."
            ],
            [
              "Instructor Email",
              `Required. Must follow the Marietta College email format. RegEx: ${emailRegex}`
            ]
          ]}
        />

        <Typography variant="h6" sx={headingStyle}>
          Database Implementation
        </Typography>

        <DocumentationList
          items={[
            [
              "Instructor Validation",
              "Validates all required fields and optional department information."
            ],
            [
              "addInstructor()",
              "Submits validated instructor information using the shared API functions."
            ],
            [
              "Database Insertion",
              "Uses insertIntoInstructorwDepartment or insertIntoInstructorwoDepartment depending on whether a department was provided."
            ],
            [
              "Confirmation",
              "Displays instructor information after the backend reports a successful insertion."
            ],
            [
              "Form Reset",
              "Clears the form and restores the default instructor rank."
            ]
          ]}
        />

      </DocumentationAccordion>

      <DocumentationAccordion title="Add Course Form">

        <Typography variant="body1" sx={paragraphStyle}>
          This form is located in AddCourse.tsx and uses
          AddCourseValidation.ts to validate course
          information. Courses are associated with an
          instructor already stored in the database.
        </Typography>

        <DocumentationList
          items={[
            [
              "Semester",
              "Required. Dropdown containing Spring, Summer, and Fall."
            ],
            [
              "Course Year",
              "Required. Uses a Material UI DatePicker. The year must be within the current year and six years into the future."
            ],
            [
              "Course Prefix",
              "Required. Three or four uppercase letters. RegEx: /^[A-Z]{3,4}$/"
            ],
            [
              "Course Number",
              "Required. Three-digit number between 100 and 499. RegEx: /^\\d{3}$/"
            ],
            [
              "Course Section",
              "Required. Exactly two numeric digits. RegEx: /^\\d{2}$/"
            ],
            [
              "Course Name",
              "Optional. Allows letters, numbers, spaces, apostrophes, and hyphens."
            ],
            [
              "Room",
              "Optional. Building name followed by a two- or three-digit room number and an optional letter. RegEx: /^[A-Za-z' ]+\\s+\\d{2,3}[A-Za-z]?$/"
            ],
            [
              "Days Offered",
              "Required. Available selections include MWF, MW, TR, Monday, Tuesday, Wednesday, and Thursday."
            ],
            [
              "Class Time",
              "Required. Available class times are determined by the selected days offered."
            ],
            [
              "Credit Hours",
              "Required. Numeric value between 0 and 4, including decimal values. RegEx: /^\\d+(\\.\\d+)?$/"
            ],
            [
              "Instructor First Name",
              `Required. String, limited characters. RegEx: ${nameRegex}`
            ],
            [
              "Instructor Last Name",
              `Required. String, limited characters. RegEx: ${nameRegex}`
            ],
            [
              "Enrollment Cap",
              "Required. Two-digit numeric value between 01 and 99. RegEx: /^\\d{2}$/"
            ]
          ]}
        />

        <Typography variant="h6" sx={headingStyle}>
          Dynamic Class Times
        </Typography>

        <Typography variant="body2" sx={paragraphStyle}>
          The getClassTimes() function returns available
          class times based on the selected days offered.
          When the days offered selection changes, the
          class time dropdown is updated to prevent
          invalid scheduling combinations.
        </Typography>

        <Typography variant="h6" sx={headingStyle}>
          Database Implementation
        </Typography>

        <DocumentationList
          items={[
            [
              "validateCourseForm()",
              "Validates all course information, including numeric ranges and valid scheduling combinations."
            ],
            [
              "selectInstructor()",
              "Searches the database for the instructor associated with the course."
            ],
            [
              "makeInstructor()",
              "Creates an instructor object from the retrieved instructor information when required by the API."
            ],
            [
              "selectInstructorID()",
              "Retrieves the database ID associated with the instructor."
            ],
            [
              "addCourse()",
              "Submits the validated course information to the backend."
            ],
            [
              "Database Insertion",
              "Selects the appropriate course insertion endpoint depending on whether the course name and room were provided."
            ],
            [
              "Confirmation",
              "Displays the submitted course information after the backend reports a successful insertion."
            ]
          ]}
        />

      </DocumentationAccordion>

      <DocumentationAccordion title="Register Course Form">

        <Typography variant="body1" sx={paragraphStyle}>
          This form is located in RegisterCourse.tsx.
          Unlike the previous implementation, the user
          selects existing students and courses from
          database-driven dropdowns instead of manually
          entering student and course information.
        </Typography>

        <DocumentationList
          items={[
            [
              "Select Student",
              "Required. Dropdown populated with students retrieved from the database. Displays each student's name and email address."
            ],
            [
              "Select Course",
              "Required. Dropdown populated with available courses retrieved from the database. Displays the prefix, course number, section, name, semester, and year."
            ],
            [
              "studentID",
              "Required. Positive integer identifying the selected student."
            ],
            [
              "courseID",
              "Required. Positive integer identifying the selected course."
            ],
            [
              "Student Information",
              "Displays the selected student's name and email address."
            ],
            [
              "Course Information",
              "Displays course identification, course name, semester, year, room, days offered, class time, credit hours, and enrollment cap."
            ]
          ]}
        />

        <Typography variant="h6" sx={headingStyle}>
          Database Implementation
        </Typography>

        <DocumentationList
          items={[
            [
              "loadDatabaseRecords()",
              "Retrieves student and course records when the page loads or when the user refreshes the database records."
            ],
            [
              "getAllStudents",
              "Retrieves all existing students from the database."
            ],
            [
              "getAllCourses",
              "Retrieves existing courses from the database. The frontend filters out courses from previous years."
            ],
            [
              "validateRegisterCourseForm()",
              "Validates that both selected database IDs are present and valid."
            ],
            [
              "enrollStudent()",
              "Handles the registration operation, including duplicate enrollment and course capacity checks."
            ],
            [
              "selectEnrollment()",
              "Used by the API to check whether the student is already registered for the selected course."
            ],
            [
              "checkEnrollment",
              "The backend endpoint used by selectEnrollment(). The endpoint is not named selectEnrollment."
            ],
            [
              "getEnrollments",
              "Retrieves the current number of students registered for the selected course."
            ],
            [
              "getCourseEnrollmentCap",
              "Retrieves the maximum enrollment capacity for the selected course."
            ],
            [
              "Enrollment Insertion",
              "Creates an Enrollment record associating studentID and courseID when registration is permitted."
            ],
            [
              "Confirmation",
              "Displays the student and course information after the registration operation reports success."
            ],
            [
              "Refresh Students and Courses",
              "Retrieves the latest database records and resets the selected values."
            ]
          ]}
        />

      </DocumentationAccordion>

      <DocumentationAccordion title="Drop Course Form">

        <Typography variant="body1" sx={paragraphStyle}>
          This form is located in DropCourse.tsx.
          The user selects an existing student, after
          which the application retrieves only the courses
          for which that student is registered.
        </Typography>

        <DocumentationList
          items={[
            [
              "Select Student",
              "Required. Dropdown containing existing students retrieved from the database."
            ],
            [
              "Select Course",
              "Required. Dropdown containing courses associated with the selected student's enrollment records."
            ],
            [
              "studentID",
              "Required. Positive integer identifying the selected student."
            ],
            [
              "courseID",
              "Required. Positive integer identifying the selected course."
            ],
            [
              "Student Information",
              "Displays information about the selected student."
            ],
            [
              "Course Information",
              "Displays information about the selected registered course."
            ]
          ]}
        />

        <Typography variant="h6" sx={headingStyle}>
          Database Implementation
        </Typography>

        <DocumentationList
          items={[
            [
              "getAllStudents",
              "Retrieves existing student records."
            ],
            [
              "getStudentCourses",
              "Retrieves courses associated with the selected studentID."
            ],
            [
              "validateDropForm()",
              "Validates that a student and registered course have been selected using valid database IDs."
            ],
            [
              "selectEnrollment()",
              "Used by the API to verify that the enrollment exists before attempting to remove it."
            ],
            [
              "dropCourse()",
              "Submits the studentID and courseID to the backend to remove the corresponding enrollment."
            ],
            [
              "Enrollment Deletion",
              "Removes the relationship between the student and course without deleting either the student or course record."
            ],
            [
              "Confirmation",
              "Displays the student and course information after the enrollment removal reports success."
            ],
            [
              "Refresh Registered Courses",
              "Retrieves the student's remaining registered courses after a successful drop."
            ],
            [
              "Empty Course List",
              "Displays a warning if the selected student is not registered for any courses."
            ]
          ]}
        />

      </DocumentationAccordion>

      <DocumentationAccordion title="View Courses">

        <Typography variant="body1" sx={paragraphStyle}>
          This page is located in ViewCourses.tsx within
          the course_management directory. It allows
          users to view courses associated with a selected
          student or instructor.
        </Typography>

        <DocumentationList
          items={[
            [
              "View Courses By",
              "Dropdown containing Student and Instructor viewing modes."
            ],
            [
              "Select Student",
              "Displayed when Student mode is selected. Populated using student records retrieved from the database."
            ],
            [
              "Select Instructor",
              "Displayed when Instructor mode is selected. Populated using instructor records retrieved from the database."
            ],
            [
              "View Courses Button",
              "Retrieves courses associated with the selected individual."
            ],
            [
              "Refresh Students and Instructors",
              "Retrieves the latest student and instructor records from the database."
            ]
          ]}
        />

        <Typography variant="h6" sx={headingStyle}>
          Database Implementation
        </Typography>

        <DocumentationList
          items={[
            [
              "getAllStudents",
              "Retrieves the students available for selection."
            ],
            [
              "getAllInstructors",
              "Retrieves the instructors available for selection."
            ],
            [
              "getStudentCourses",
              "Retrieves courses associated with the selected student's enrollment records."
            ],
            [
              "getInstructorCourses",
              "Retrieves courses associated with the selected instructorID."
            ],
            [
              "Selection Validation",
              "Checks that a valid database ID has been selected and corresponds to an available student or instructor."
            ],
            [
              "Empty Results",
              "Displays a message when no courses are associated with the selected individual."
            ]
          ]}
        />

        <Typography variant="h6" sx={headingStyle}>
          Course Table
        </Typography>

        <DocumentationList
          items={[
            ["Course Prefix", "Displays the course prefix."],
            ["Course Number", "Displays the course number."],
            ["Course Section", "Displays the two-digit section."],
            ["Course Name", "Displays the course name."],
            ["Semester", "Displays the semester offered."],
            ["Year", "Displays the year offered."],
            ["Days Offered", "Displays the scheduled days."],
            ["Class Time", "Displays the scheduled class time."],
            ["Room", "Displays the assigned classroom."],
            ["Credit Hours", "Displays the course credit hours."],
            [
              "Instructor",
              "Displayed in Student mode to identify the instructor associated with each course."
            ],
            [
              "Enrollment Cap",
              "Displays the maximum number of students permitted to enroll in the course."
            ]
          ]}
        />

      </DocumentationAccordion>

      <DocumentationAccordion title="View Students">

        <Typography variant="body1" sx={paragraphStyle}>
          This page is located in ViewStudents.tsx within
          the user_management directory. It allows users
          to retrieve students registered for a selected
          course or semester.
        </Typography>

        <DocumentationList
          items={[
            [
              "View Students By",
              "Dropdown containing Course and Semester viewing modes."
            ],
            [
              "Select Course",
              "Displayed when Course mode is selected. Populated using existing course records."
            ],
            [
              "Select Semester",
              "Displayed when Semester mode is selected. Semester and year combinations are generated from the available courses."
            ],
            [
              "View Students Button",
              "Retrieves student enrollment records associated with the selected course or semester."
            ],
            [
              "Refresh Courses and Semesters",
              "Retrieves updated course records and regenerates the available semester selections."
            ]
          ]}
        />

        <Typography variant="h6" sx={headingStyle}>
          Database Implementation
        </Typography>

        <DocumentationList
          items={[
            [
              "getAllCourses",
              "Retrieves existing courses and provides the information needed to generate course and semester dropdowns."
            ],
            [
              "getCourseStudents",
              "Retrieves students registered for the selected courseID."
            ],
            [
              "getSemesterStudents",
              "Retrieves student enrollment records associated with the selected semester and year."
            ],
            [
              "Student Count",
              "Uses unique StudentID values to determine the number of individual students represented in the results."
            ],
            [
              "Enrollment Count",
              "In Semester mode, a student may appear more than once if registered for multiple courses."
            ],
            [
              "Empty Results",
              "Displays a message when no student enrollment records match the selected course or semester."
            ]
          ]}
        />

        <Typography variant="h6" sx={headingStyle}>
          Student Table
        </Typography>

        <DocumentationList
          items={[
            ["First Name", "Displays the student's first name."],
            ["Last Name", "Displays the student's last name."],
            ["Class Year", "Displays the student's class year."],
            ["Major", "Displays the student's major, if provided."],
            ["Email", "Displays the student's email address."],
            [
              "Course Prefix",
              "Displayed in Semester mode to identify the course associated with each enrollment."
            ],
            [
              "Course Number",
              "Displayed in Semester mode."
            ],
            [
              "Course Section",
              "Displayed in Semester mode."
            ]
          ]}
        />

      </DocumentationAccordion>

    </>
  );
}

// ======================================================
// OTHER FUNCTIONALITIES
// ======================================================

function OtherFunctions() {
  return (
    <>
      <SectionHeading title="Other Functionalities" />

      <DocumentationAccordion title="Dark Mode">

        <Typography variant="body2" sx={paragraphStyle}>
          The application's active theme is established
          in main.tsx using Material UI's createTheme()
          and ThemeProvider components.
        </Typography>

        <DocumentationList
          items={[
            [
              "ThemeProvider",
              "Makes the application's theme available to all nested Material UI components."
            ],
            [
              "background.default",
              "Provides the primary page background color."
            ],
            [
              "background.paper",
              "Provides the background color used by forms, cards, dialogs, and tables."
            ],
            [
              "text.primary",
              "Provides the primary text color."
            ],
            [
              "text.secondary",
              "Provides the secondary text and field label color."
            ],
            [
              "primary.main",
              "Provides the primary accent color used by buttons and focused form fields."
            ],
            [
              "CssBaseline",
              "Applies consistent global styling based on the active Material UI theme."
            ]
          ]}
        />

      </DocumentationAccordion>

      <DocumentationAccordion title="Frontend and Backend Communication">

        <Typography variant="body2" sx={paragraphStyle}>
          The frontend communicates with the Express
          backend using HTTP requests. The backend
          executes the appropriate SQL statement against
          the SQLite database and returns a response.
        </Typography>

        <Typography variant="h6" sx={headingStyle}>
          Application Communication Structure
        </Typography>

        <Box
          sx={{
            p: 2,
            border: "1px solid",
            borderColor: "divider",
            borderRadius: 1,
            textAlign: "center",
            backgroundColor: "background.paper"
          }}
        >
          <Typography>React Frontend</Typography>
          <Typography>↓</Typography>
          <Typography>Form Validation</Typography>
          <Typography>↓</Typography>
          <Typography>api.ts / Fetch API</Typography>
          <Typography>↓</Typography>
          <Typography>Express Backend</Typography>
          <Typography>↓</Typography>
          <Typography>SQLite Database</Typography>
          <Typography>↓</Typography>
          <Typography>JSON Response</Typography>
          <Typography>↓</Typography>
          <Typography>Frontend Confirmation or Table</Typography>
        </Box>

        <DocumentationList
          items={[
            [
              "GET Requests",
              "Retrieve existing information from the database. Request parameters are included in the URL query string."
            ],
            [
              "POST Requests",
              "Submit information used to insert or remove database records. Request information is sent in a JSON body."
            ],
            [
              "JSON.stringify()",
              "Converts JavaScript objects into JSON before sending them to the backend."
            ],
            [
              "response.json()",
              "Converts the JSON response from the backend into JavaScript data."
            ],
            [
              "URLSearchParams",
              "Constructs query strings for GET requests."
            ],
            [
              "Content-Type",
              "POST requests use application/json to identify the format of the request body."
            ],
            [
              "API Prefix",
              "Backend API endpoints use the /apis/ prefix. Requests using an incorrect prefix or endpoint name may return a 404 error."
            ],
            [
              "Error Handling",
              "The frontend checks request responses and displays errors when a database operation cannot be completed."
            ]
          ]}
        />

      </DocumentationAccordion>

      <DocumentationAccordion title="Database Relationships">

        <DocumentationList
          items={[
            [
              "StudentID",
              "Uniquely identifies an individual student in the Student table."
            ],
            [
              "InstructorID",
              "Uniquely identifies an instructor and associates courses with the instructor responsible for teaching them."
            ],
            [
              "CourseID",
              "Uniquely identifies an individual course offering."
            ],
            [
              "Enrollment",
              "Associates a student with a course using StudentID and CourseID."
            ],
            [
              "One-to-Many Relationship",
              "An instructor may be associated with multiple courses."
            ],
            [
              "Many-to-Many Relationship",
              "Students may register for multiple courses, and courses may contain multiple students. The Enrollment table represents this relationship."
            ],
            [
              "SQL JOIN",
              "Combines related information from multiple tables to retrieve student schedules, instructor schedules, course rosters, and semester enrollment records."
            ],
            [
              "Duplicate Registration",
              "A student should not have more than one enrollment record for the same course. This is checked before registration."
            ],
            [
              "Persistent Storage",
              "Database records remain stored after the user refreshes or closes the website."
            ]
          ]}
        />

      </DocumentationAccordion>

      <Typography variant="h4" sx={headingStyle}>
        Application API & Back End Calls
      </Typography>

      <Typography variant="body2" sx={paragraphStyle}>
        The following functions are provided by api.ts
        or used by the frontend to communicate with the
        backend. All endpoint names are relative to
        the /apis/ prefix.
      </Typography>

      <APICard
        name="postRequest"
        description="Internal helper function used to send JSON POST requests to the Express backend."
        inputs={[
          ["route", "Required. String identifying the backend endpoint."],
          ["data", "Required. Information to be included in the JSON request body."]
        ]}
        routes={[
          ["/apis/{route}", "Constructs the endpoint using the supplied route name."]
        ]}
        output="Returns the parsed backend response when the request succeeds. Failed requests are handled by the API and calling component."
      />

      <APICard
        name="getRequest"
        description="Internal helper function used to retrieve database information through GET requests."
        inputs={[
          ["route", "Required. String identifying the backend endpoint."],
          ["values", "Object containing the query parameters required by the endpoint."]
        ]}
        routes={[
          ["/apis/{route}", "Constructs the endpoint and appends the supplied query parameters."]
        ]}
        output="Returns parsed JSON information from the backend."
      />

      <APICard
        name="addStudent"
        description="POST request. Inserts a new student into the database. Selects the appropriate insertion endpoint depending on whether a major was provided."
        inputs={[
          ["firstName", "Required. String. Student's first name."],
          ["lastName", "Required. String. Student's last name."],
          ["classRank", "Required. String. Student's class year. Sent to the backend as classYear."],
          ["email", "Required. String. Student's email address."],
          ["major", "Optional. String. Student's major."]
        ]}
        routes={[
          ["insertStudentwMajor", "Inserts a student when a major is provided."],
          ["insertStudentwoMajor", "Inserts a student when a major is not provided."]
        ]}
        output="Database insertion response used to determine whether the frontend should display a confirmation or error."
      />

      <APICard
        name="removeStudent"
        description="POST request. Removes a student from the database using the student's ID, a Student object, or the required student details. This is an API capability and is not the same operation as dropping a course."
        inputs={[
          ["studentID", "Optional. Number. Student's database ID. Prioritized when provided."],
          ["student", "Optional. Student object containing student information."],
          ["firstName", "Optional. Student's first name."],
          ["lastName", "Optional. Student's last name."],
          ["classRank", "Optional. Student's class year."],
          ["email", "Optional. Student's email address."],
          ["major", "Optional. Student's major."]
        ]}
        routes={[
          ["deleteFromStudentbyStudentID", "Removes the student associated with the provided ID."],
          ["deleteFromStudentByDetails", "Removes a student matching the provided details."]
        ]}
      />

      <APICard
        name="selectStudent"
        description="GET request. Retrieves students from the database using an ID, complete student details, or individual search criteria."
        inputs={[
          ["studentID", "Optional. Student's database ID."],
          ["firstName", "Optional. Student's first name."],
          ["lastName", "Optional. Student's last name."],
          ["classRank", "Optional. Student's class year."],
          ["email", "Optional. Student's email address."],
          ["major", "Optional. Student's major."]
        ]}
        routes={[
          ["selectFromStudentByID", "Retrieves a student by ID."],
          ["selectFromStudentByDetailswMajor", "Retrieves a student using complete details including major."],
          ["selectFromStudentByDetails", "Retrieves a student using required details without major."],
          ["selectStudentByName", "Retrieves students matching the first and last names."],
          ["selectFromStudentByFirstName", "Retrieves students matching the first name."],
          ["selectFromStudentByLastName", "Retrieves students matching the last name."],
          ["selectFromStudentByClassYear", "Retrieves students matching the class year."],
          ["selectFromStudentByEmail", "Retrieves students matching the email address."],
          ["selectFromStudentByMajor", "Retrieves students matching the major."]
        ]}
        output="JSON records matching the provided search criteria."
      />

      <APICard
        name="addInstructor"
        description="POST request. Inserts a new instructor into the database."
        inputs={[
          ["firstName", "Required. Instructor's first name."],
          ["lastName", "Required. Instructor's last name."],
          ["rank", "Required. Instructor's rank."],
          ["email", "Required. Instructor's email address."],
          ["department", "Optional. Instructor's department."]
        ]}
        routes={[
          ["insertIntoInstructorwDepartment", "Inserts an instructor with a department."],
          ["insertIntoInstructorwoDepartment", "Inserts an instructor without a department."]
        ]}
        output="Database insertion response used to determine whether the operation succeeded."
      />

      <APICard
        name="deleteInstructor"
        description="POST request. Removes an instructor from the database using an instructor ID, Instructor object, or required instructor details."
        inputs={[
          ["instructorID", "Optional. Instructor's database ID."],
          ["instructor", "Optional. Instructor object."],
          ["firstName", "Optional. Instructor's first name."],
          ["lastName", "Optional. Instructor's last name."],
          ["rank", "Optional. Instructor's rank."],
          ["email", "Optional. Instructor's email address."],
          ["department", "Optional. Instructor's department."]
        ]}
        routes={[
          ["deleteFromInstructorByInstructorID", "Removes an instructor by database ID."],
          ["deleteFromInstructorByDetails", "Removes an instructor matching the supplied details."]
        ]}
      />

      <APICard
        name="selectInstructor"
        description="GET request. Retrieves instructor information using the provided ID, name, complete details, or individual search criteria."
        inputs={[
          ["instructorID", "Optional. Instructor's database ID."],
          ["firstName", "Optional. Instructor's first name."],
          ["lastName", "Optional. Instructor's last name."],
          ["rank", "Optional. Instructor's rank."],
          ["email", "Optional. Instructor's email address."],
          ["department", "Optional. Instructor's department."]
        ]}
        routes={[
          ["selectFromInstructorByID", "Retrieves an instructor by ID."],
          ["selectFromInstructorByDetailswDepartment", "Retrieves an instructor using complete details including department."],
          ["selectFromInstructorByDetailswoDepartment", "Retrieves an instructor using required details without department."],
          ["selectInstructorByName", "Retrieves instructors matching the first and last names."],
          ["selectFromInstructorByFirstName", "Retrieves instructors matching the first name."],
          ["selectFromInstructorByLastName", "Retrieves instructors matching the last name."],
          ["selectFromInstructorByInstructorRank", "Retrieves instructors matching the rank."],
          ["selectInstructorByEmail", "Retrieves instructors matching the email address."],
          ["selectInstructorByDepartment", "Retrieves instructors matching the department."]
        ]}
        output="JSON instructor records matching the provided criteria."
      />

      <APICard
        name="addCourse"
        description="POST request. Inserts a course into the database. Resolves the instructor's database ID before inserting the course. An instructor object or the required instructor details must be provided."
        inputs={[
          ["semester", "Required. String. Semester in which the course is offered."],
          ["year", "Required. Number. Year in which the course is offered."],
          ["coursePrefix", "Required. String. Course prefix."],
          ["courseNumber", "Required. Number. Course number."],
          ["courseSection", "Required. Number. Course section."],
          ["daysOffered", "Required. String. Days on which the course is offered."],
          ["timeOffered", "Required. String. Scheduled class time."],
          ["creditHours", "Required. Number. Number of credit hours."],
          ["enrollmentCap", "Required. Number. Maximum enrollment capacity."],
          ["instructor", "Optional. Instructor object."],
          ["firstName", "Optional. Instructor's first name."],
          ["lastName", "Optional. Instructor's last name."],
          ["rank", "Optional. Instructor's rank."],
          ["email", "Optional. Instructor's email address."],
          ["department", "Optional. Instructor's department."],
          ["courseName", "Optional. Name of the course."],
          ["room", "Optional. Course room. Sent to the backend as courseRoom."]
        ]}
        routes={[
          ["insertIntoCoursewRoom&Name", "Inserts a course when both room and name are provided."],
          ["insertIntoCoursewRoom", "Inserts a course when only the room is provided."],
          ["insertIntoCoursewName", "Inserts a course when only the name is provided."],
          ["insertIntoCoursewoRoom&Name", "Inserts a course when neither room nor name is provided."]
        ]}
        output="Database insertion response used to determine whether the course was successfully added."
      />

      <APICard
        name="removeCourse"
        description="API function intended to remove a course from the database. This operation is separate from dropping a student's enrollment. The existing backend route requires verification before this operation should be enabled in the frontend."
        inputs={[
          ["courseID", "Required. Number. Database ID of the course to remove."]
        ]}
        routes={[
          ["deleteCourseByID", "Existing backend course deletion endpoint. The HTTP method and parameter handling must agree with the frontend implementation."]
        ]}
      />

      <APICard
        name="selectCourse"
        description="GET request. Retrieves course information using the supplied search criteria. An instructor is only required when searching by instructor."
        inputs={[
          ["courseID", "Optional. Course's database ID."],
          ["semester", "Optional. Semester offered."],
          ["year", "Optional. Year offered."],
          ["coursePrefix", "Optional. Course prefix."],
          ["courseNumber", "Optional. Course number."],
          ["courseSection", "Optional. Course section."],
          ["daysOffered", "Optional. Scheduled days."],
          ["timeOffered", "Optional. Scheduled class time."],
          ["instructor", "Optional. Instructor object."],
          ["firstName", "Optional. Instructor's first name."],
          ["lastName", "Optional. Instructor's last name."],
          ["rank", "Optional. Instructor's rank."],
          ["email", "Optional. Instructor's email address."],
          ["department", "Optional. Instructor's department."],
          ["instructorID", "Optional. Instructor's database ID."],
          ["courseName", "Optional. Course name."]
        ]}
        routes={[
          ["selectCourseByID", "Retrieves a course by ID."],
          ["selectCourseByYear", "Retrieves courses by semester and year."],
          ["selectCourseByPrefix", "Retrieves courses matching the prefix."],
          ["selectCourseByNumber", "Retrieves courses matching the number and section."],
          ["selectCourseByTime", "Retrieves courses matching the days and time offered."],
          ["selectCourseByInstructor", "Retrieves courses associated with an instructor."],
          ["selectCourseByName", "Retrieves courses matching the course name."]
        ]}
        output="JSON course records matching the provided search criteria."
      />

      <APICard
        name="enrollStudent"
        description="Registers an existing student for an existing course. Checks for duplicate enrollment and compares the current enrollment count against the course enrollment cap before submitting the registration."
        inputs={[
          ["studentID", "Required. Number. Student's database ID."],
          ["courseID", "Required. Number. Course's database ID."]
        ]}
        routes={[
          ["checkEnrollment", "Checks whether the student is already registered for the selected course."],
          ["getEnrollments", "Retrieves the current number of students registered for the course."],
          ["getCourseEnrollmentCap", "Retrieves the course's maximum enrollment capacity."],
          ["enrollStudent", "Inserts the studentID and courseID into the Enrollment table."]
        ]}
        output="Registration response. Duplicate registrations, full courses, and database failures must not be reported as successful registrations."
      />

      <APICard
        name="dropCourse"
        description="Removes an existing enrollment from the database. Does not delete the student or course from their respective tables."
        inputs={[
          ["studentID", "Required. Number. Student's database ID."],
          ["courseID", "Required. Number. Course's database ID."]
        ]}
        routes={[
          ["checkEnrollment", "Verifies that the selected enrollment exists."],
          ["dropCourse", "Removes the corresponding enrollment record."]
        ]}
        output="Database deletion response used to determine whether the enrollment was successfully removed."
      />

      <APICard
        name="selectEnrollment"
        description="GET request. Retrieves enrollment records matching the supplied studentID and courseID. Used by registration and drop operations to determine whether an enrollment exists."
        inputs={[
          ["studentID", "Required. Number. Student's database ID."],
          ["courseID", "Required. Number. Course's database ID."]
        ]}
        routes={[
          ["checkEnrollment", "Retrieves matching enrollment records. The correct endpoint is /apis/checkEnrollment, not /apis/selectEnrollment."]
        ]}
        output="Expected response is a JSON array. An empty array indicates that the student is not registered for the selected course."
      />

      <APICard
        name="selectStudentID"
        description="GET request. Retrieves a student's database ID using a Student object or the required student details."
        inputs={[
          ["student", "Optional. Student object."],
          ["firstName", "Optional. Student's first name."],
          ["lastName", "Optional. Student's last name."],
          ["major", "Optional. Student's major."],
          ["classRank", "Optional. Student's class year."],
          ["email", "Optional. Student's email address."]
        ]}
        routes={[
          ["selectStudentIDByDetailswMajor", "Retrieves the student's ID when major is provided."],
          ["selectStudentIDByDetails", "Retrieves the student's ID without major."]
        ]}
        output="JSON record containing the matching StudentID."
      />

      <APICard
        name="selectInstructorID"
        description="GET request. Retrieves an instructor's database ID using an Instructor object or the required instructor details."
        inputs={[
          ["instructor", "Optional. Instructor object."],
          ["firstName", "Optional. Instructor's first name."],
          ["lastName", "Optional. Instructor's last name."],
          ["department", "Optional. Instructor's department."],
          ["rank", "Optional. Instructor's rank."],
          ["email", "Optional. Instructor's email address."]
        ]}
        routes={[
          ["selectInstructorIDByDetailswDepartment", "Retrieves the instructor's ID when department is provided."],
          ["selectInstructorIDByDetailswoDepartment", "Retrieves the instructor's ID without department."]
        ]}
        output="JSON record containing the matching InstructorID."
      />

      <APICard
        name="selectCourseID"
        description="GET request. Retrieves the database ID of a course matching the supplied course details and instructor information."
        inputs={[
          ["course", "Required. Course object containing the course information."],
          ["instructor", "Optional. Instructor object."],
          ["instructorID", "Optional. Instructor's database ID."]
        ]}
        routes={[
          ["selectCourseIDByDetails", "Retrieves matching course IDs using the supplied course and instructor information."]
        ]}
        output="JSON course identification records."
      />

      <Typography variant="h4" sx={headingStyle}>
        Database Retrieval Endpoints
      </Typography>

      <Typography variant="body2" sx={paragraphStyle}>
        These endpoints support the database-driven
        dropdowns and viewing pages. They may be called
        directly using Fetch or through reusable API
        functions when available.
      </Typography>

      <APICard
        name="getAllStudents"
        description="GET request. Retrieves all students currently stored in the Student table."
        inputs={[
          ["None", "This endpoint does not require query parameters."]
        ]}
        routes={[
          ["GET /apis/getAllStudents", "Returns existing student records."]
        ]}
        output="JSON array containing student IDs, names, class years, majors, and email addresses. Used by Register Course, Drop Course, and View Courses."
      />

      <APICard
        name="getAllInstructors"
        description="GET request. Retrieves all instructors currently stored in the Instructor table."
        inputs={[
          ["None", "This endpoint does not require query parameters."]
        ]}
        routes={[
          ["GET /apis/getAllInstructors", "Returns existing instructor records."]
        ]}
        output="JSON array containing instructor IDs, names, ranks, departments, and email addresses."
      />

      <APICard
        name="getAllCourses"
        description="GET request. Retrieves all courses currently stored in the Course table."
        inputs={[
          ["None", "This endpoint does not require query parameters."]
        ]}
        routes={[
          ["GET /apis/getAllCourses", "Returns existing course records."]
        ]}
        output="JSON array containing course information. Used by Register Course and View Students."
      />

      <APICard
        name="getStudentCourses"
        description="GET request. Retrieves courses for which a selected student is registered by joining the Enrollment and Course tables."
        inputs={[
          ["studentID", "Required. Number. Student's database ID."]
        ]}
        routes={[
          ["GET /apis/getStudentCourses?studentID=1", "Example request retrieving courses associated with student ID 1."]
        ]}
        output="JSON array containing the student's registered courses. Used by Drop Course and View Courses."
      />

      <APICard
        name="getInstructorCourses"
        description="GET request. Retrieves courses associated with a selected instructor."
        inputs={[
          ["instructorID", "Required. Number. Instructor's database ID."]
        ]}
        routes={[
          ["GET /apis/getInstructorCourses?instructorID=1", "Example request retrieving courses associated with instructor ID 1."]
        ]}
        output="JSON array containing the courses taught by the selected instructor."
      />

      <APICard
        name="getCourseStudents"
        description="GET request. Retrieves students registered for a selected course by joining the Student and Enrollment tables."
        inputs={[
          ["courseID", "Required. Number. Course's database ID."]
        ]}
        routes={[
          ["GET /apis/getCourseStudents?courseID=1", "Example request retrieving students registered for course ID 1."]
        ]}
        output="JSON array containing student records associated with the selected course."
      />

      <APICard
        name="getSemesterStudents"
        description="GET request. Retrieves students registered for courses associated with a selected semester and year."
        inputs={[
          ["semester", "Required. String. Spring, Summer, or Fall."],
          ["year", "Required. Number. Selected course year."]
        ]}
        routes={[
          ["GET /apis/getSemesterStudents?semester=Fall&year=2027", "Example request retrieving student enrollments for Fall 2027."]
        ]}
        output="JSON array containing student information and the associated course prefix, number, and section. Students may appear multiple times when registered for multiple courses."
      />

      <Typography variant="h4" sx={headingStyle}>
        Back End Routes
      </Typography>

      <Typography variant="body2" sx={paragraphStyle}>
        Backend routes are established within serverDev.ts.
        Route names and request parameters must match
        the frontend implementation.
      </Typography>

      <DocumentationAccordion title="Student Routes">

        <DocumentationList
          items={[
            ["POST /apis/insertStudentwMajor", "Inserts a student with a major."],
            ["POST /apis/insertStudentwoMajor", "Inserts a student without a major."],
            ["GET /apis/selectStudentIDByDetailswMajor", "Retrieves a student's ID using details including major."],
            ["GET /apis/selectStudentIDByDetails", "Retrieves a student's ID using details without major."],
            ["POST /apis/deleteFromStudentByDetails", "Deletes a student matching the supplied details."],
            ["POST /apis/deleteFromStudentbyStudentID", "Deletes a student using studentID."],
            ["GET /apis/selectFromStudentByDetailswMajor", "Retrieves students matching complete details including major."],
            ["GET /apis/selectFromStudentByDetails", "Retrieves students matching required details."],
            ["GET /apis/selectFromStudentByFirstName", "Retrieves students matching firstName."],
            ["GET /apis/selectFromStudentByLastName", "Retrieves students matching lastName."],
            ["GET /apis/selectStudentByName", "Retrieves students matching firstName and lastName."],
            ["GET /apis/selectFromStudentByClassYear", "Retrieves students matching classYear."],
            ["GET /apis/selectFromStudentByEmail", "Retrieves students matching email."],
            ["GET /apis/selectFromStudentByMajor", "Retrieves students matching major."],
            ["GET /apis/selectFromStudentByID", "Retrieves a student matching studentID."],
            ["GET /apis/getAllStudents", "Retrieves all student records."]
          ]}
        />

      </DocumentationAccordion>

      <DocumentationAccordion title="Instructor Routes">

        <DocumentationList
          items={[
            ["POST /apis/insertIntoInstructorwDepartment", "Inserts an instructor with a department."],
            ["POST /apis/insertIntoInstructorwoDepartment", "Inserts an instructor without a department."],
            ["POST /apis/deleteFromInstructorByDetails", "Deletes an instructor matching the supplied details."],
            ["POST /apis/deleteFromInstructorByInstructorID", "Deletes an instructor using instructorID."],
            ["GET /apis/selectFromInstructorByDetailswDepartment", "Retrieves instructors using details including department."],
            ["GET /apis/selectFromInstructorByDetailswoDepartment", "Retrieves instructors using required details."],
            ["GET /apis/selectInstructorIDByDetailswDepartment", "Retrieves instructorID using details including department."],
            ["GET /apis/selectInstructorIDByDetailswoDepartment", "Retrieves instructorID using details without department."],
            ["GET /apis/selectFromInstructorByFirstName", "Retrieves instructors matching firstName."],
            ["GET /apis/selectFromInstructorByLastName", "Retrieves instructors matching lastName."],
            ["GET /apis/selectInstructorByName", "Retrieves instructors matching firstName and lastName."],
            ["GET /apis/selectFromInstructorByInstructorRank", "Retrieves instructors matching rank."],
            ["GET /apis/selectInstructorByEmail", "Retrieves instructors matching email."],
            ["GET /apis/selectInstructorByDepartment", "Retrieves instructors matching department."],
            ["GET /apis/selectFromInstructorByID", "Retrieves an instructor matching instructorID."],
            ["GET /apis/getAllInstructors", "Retrieves all instructor records."]
          ]}
        />

      </DocumentationAccordion>

      <DocumentationAccordion title="Course Routes">

        <DocumentationList
          items={[
            ["POST /apis/insertIntoCoursewRoom&Name", "Inserts a course with both a room and course name."],
            ["POST /apis/insertIntoCoursewName", "Inserts a course with a course name."],
            ["POST /apis/insertIntoCoursewRoom", "Inserts a course with a room."],
            ["POST /apis/insertIntoCoursewoRoom&Name", "Inserts a course without a room or course name."],
            ["GET /apis/selectCourseIDByDetails", "Retrieves course identification using supplied course details."],
            ["/apis/deleteCourseByID", "Existing course deletion endpoint. Request method and parameter handling require verification."],
            ["GET /apis/selectCourseByID", "Retrieves a course using courseID."],
            ["GET /apis/selectCourseByYear", "Retrieves courses using semester and year."],
            ["GET /apis/selectCourseByPrefix", "Retrieves courses using coursePrefix."],
            ["GET /apis/selectCourseByNumber", "Retrieves courses using courseNumber and courseSection."],
            ["GET /apis/selectCourseByTime", "Retrieves courses using daysOffered and timeOffered."],
            ["GET /apis/selectCourseByInstructor", "Retrieves courses using instructorID."],
            ["GET /apis/selectCourseByName", "Retrieves courses using courseName."],
            ["GET /apis/getCourseEnrollmentCap", "Retrieves the enrollment capacity associated with courseID."],
            ["GET /apis/getAllCourses", "Retrieves all course records."],
            ["GET /apis/getStudentCourses", "Retrieves courses associated with studentID."],
            ["GET /apis/getInstructorCourses", "Retrieves courses associated with instructorID."]
          ]}
        />

      </DocumentationAccordion>

      <DocumentationAccordion title="Enrollment Routes">

        <DocumentationList
          items={[
            [
              "POST /apis/enrollStudent",
              "Creates an Enrollment record using studentID and courseID."
            ],
            [
              "GET /apis/getEnrollments",
              "Counts the number of enrollment records associated with the selected courseID."
            ],
            [
              "GET /apis/checkEnrollment",
              "Retrieves enrollment records matching studentID and courseID."
            ],
            [
              "POST /apis/dropCourse",
              "Removes the enrollment matching studentID and courseID."
            ],
            [
              "GET /apis/getCourseStudents",
              "Retrieves students registered for a selected courseID."
            ],
            [
              "GET /apis/getSemesterStudents",
              "Retrieves student enrollments associated with a selected semester and year."
            ]
          ]}
        />

      </DocumentationAccordion>

    </>
  );
}

// ======================================================
// DEVELOPMENT & TROUBLESHOOTING
// ======================================================

function Development() {
  return (
    <>
      <SectionHeading title="Development & Troubleshooting" />

      <DocumentationAccordion title="Installing Dependencies">

        <Typography variant="body2" sx={paragraphStyle}>
          Open a terminal within the main project directory
          and execute the following command to install
          the required dependencies.
        </Typography>

        <Box
          component="pre"
          sx={{
            p: 2,
            backgroundColor: "background.default",
            border: "1px solid",
            borderColor: "divider",
            borderRadius: 1,
            textAlign: "left",
            overflowX: "auto"
          }}
        >
          npm install
        </Box>

        <Typography variant="body2" sx={paragraphStyle}>
          Dependencies are installed into node_modules
          according to package.json and package-lock.json.
          The API functions are contained in api.ts and
          do not require a separate API package.
        </Typography>

      </DocumentationAccordion>

      <DocumentationAccordion title="Running the Development Server">

        <Typography variant="body2" sx={paragraphStyle}>
          Execute the following command from the main
          project directory to start the development server.
        </Typography>

        <Box
          component="pre"
          sx={{
            p: 2,
            backgroundColor: "background.default",
            border: "1px solid",
            borderColor: "divider",
            borderRadius: 1,
            textAlign: "left",
            overflowX: "auto"
          }}
        >
          npm run dev
        </Box>

        <Typography variant="body2" sx={paragraphStyle}>
          The Express development server is configured
          to serve the application at:
        </Typography>

        <Typography
          component="a"
          href="http://localhost:4173"
          sx={{
            display: "block",
            textAlign: "left",
            color: "primary.main",
            mb: 2
          }}
        >
          http://localhost:4173
        </Typography>

        <Typography variant="body2" sx={paragraphStyle}>
          Changes to backend routes may require restarting
          the development server. Stop the server using
          Control + C and execute npm run dev again.
        </Typography>

      </DocumentationAccordion>

      <DocumentationAccordion title="Testing TypeScript">

        <Typography variant="body2" sx={paragraphStyle}>
          The following command can be used to check
          TypeScript for compilation errors without
          generating output files.
        </Typography>

        <Box
          component="pre"
          sx={{
            p: 2,
            backgroundColor: "background.default",
            border: "1px solid",
            borderColor: "divider",
            borderRadius: 1,
            textAlign: "left",
            overflowX: "auto"
          }}
        >
          npx tsc --noEmit -p tsconfig.app.json
        </Box>

        <Typography variant="body2" sx={paragraphStyle}>
          TypeScript errors should be resolved before
          creating a production build. Successful
          compilation does not guarantee that all
          database operations function correctly.
        </Typography>

      </DocumentationAccordion>

      <DocumentationAccordion title="Testing Database Endpoints">

        <Typography variant="body2" sx={paragraphStyle}>
          GET endpoints can be tested directly through
          the browser while the development server is
          running.
        </Typography>

        <DocumentationList
          items={[
            [
              "http://localhost:4173/apis/getAllStudents",
              "Should return a JSON array containing student records."
            ],
            [
              "http://localhost:4173/apis/getAllInstructors",
              "Should return a JSON array containing instructor records."
            ],
            [
              "http://localhost:4173/apis/getAllCourses",
              "Should return a JSON array containing course records."
            ],
            [
              "http://localhost:4173/apis/checkEnrollment?studentID=1&courseID=1",
              "Should return matching enrollment records or an empty JSON array."
            ],
            [
              "http://localhost:4173/apis/getStudentCourses?studentID=1",
              "Should return courses associated with the selected student."
            ],
            [
              "http://localhost:4173/apis/getCourseStudents?courseID=1",
              "Should return students registered for the selected course."
            ]
          ]}
        />

        <Typography variant="body2" sx={paragraphStyle}>
          The IDs used in these examples should be
          replaced with IDs that exist in the database.
          An empty JSON array is a valid response when
          no records match the request.
        </Typography>

      </DocumentationAccordion>

      <DocumentationAccordion title="HTTP Response Codes">

        <DocumentationList
          items={[
            [
              "200 — OK",
              "The backend successfully processed the request."
            ],
            [
              "201 — Created",
              "Indicates successful creation when an endpoint is configured to use this response code."
            ],
            [
              "400 — Bad Request",
              "The request contains missing or invalid information."
            ],
            [
              "404 — Not Found",
              "The requested endpoint or resource could not be found."
            ],
            [
              "409 — Conflict",
              "May be used to indicate a conflicting operation such as a duplicate enrollment."
            ],
            [
              "500 — Internal Server Error",
              "The backend encountered an error while processing the request."
            ]
          ]}
        />

        <Typography variant="body2" sx={paragraphStyle}>
          The specific status codes returned depend on
          the implementation of each backend endpoint.
          Frontend API functions must handle the status
          codes and response formats used by the server.
        </Typography>

      </DocumentationAccordion>

      <DocumentationAccordion title="Common Errors">

        <DocumentationList
          items={[
            [
              "404 Not Found",
              "Verify that the requested endpoint exists in serverDev.ts and that the frontend uses the exact endpoint name."
            ],
            [
              "Incorrect API Prefix",
              "The application uses /apis/ rather than /api/. An incorrect prefix can cause database requests to fail."
            ],
            [
              "Unexpected Token '<'",
              "Usually indicates that the frontend received an HTML page instead of JSON. Verify that the requested backend endpoint exists and returns JSON."
            ],
            [
              "Unable to Verify Existing Course Registrations",
              "Verify that selectEnrollment() calls /apis/checkEnrollment and that the backend returns an array of matching enrollment records."
            ],
            [
              "Request Remains Pending",
              "Verify that the Express route sends an HTTP response after completing the database operation. Returning a value from a SQLite callback does not send an HTTP response."
            ],
            [
              "Cannot Find Package 'express'",
              "Run npm install from the main project directory and verify that Express is included in package.json."
            ],
            [
              "WebSocket Server Port Already in Use",
              "Another development server may already be running. Stop existing development server processes before starting a new instance."
            ],
            [
              "Empty Student or Course Dropdown",
              "Verify that the appropriate database records exist and that the corresponding retrieval endpoint returns a valid JSON array."
            ],
            [
              "Duplicate Registration",
              "The selected student is already registered for the selected course. The registration operation should not insert a duplicate record."
            ],
            [
              "Course Enrollment Capacity Reached",
              "The current enrollment count is equal to or greater than the course enrollment cap."
            ],
            [
              "Undefined Database Fields",
              "Verify that the frontend field names match the database response. StudentFirstName and FirstName, for example, may require normalization."
            ],
            [
              "SQL Insertion Error",
              "Verify that the number of SQL placeholders matches the number of database columns and supplied parameter values."
            ],
            [
              "Outdated API Function",
              "Verify that the frontend imports the intended api.ts file and does not contain an older locally defined API function or duplicate JavaScript file."
            ]
          ]}
        />

      </DocumentationAccordion>

      <DocumentationAccordion title="Refreshing the Development Environment">

        <Typography variant="body2" sx={paragraphStyle}>
          If the browser continues to display an outdated
          version of the application, save all modified
          files and restart the development server.
          If necessary, clear Vite's development cache.
        </Typography>

        <Box
          component="pre"
          sx={{
            p: 2,
            backgroundColor: "background.default",
            border: "1px solid",
            borderColor: "divider",
            borderRadius: 1,
            textAlign: "left",
            overflowX: "auto"
          }}
        >
          {"rm -rf node_modules/.vite\nnpm run dev"}
        </Box>

        <Typography variant="body2" sx={paragraphStyle}>
          On macOS, Command + Shift + R performs a hard
          refresh of the browser. On Windows, Control +
          Shift + R performs a hard refresh.
        </Typography>

      </DocumentationAccordion>

      <DocumentationAccordion title="Frontend Testing Procedures">

        <Typography variant="body2" sx={paragraphStyle}>
          The following procedures should be completed
          when modifying the frontend or backend to
          verify that application functionality remains
          operational.
        </Typography>

        <DocumentationList
          items={[
            [
              "Test 1 — Enroll Student",
              "Submit valid student information and verify that the student is stored in the database and appears in student dropdowns."
            ],
            [
              "Test 2 — Student Validation",
              "Submit missing fields or an incorrectly formatted email address and verify that validation errors appear."
            ],
            [
              "Test 3 — Add Instructor",
              "Submit valid instructor information and verify that the instructor is stored in the database."
            ],
            [
              "Test 4 — Add Course",
              "Create a course using an existing instructor and verify that the course appears in course dropdowns."
            ],
            [
              "Test 5 — Register Course",
              "Select an existing student and course. Submit the registration and verify that the enrollment is stored in the database."
            ],
            [
              "Test 6 — Duplicate Registration",
              "Attempt to register the same student for the same course again. Verify that the duplicate registration is rejected."
            ],
            [
              "Test 7 — Enrollment Capacity",
              "Attempt to register a student for a course that has reached its enrollment capacity. Verify that the registration is rejected."
            ],
            [
              "Test 8 — View Courses by Student",
              "Select a student and verify that the displayed courses match the student's enrollment records."
            ],
            [
              "Test 9 — View Courses by Instructor",
              "Select an instructor and verify that the displayed courses are associated with that instructor."
            ],
            [
              "Test 10 — View Students by Course",
              "Select a course and verify that the displayed students are registered for that course."
            ],
            [
              "Test 11 — View Students by Semester",
              "Select a semester and year and verify that the displayed enrollment records correspond to that semester."
            ],
            [
              "Test 12 — Drop Course",
              "Select a student and one of their registered courses. Drop the course and verify that the enrollment is removed and the course list is refreshed."
            ],
            [
              "Test 13 — Empty Database Results",
              "Select an individual or course without associated records and verify that an appropriate empty-results message appears."
            ],
            [
              "Test 14 — Persistent Storage",
              "Restart the development server and verify that previously stored database records remain available."
            ],
            [
              "Test 15 — Navigation",
              "Verify that all navigation links and the Help button display the correct pages."
            ],
            [
              "Test 16 — Responsive Layout",
              "Resize the browser and verify that the navigation menu, forms, and tables remain accessible."
            ]
          ]}
        />

      </DocumentationAccordion>

      <DocumentationAccordion title="Implementation and Integration Notes">

        <Typography variant="body2" sx={paragraphStyle}>
          The frontend is designed to communicate with
          the Express backend through the established
          API endpoints. Successful integration requires
          that the backend implements the corresponding
          endpoints and returns the expected JSON
          response formats.
        </Typography>

        <Typography variant="body2" sx={paragraphStyle}>
          Enrollment verification, course capacity checks,
          and database insertions must be tested together
          before the registration functionality is
          considered complete.
        </Typography>

        <Typography variant="body2" sx={paragraphStyle}>
          The backend should also enforce database
          integrity, duplicate enrollment restrictions,
          and enrollment capacity requirements. Frontend
          validation alone is not sufficient to guarantee
          database integrity.
        </Typography>

        <Typography variant="body2" sx={paragraphStyle}>
          Any changes to database fields, API endpoint
          names, request parameters, or response formats
          should be reflected in both the frontend
          implementation and this documentation.
        </Typography>

      </DocumentationAccordion>

    </>
  );
}