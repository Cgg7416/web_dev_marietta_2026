import '../index.css';
import React from 'react';
import {Link, IconButton, List, ListItem, ListItemText, ListItemIcon, Box, Typography, Button, ButtonGroup, Accordion, Divider, AccordionSummary,AccordionDetails, Card, Tooltip, CardActions, CardContent} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import LinkIcon from '@mui/icons-material/Link';

export default function ProgrammerManual() {
      return (
            <>
                  <Dependencies/>
                  <Architecture/>
                  <Forms/>
                  <OtherFunctions/>
            </>
      )
}

function DocumentationButton(documentation_link : string, tooltip: string) {
      return(
            <Tooltip title={tooltip}>
                  <IconButton edge="end" aria-label={documentation_link} href={documentation_link}>
                        <LinkIcon />
                  </IconButton>
            </Tooltip>
      )
}

function Dependencies() {
      return (
            <>
            <Typography variant="h3" sx={{textAlign:"left", mt: "2vh", mb:"3vh"}}>Major Dependencies</Typography>
                  <List>
                        
                        <ListItem
                              secondaryAction={DocumentationButton("https://react.dev/","View React Documentation")}
                        >
                              <ListItemText sx={{textAlign:"left"}} primary="React" secondary="React is a major web framework which lets you build user interfaces out of individual pieces called components. "/>
                        </ListItem>
                        
                        <ListItem
                              secondaryAction={DocumentationButton("https://vite.dev/","View Vite Documentation")}
                        >
                              <ListItemText sx={{textAlign:"left"}} primary="Vite" secondary="Vite is a library for testing in the browser with an on demand source file serving over native ESM and pre-bundling. MIT License."/>
                        </ListItem>

                        <ListItem
                              secondaryAction={DocumentationButton("https://reactrouter.com/","View React Router Documentation")}
                        >
                              <ListItemText sx={{textAlign:"left"}} primary="React Router" secondary="React Router is one of the most popular routing solutions for the React framework."/>
                        </ListItem>

                        <ListItem
                              secondaryAction={DocumentationButton("https://mui.com/","View MUI Material Documentation")}
                        >
                              <ListItemText sx={{textAlign:"left"}} primary="MUI Material" secondary="Material is a library for React giving a basis for reactive UI. It is used by several major companies, including Amazon and Netflix."/>
                        </ListItem>

                        <ListItem
                              secondaryAction={DocumentationButton("https://base-ui.com/","View Base UI Documentation")}
                        >
                              <ListItemText sx={{textAlign:"left"}} primary="Base UI" secondary="Base UI is a comprehensive UI component library for building accessible user interfaces with React."/>
                        </ListItem>

                        <ListItem
                              secondaryAction={DocumentationButton("https://www.dayjs.io/","View DayJS Documentation")}
                        >
                              <ListItemText sx={{textAlign:"left"}} primary="DayJS" secondary="DayJS is a lightweight framework for formatting dates. It is a dependency for Material UI's DatePicker component."/>
                        </ListItem>

                        <ListItem
                              secondaryAction={DocumentationButton("https://expressjs.com/","View Express.js Documentation")}
                        >
                              <ListItemText sx={{textAlign:"left"}} primary="ExpressJS" secondary="ExpressJS provides a connection with the server to the frontend."/>

                        </ListItem>

                        <ListItem
                              secondaryAction={DocumentationButton("https://www.npmjs.com/package/@types/express/v/5.0.0","View Express.js Types Documentation")}
                        >
                              <ListItemText sx={{textAlign:"left"}} primary="ExpressJS Types" secondary="ExpressJS types integrates ExpressJS with Typescript."/>

                        </ListItem>

                        <ListItem
                              secondaryAction={DocumentationButton("https://sqlite.org/index.html","View SQLite 3 Documentation")}
                        >
                              <ListItemText sx={{textAlign:"left"}} primary="SQLite 3" secondary="SQLite provides a one file database for backend. "/>

                        </ListItem>

                  </List>
            </>
      )
}

function Architecture() {
      return (
            <>
                  <Typography variant="h3" sx={{textAlign:"left", mt: "2vh", mb:"3vh"}}>File System Structure</Typography>
                  <Divider></Divider>

                  <Accordion>
                        <AccordionSummary expandIcon={<ExpandMoreIcon />} >
                              <Typography variant="body1">dist</Typography>
                        </AccordionSummary>
                        <AccordionDetails>
                              <Typography variant="body2" sx={{textAlign:"left"}}>
                                    This folder is eventually used by vite to create a production build. 
                                    It is not typically used in development, although methods exist for testing it. 
                                    Our group has only used "npm run dev" in testing as we have not deployed a production build. 
                              </Typography>
                        </AccordionDetails>
                  </Accordion>
                  <Accordion>
                        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                              <Typography variant="body1">node_modules</Typography>
                        </AccordionSummary>
                        <AccordionDetails>
                              <Typography variant="body2" sx={{textAlign:"left"}}>
                                    This folder contains all installed modules for the system. 
                                    Some are installed as dependencies for the core libraries.  
                                    The given npm i commands in the README will allow you to install all dependencies. 
                                    Typically, you should not modify this folder.
                              </Typography>
                        </AccordionDetails>
                  </Accordion>
                  <Accordion>
                        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                              <Typography variant="body1">public</Typography>
                        </AccordionSummary>
                        <AccordionDetails>
                              <Typography variant="body2" sx={{textAlign:"left"}}>
                                    This folder contains the assets displayed to the browser for use in the browser icon. 
                                    It is not significantly used in the project and no code is contained. 
                                    Replacing the icon can be done by replacing the existing file with another by the same name (or finding all references in the system and changing them). 
                              </Typography>
                        </AccordionDetails>
                  </Accordion>
                  <Accordion>
                        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                              <Typography variant="body1">src</Typography>
                        </AccordionSummary>
                        <AccordionDetails>
                              <Typography variant="body2" sx={{textAlign:"left", mt:"1vh",mb:"1vh"}}>
                                    This folder contains all code used to control the build of the website and has several subdirectories. 
                                    The "App.tsx" file is the default root of the Vite React configuration. 
                                    This root has been changed to "main.tsx" so that the "App.tsx" file is preserved for those reviewing the system. 
                                    The default "App.tsx" contains useful information about the Vite config. 
                              </Typography>
                              <Typography variant="body2" sx={{textAlign:"left", mt:"1vh",mb:"1vh"}}>
                                    All pages are rendered as React Components, made accessible by using the React Router. 
                                    This allows for a one-page website. 
                                    All routes are defined in "main.tsx."
                              </Typography>
                              <Accordion>
                                    <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                                          <Typography variant="body1">Routes</Typography>
                                    </AccordionSummary>
                                    <AccordionDetails>
                                          <Typography variant="body2" sx={{textAlign:"left", mb:"2vh"}}>
                                                All routes are created in the "Routes" component found in "main.tsx" under the "App" function. 
                                                They are then taken by the "Toolbar" component to be mapped across the toolbar. 
                                                Only the "Help" route (leading to the manual on this page) is not included in this set of routes. 
                                                Instead, the route to the manuals can be accessed using the button in the lower left, which is an independent component in the "App" function. 
                                                The manual's route is "/manual."
                                          </Typography>
                                          <Divider></Divider>
                                          <List>
                                                <ListItem><ListItemText primary="Home" secondary="The root page which initially loads with the site. Accessed via the empty route."/></ListItem>
                                                <ListItem><ListItemText primary="Students" secondary="The 'Register Student' page with the route /enroll_student."/></ListItem>
                                                <ListItem><ListItemText primary="Instructors" secondary="The 'Add Instructor' page with the route /add_instructor."/></ListItem>
                                                <ListItem><ListItemText primary="AddCourse" secondary="The 'Add Course' page with the route /add_course."/></ListItem>
                                                <ListItem><ListItemText primary="RegisterCourse" secondary="The 'Register Course' with the route /register."/></ListItem>
                                                <ListItem><ListItemText primary="DropCourse" secondary="The 'Drop Course' with route /drop."/></ListItem>
                                          </List>
                                    </AccordionDetails>
                              </Accordion>
                              <Typography variant="body2" sx={{textAlign:"left",mt:"2vh",mb:"2vh"}}>
                                    Summaries of page functionalities can be found in the user manual, with further instructions on implementation in the "Forms & Related Functions" section of this manual.
                              </Typography>
                              <Typography variant="body1" sx={{mt:"3vh",textAlign:"left", mb:"1vh"}}>Files in Main Directory</Typography>
                              <Divider></Divider>
                              <List>
                                    <ListItem><ListItemText primary="App.css" secondary="Default styling for MUI Material on the Vite default build."/></ListItem>
                                    <ListItem><ListItemText primary="App.tsx" secondary="Default example app for Vite build. "/></ListItem>
                                    <ListItem><ListItemText primary="ColorThemes.tsx" secondary="Establishes two color themes for light and dark mode. Not currently enabled on 'main.tsx' and alternative system currently in place. Light mode is currently not fully supported."/></ListItem>
                                    <ListItem><ListItemText primary="Home.tsx" secondary="This page contains the main homepage displayed to the user upon first accessing the website. It has a short summary of features available on each page. The summaries are under Accordions, which expand when the user clicks on them."/></ListItem>
                                    <ListItem><ListItemText primary="index.css" secondary="The backup css file implemented before any theme implementation was begun."/></ListItem>
                                    <ListItem><ListItemText primary="main.tsx" secondary="Contains the site root, the router, and page objects that appear on every page. The router displays the page layout using React Router's 'route' method. The menubar is sticky and will scroll with the user. The footer and header (site name) are also contained within this file. The menu is a Toolbar component nested within an Appbar with dynamically created buttons for routing (see 'navigationlinks.map()' on line 161). When the screen size becomes small enough, the menubar becomes a hamburger which can be expanded."/></ListItem>
                              </List>

                              <Typography variant="body1" sx={{mt:"3vh",textAlign:"left", mb:"1vh"}}>Sub-Directories</Typography>
                              <Divider sx={{mb:"1vh"}}></Divider>
                              <Typography variant="body2" sx={{textAlign:"left", mb:"2vh", mt:"1vh"}}>
                                    Additional pages can be found in the following directories. 
                                    For all forms, further information on method syntax can be found in the <strong>Forms & Related Functions</strong> section.
                              </Typography>
                              <Accordion>
                                    <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                                          <Typography variant="body1">course_management</Typography>
                                    </AccordionSummary>
                                    <AccordionDetails>
                                          <List>
                                                <ListItem><ListItemText primary="AddCourse.tsx" secondary="Allows the user to create courses for the system. For Course Year, a DatePicker MUI Component is used. Contains React.useState() variables for dropdowns. Dynamically displays available class times based on what days the class is offered using a switch statement within the getClassTimes() function."/></ListItem>
                                                <ListItem><ListItemText primary="AddCourseValidation.ts" secondary="Contains validation rules and implementation for 'AddCourse.tsx.' Validations are checked using Regular Expressions for Typescript. As Typescript automatically validates variable type, these functions do not check for type. The output is then sent to the 'AddCourse.tsx' page with the result (success or failure) displayed to the user."/></ListItem>
                                                <ListItem><ListItemText primary="DropCourse.tsx" secondary="Allows the user to drop courses from a student's schedule by entering their information and the course information. For Course Year, a DatePicker MUI Component is used. See the file 'DropCourseValidation.ts' to see the full validation implementation."/></ListItem>
                                                <ListItem><ListItemText primary="DropCourseValidation.ts" secondary="Contains validation rules and implementation for 'Drop Course.' For Course Year, a DatePicker MUI Component is used. Validations are performed using Regular Expressions. Result of validation is displayed to the user with an alert."/></ListItem>
                                                <ListItem><ListItemText primary="Manage.tsx" secondary="Depreciated version of 'RegisterCourse.tsx' with full in-file validation implemented. It was the form used during the first stage of the project."/></ListItem>
                                                <ListItem><ListItemText primary="RegisterCourse.tsx" secondary="Allows the user to register a student for courses. For Course Year, a DatePicker MUI Component is used. Contains React.useState() variables for dropdowns. Validation rules imported from 'RegisterCourseValidation.ts.'"/></ListItem>
                                                <ListItem><ListItemText primary="RegisterCourseValidation.ts" secondary="Contains validation function for 'RegisterCourse.tsx.' Uses Typescript Regular Expressions for validation rules. Result is displayed to the user with an alert."/></ListItem>
                                          </List>
                                    </AccordionDetails>
                              </Accordion>
                              <Accordion>
                                    <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                                          <Typography variant="body1">manual</Typography>
                                    </AccordionSummary>
                                    <AccordionDetails>
                                          <List>
                                                <ListItem><ListItemText primary="Manual.tsx" secondary="Contains the main Manual component and the switch statement for the User and Programmer Manuals."/></ListItem>
                                                <ListItem><ListItemText primary="ProgrammerManual.tsx" secondary="Contains the Programmer Manual with sections frequently using Accordions (expandable boxes) to condense information. Broken into the sections 'Major Dependencies,' containing a list of library dependencies; 'File System Structure,' explaining the contents of each file on the website; 'Forms & Related Functions,' explaining the structure of each form on the website including validation rules; and 'Other Functionalities,' covering everything which does not fit into the other categories."/></ListItem>
                                                <ListItem><ListItemText primary="" secondary="Contains the User Manual with sections frequently using Accordions (expandable boxes) to condense information. Broken down into the sections 'Student FAQ;' 'Administrator FAQ;' 'How To Guides,' which explain how to execute certain functions (much of this information can also be found in information popups on each page); and 'Page Summaries,' containing a short summary of the purpose of each page."/></ListItem>
                                          </List>
                                    </AccordionDetails>
                              </Accordion>
                              <Accordion>
                                    <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                                          <Typography variant="body1">mui_material_components</Typography>
                                    </AccordionSummary>
                                    <AccordionDetails>
                                          <List>
                                                <ListItem>
                                                      <ListItemText primary="NumberField.tsx" secondary="Contains the MUI material NumberField component. The library requires you to include this code within any codebase using the function as it is primarily pulled from the Base UI Library."/>
                                                </ListItem>
                                          </List>
                                    </AccordionDetails>
                              </Accordion>
                              <Accordion>
                                    <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                                          <Typography variant="body1">user_management</Typography>
                                    </AccordionSummary>
                                    <AccordionDetails>
                                          <List>
                                                <ListItem>
                                                      <ListItemText primary="Instructors.tsx" secondary="Allows users to add new instructors to the system. Implemented using a form with React.useState() variables to store dropdown values. Other validation rules are handled using a function imported from 'InstructorsValidation.ts.'"/>
                                                </ListItem>
                                                <ListItem>
                                                      <ListItemText primary="InstructorsValidation.ts" secondary="Contains the validation rules and their implementation for the Instructors form. Uses Regular Expressions to check adherence to rules set."/>
                                                </ListItem>
                                                <ListItem>
                                                      <ListItemText primary="Students.tsx" secondary="Allows users to add new students to the system. Implemented using React.useState() variables for dropdown values. Validation rules are found in 'StudentsValidation.ts.'"/>
                                                </ListItem>
                                                <ListItem>
                                                      <ListItemText primary="StudentsValidation.tsx" secondary="Contains validation rules and implementation for 'Students.tsx.' Uses Regular Expressions to check values."/>
                                                </ListItem>
                                          </List>
                                    </AccordionDetails>
                              </Accordion>
                        </AccordionDetails>
                  </Accordion>
                  <Accordion>
                        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                              <Typography variant="body1">Other</Typography>
                        </AccordionSummary>
                        <AccordionDetails>
                              <Typography variant="body2" sx={{textAlign:"left"}}>
                                    Most website content modified from the base vite config (<Link href="https://vite.dev/guide/">see documentation</Link>) is found inside the src directory. 
                                    The index.html file, which serves the React root, has been left unmodified. 
                                    README.md includes the initial vite documentation with a full list of dependencies (from npm ls). 
                                    All other files in this section are config files. 
                                    eslint.config.js sets up the linter we have used for development. 
                                    vite.config.ts sets up the vite compiler. 
                              </Typography>
                              <Accordion>
                                    <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                                          <Typography variant="body1">JSON files</Typography>
                                    </AccordionSummary>
                                    <AccordionDetails>
                                          <List>
                                                <ListItem>
                                                      <ListItemText primary="package-lock.json" secondary="Establishes dependencies including specific versions for modules. If you encounter errors when attempting to modify the website from non-existent modules, check that your version aligns with the versions used in development."/>
                                                </ListItem>
                                                <ListItem>
                                                      <ListItemText primary="package.json" secondary="Lists all modules used and their versions. Simplified compared to package-lock.json."/>
                                                </ListItem>
                                                <ListItem>
                                                      <ListItemText primary="tsconfig.app.json" secondary="Configures Typescript instance for app, including linting settings. Note that 'No Unused Locals' is false, allowing for functions and variables to be declared without checking if they have been used. All parameters, however, must be used due to the setting under 'No Unused Parameters.'"/>
                                                </ListItem>
                                                <ListItem>
                                                      <ListItemText primary="tsconfig.json" secondary="Serves as base configuration for Typescript built, linking to tsconfig.app.json and the associated tsconfig.node.json."/>
                                                </ListItem>
                                                <ListItem>
                                                      <ListItemText primary="tsconfig.node.json" secondary="Establishes node tsconfig for the website."/>
                                                </ListItem>
                                                <ListItem>
                                                      <ListItemText primary="vite.config.ts" secondary="Configures the vite instance."/>
                                                </ListItem>
                                          </List>
                                    </AccordionDetails>
                              </Accordion>
                        </AccordionDetails>
                  </Accordion>
            </>
      )
}

function Forms() {
      return (
            <>
                  <Typography variant="h3" sx={{textAlign:"left", mt: "2vh", mb:"3vh"}}>Forms & Related Functions</Typography>
                  <Divider></Divider>

                  <Accordion>
                        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                              <Typography variant="body1">Register Student Form</Typography>
                        </AccordionSummary>
                        <AccordionDetails>
                              <Typography variant="body1" sx={{textAlign:"left"}}>This form can be found on the Register Student page and contains the fields below. Validation rules in the form of Regular Expressions (RegEx) are shown below the field name.</Typography>
                              <List>
                                    <ListItem><ListItemText primary="Student First Name" secondary="Required. String, limited characters. RegEx: /^[A-Za-z '-]+$/"/></ListItem>
                                    <ListItem><ListItemText primary="Student Last Name" secondary="Required. String, limited characters. RegEx: /^[A-Za-z '-]+$/"/></ListItem>
                                    <ListItem><ListItemText primary="Class Year" secondary="Has default. No RegEx, uses select list to prevent unwanted values"/></ListItem>
                                    <ListItem><ListItemText primary="Student Major" secondary="No RegEx. No validation rules currently implemented."/></ListItem>
                                    <ListItem><ListItemText primary="Student Email Address" secondary="Required. String, limited characters & format. RegEx: /^[A-Za-z]{2,3}[0-9]{3}@marietta\.edu$/"/></ListItem>
                              </List>
                        </AccordionDetails>
                  </Accordion>
                  <Accordion>
                        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                              <Typography variant="body1">Add Instructor Form</Typography>
                        </AccordionSummary>
                        <AccordionDetails>
                              <Typography variant="body1" sx={{textAlign:"left"}}>This form can be found on the Add Instructor page and contains the fields below. Validation rules in the form of Regular Expressions (RegEx) are shown below the field name.</Typography>
                              <List>
                                    <ListItem><ListItemText primary="Instructor First Name" secondary="Required. String, limited characters. RegEx: /^[A-Za-z '-]+$/"/></ListItem>
                                    <ListItem><ListItemText primary="Instructor Last Name" secondary="Required. String, limited characters. RegEx: /^[A-Za-z '-]+$/"/></ListItem>
                                    <ListItem><ListItemText primary="Instructor Department" secondary="No RegEx. No validation rules currently implemented."/></ListItem>
                                    <ListItem><ListItemText primary="Instructor Rank" secondary="Has default. No RegEx, uses select list to prevent unwanted values."/></ListItem>
                                    <ListItem><ListItemText primary="Instructor Email" secondary="Required. String, limited characters & format. RegEx: /^[A-Za-z]{2,3}[0-9]{3}@marietta\.edu$/"/></ListItem>
                              </List>
                        </AccordionDetails>
                  </Accordion>
                  <Accordion>
                        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                              <Typography variant="body1">Add Course Form</Typography>
                        </AccordionSummary>
                        <AccordionDetails>
                              <Typography variant="body1" sx={{textAlign:"left"}}>This form can be found on the Add Course page and contains the fields below. Validation rules in the form of Regular Expressions (RegEx) are shown below the field name.</Typography>
                              <List>
                                    <ListItem><ListItemText primary="Semester" secondary="Has default. No RegEx, uses select list to prevent unwanted values."/></ListItem>
                                    <ListItem><ListItemText primary="Course Year" secondary="Has default. No RegEx, uses datepicker (MUI) to prevent unwanted values."/></ListItem>
                                    <ListItem><ListItemText primary="Course Prefix" secondary="Required. String, limited characters & format. RegEx: /^[A-Z]{3,4}$/"/></ListItem>
                                    <ListItem><ListItemText primary="Course Number" secondary="Required. Number, limited range. RegEx: /^\d{3}$/"/></ListItem>
                                    <ListItem><ListItemText primary="Course Section" secondary="Required. String (numeric), limited range. RegEx: /^\d{2}$/"/></ListItem>
                                    <ListItem><ListItemText primary="Course Name" secondary="No RegEx. No validation rules currently implemented."/></ListItem>
                                    <ListItem><ListItemText primary="Room" secondary="String, limited characters. RegEx: /^[A-Za-z' ]+\s+\d{2,3}[A-Za-z]?$/"/></ListItem>
                                    <ListItem><ListItemText primary="Days Offered" secondary="Has default. No RegEx, uses select list to prevent unwanted values"/></ListItem>
                                    <ListItem><ListItemText primary="Class Time" secondary="Shows default after 'Days Offered' has value selected. No RegEx, uses select list to prevent unwanted values. Conditional display of values based on current value of 'Days Offered.'"/></ListItem>
                                    <ListItem><ListItemText primary="Credit Hours" secondary="Required. Number, limited range. RegEx: /^\d+(\.\d+)?$/"/></ListItem>
                                    <ListItem><ListItemText primary="Instructor First Name" secondary="Required. String, limited characters. RegEx: /^[A-Za-z '-]+$/"/></ListItem>
                                    <ListItem><ListItemText primary="Instructor Last Name" secondary="Required. String, limited characters. RegEx: /^[A-Za-z '-]+$/"/></ListItem>
                                    <ListItem><ListItemText primary="Enrollment Cap" secondary="Required. Number, limited range. RegEx: /^\d{2}$/"/></ListItem>
                              </List>
                        </AccordionDetails>
                  </Accordion>
                  <Accordion>
                        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                              <Typography variant="body1">Register Course Form</Typography>
                        </AccordionSummary>
                        <AccordionDetails>
                              <Typography variant="body1" sx={{textAlign:"left"}}>This form can be found on the Register Course page and contains the fields below. Validation rules in the form of Regular Expressions (RegEx) are shown below the field name.</Typography>
                              <List>
                                    <ListItem><ListItemText primary="Instructor First Name" secondary="Required. String, limited characters. RegEx: /^[A-Za-z '-]+$/"/></ListItem>
                                    <ListItem><ListItemText primary="Instructor Last Name" secondary="Required. String, limited characters. RegEx: /^[A-Za-z '-]+$/"/></ListItem>
                                    <ListItem><ListItemText primary="Semester" secondary="Has default. No RegEx, uses select list to prevent unwanted input."/></ListItem>
                                    <ListItem><ListItemText primary="Course Year" secondary="Has default. No RegEx, uses datepicker (MUI) to prevent unwanted values."/></ListItem>
                                    <ListItem><ListItemText primary="Course Prefix" secondary="Required. String, limited characters & format. RegEx: /^[A-Z]{3,4}$/"/></ListItem>
                                    <ListItem><ListItemText primary="Course Number" secondary="Required. Number, limited range. RegEx: /^\d{3}$/"/></ListItem>
                                    <ListItem><ListItemText primary="Course Section" secondary="Required. Number, limited range. RegEx: /^\d{2}$/"/></ListItem>
                              </List>
                        </AccordionDetails>
                  </Accordion>
                  <Accordion>
                        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                              <Typography variant="body1">Drop Course Form</Typography>
                        </AccordionSummary>
                        <AccordionDetails>
                              <Typography variant="body1" sx={{textAlign:"left"}}>This form can be found on the Drop Course page and contains the fields below. Validation rules in the form of Regular Expressions (RegEx) are shown below the field name.</Typography>
                              <List>
                                    <ListItem><ListItemText primary="Student First Name" secondary="Required. String, limited characters. RegEx: /^[A-Za-z '-]+$/"/></ListItem>
                                    <ListItem><ListItemText primary="Student Last Name" secondary="Required. String, limited characters. RegEx: /^[A-Za-z '-]+$/"/></ListItem>
                                    <ListItem><ListItemText primary="Semester" secondary="Has default. No RegEx, uses select list to prevent unwanted input."/></ListItem>
                                    <ListItem><ListItemText primary="Course Year" secondary="Has default. No RegEx, uses datepicker (MUI) to prevent unwanted values."/></ListItem>
                                    <ListItem><ListItemText primary="Course Prefix" secondary="Required. String, limited characters & format. RegEx: /^[A-Z]{3,4}$/"/></ListItem>
                                    <ListItem><ListItemText primary="Course Number" secondary="Required. Number, limited range. RegEx: /^\d{3}$/"/></ListItem>
                                    <ListItem><ListItemText primary="Course Section" secondary="Required. Number, limited range. RegEx: /^\d{2}$/"/></ListItem>
                              </List>
                        </AccordionDetails>
                  </Accordion>
            </>
      )
}
function OtherFunctions() {
      return (
            <>
                  <Typography variant="h3" sx={{textAlign:"left", mt: "2vh", mb:"3vh"}}>Other Functionalities</Typography>
                  <Divider></Divider>

                  <Typography variant="h4" sx={{textAlign:"left", mt: "2vh", mb:"3vh"}}>Application API & Back End Calls</Typography>

                  <Card>
                        <CardContent>
                              <Typography variant="h5" sx={{textAlign:"left", mt: "2vh", mb:"3vh"}}>addStudent</Typography>
                              <Typography variant="body1" sx={{textAlign:"left", mt: "2vh", mb:"3vh"}}>
                                    Post Request. 
                                    Inserts students into the database. 
                              </Typography>

                              <Typography variant="h6" sx={{textAlign:"left", mt: "2vh", mb:"3vh"}}>Inputs</Typography>
                              <List>
                                    <ListItem><ListItemText primary="firstName" secondary="Required. The student's first name which is in the form of a string & taken from the addStudent form."/></ListItem>
                                    <ListItem><ListItemText primary="lastName" secondary="Required. The student's last name which is in the form of a string & taken from the addStudent form."/></ListItem>
                                    <ListItem><ListItemText primary="classRank" secondary="Required. The student's class rank / class year (used interchangeably in documentation) which is in the form of a string & taken from the addStudent form."/></ListItem>
                                    <ListItem><ListItemText primary="email" secondary="Required. The student's email which is in the form of a string & taken from the addStudent form."/></ListItem>
                                    <ListItem><ListItemText primary="major" secondary="Optional. The student's major which is in the form of a string & taken from the addStudent form."/></ListItem>
                              </List>
                              
                              <Typography variant="h6" sx={{textAlign:"left", mt: "2vh", mb:"3vh"}}>Routes Used</Typography>
                              <List>
                                    <ListItem><ListItemText primary="insertStudentwMajor" secondary="Used when a student's major is specified. This calls the SQL call to the backend which inserts the student into the database."/></ListItem>
                                    <ListItem><ListItemText primary="insertStudentwoMajor" secondary="Used when a student's major is not specified. This calls the SQL call to the backend which inserts the student into the database."/></ListItem>
                              </List>

                        </CardContent>
                        <CardActions>

                        </CardActions>
                  </Card>

                  <Divider sx={{mt:"5vh"}}></Divider>

                  <Card>
                        <CardContent>
                              <Typography variant="h5" sx={{textAlign:"left", mt: "2vh", mb:"3vh"}}>removeStudent</Typography>
                              <Typography variant="body1" sx={{textAlign:"left", mt: "2vh", mb:"3vh"}}>
                                    Post Request. 
                                    Removes students from the database. 
                              </Typography>

                              <Typography variant="h6" sx={{textAlign:"left", mt: "2vh", mb:"3vh"}}>Inputs</Typography>
                              <Typography variant="body1" sx={{textAlign:"left", mt: "2vh", mb:"3vh"}}>
                                    One of these groups of inputs must be provided or the function will fail:
                                    <ul>
                                          <li>
                                                StudentID: Allowed alone & prioritized</li>
                                          <li>
                                                Student: Object of student which guarantees the four required fields (firstName, lastName, classRank, & email) are provided.</li>
                                          <li>
                                                Student Details: The four required student fields (firstName, lastName, classRank, & email) with, optionally, major.
                                                This is transformed into a student object for entry into the request. 
                                          </li>
                                    </ul>
                              </Typography>
                              <List>
                                    <ListItem><ListItemText primary="studentID" secondary="Optional. The student's id name which is in the form of an ID & auto-incremented in the backend."/></ListItem>
                                    <ListItem><ListItemText primary="student" secondary="Optional. A student object from which the other parameters may be pulled. "/></ListItem>
                                    <ListItem><ListItemText primary="firstName" secondary="Optional. The student's first name which is in the form of a string."/></ListItem>
                                    <ListItem><ListItemText primary="lastName" secondary="Optional. The student's last name which is in the form of a string."/></ListItem>
                                    <ListItem><ListItemText primary="classRank" secondary="Optional. The student's class rank / class year (used interchangeably in documentation)."/></ListItem>
                                    <ListItem><ListItemText primary="email" secondary="Optional. The student's email which is in the form of a string."/></ListItem>
                                    <ListItem><ListItemText primary="major" secondary="Optional. The student's major which is in the form of a string."/></ListItem>
                              </List>
                              
                              <Typography variant="h6" sx={{textAlign:"left", mt: "2vh", mb:"3vh"}}>Routes Used</Typography>
                              <List>
                                    <ListItem><ListItemText primary="deleteFromStudentByStudentID" secondary="Used when a student's id is specified. This calls the SQL call to the backend which removes the student from the database."/></ListItem>
                                    <ListItem><ListItemText primary="deleteFromStudentByDetails" secondary="When the student's id is not specified, the method uses details. This calls the SQL call to the backend which deleted the student from the database."/></ListItem>
                              </List>

                        </CardContent>
                        <CardActions>

                        </CardActions>
                  </Card>

                  <Divider sx={{mt:"5vh"}}></Divider>

                  <Card>
                        <CardContent>
                              <Typography variant="h5" sx={{textAlign:"left", mt: "2vh", mb:"3vh"}}>selectStudent</Typography>
                              <Typography variant="body1" sx={{textAlign:"left", mt: "2vh", mb:"3vh"}}>
                                    Get Request. 
                                    Selects student using provided details. 
                              </Typography>
                              <Typography variant="body1" sx={{textAlign:"left", mt: "2vh", mb:"3vh"}}>
                                    One of these options for inputs must be provided or the function will fail:
                                    <ul>
                                          <li>
                                                Student ID
                                          </li>
                                          <li>
                                                firstName, lastName, major, email, & classRank 
                                          </li>
                                          <li>
                                                firstName
                                          </li>
                                          <li>
                                                lastName
                                          </li>
                                          <li>
                                                classRank
                                          </li>
                                          <li>
                                                email
                                          </li>
                                          <li>
                                                major
                                          </li>
                                    </ul>
                              </Typography>

                              <Typography variant="h6" sx={{textAlign:"left", mt: "2vh", mb:"3vh"}}>Inputs</Typography>
                              <List>
                                    <ListItem><ListItemText primary="studentID" secondary="Optional. The student's id name which is in the form of an ID & auto-incremented in the backend."/></ListItem>
                                    <ListItem><ListItemText primary="firstName" secondary="Optional. The student's first name which is in the form of a string."/></ListItem>
                                    <ListItem><ListItemText primary="lastName" secondary="Optional. The student's last name which is in the form of a string."/></ListItem>
                                    <ListItem><ListItemText primary="classRank" secondary="Optional. The student's class rank / class year (used interchangeably in documentation)."/></ListItem>
                                    <ListItem><ListItemText primary="email" secondary="Optional. The student's email which is in the form of a string."/></ListItem>
                                    <ListItem><ListItemText primary="major" secondary="Optional. The student's major which is in the form of a string."/></ListItem>
                              </List>
                              
                              <Typography variant="h6" sx={{textAlign:"left", mt: "2vh", mb:"3vh"}}>Routes Used</Typography>
                              <List>
                                    <ListItem><ListItemText primary="selectFromStudentByID" secondary="Used when a student's ID is specified. This calls the SQL call to the backend which selects the student from the database."/></ListItem>
                                    <ListItem><ListItemText primary="selectFromStudentByDetailswMajor" secondary="Used when all a student's details are specified. This calls the SQL call to the backend which selects the student from the database."/></ListItem>
                                    <ListItem><ListItemText primary="selectStudentByName" secondary="Used when student's first and last names are specified. This calls the SQL to the database to pull all students with the matching name."/></ListItem>
                                    <ListItem><ListItemText primary="selectFromStudentByFirstName" secondary="Used when only a student's first name is specified. Selects all students with the given first name."/></ListItem>
                                    <ListItem><ListItemText primary="selectFromStudentByLastName" secondary="Used when only the student's last name is specified. Selects all students with the given last name."/></ListItem>
                                    <ListItem><ListItemText primary="selectFromStudentByClassYear" secondary="When only class year is given, selects all students of that class year."/></ListItem>
                                    <ListItem><ListItemText primary="selectFromStudentByEmail" secondary="When only student email is specified, selects student by email."/></ListItem>
                                    <ListItem><ListItemText primary="selectFromStudentByMajor" secondary="When only student major is specified, selects all students with specified major."/></ListItem>
                              </List>

                        </CardContent>
                        <CardActions>

                        </CardActions>
                  </Card>

                  <Divider sx={{mt:"5vh"}}></Divider>

                  <Card>
                        <CardContent>
                              <Typography variant="h5" sx={{textAlign:"left", mt: "2vh", mb:"3vh"}}>addInstructor</Typography>
                              <Typography variant="body1" sx={{textAlign:"left", mt: "2vh", mb:"3vh"}}>
                                    Post Request. 
                                    Inserts instructors into the database.
                              </Typography>

                              <Typography variant="h6" sx={{textAlign:"left", mt: "2vh", mb:"3vh"}}>Inputs</Typography>
                              <List>
                                    <ListItem><ListItemText primary="firstName" secondary="Required. The instructor's first name which is in the form of a string & taken from the addInstructor form."/></ListItem>
                                    <ListItem><ListItemText primary="lastName" secondary="Required. The instructor's last name which is in the form of a string & taken from the addInstructor form."/></ListItem>
                                    <ListItem><ListItemText primary="rank" secondary="Required. The instructor's rank which is in the form of a string & taken from the addInstructor form."/></ListItem>
                                    <ListItem><ListItemText primary="email" secondary="Required. The instructor's email which is in the form of a string & taken from the addInstructor form."/></ListItem>
                                    <ListItem><ListItemText primary="department" secondary="Optional. The instructor's department which is in the form of a string & taken from the addInstructor form."/></ListItem>
                              </List>
                              
                              <Typography variant="h6" sx={{textAlign:"left", mt: "2vh", mb:"3vh"}}>Routes Used</Typography>
                              <List>
                                    <ListItem><ListItemText primary="deleteFromInstructorByInstructorID" secondary="Used when a instructor's id is specified. This calls the SQL call to the backend which removes the instructor from the database."/></ListItem>
                                    <ListItem><ListItemText primary="deleteFromInstructorByDetails" secondary="When the instructor's id is not specified, the method uses details (converted into instructor object) or input instructor object. This calls the SQL call to the backend which deletes the instructor from the database."/></ListItem>
                              </List>

                        </CardContent>
                        <CardActions>

                        </CardActions>
                  </Card>

                  <Divider sx={{mt:"5vh"}}></Divider>

                  <Card>
                        <CardContent>
                              <Typography variant="h5" sx={{textAlign:"left", mt: "2vh", mb:"3vh"}}>deleteInstructor</Typography>
                              <Typography variant="body1" sx={{textAlign:"left", mt: "2vh", mb:"3vh"}}>
                                    Post Request. 
                                    Deletes instructors from database.
                              </Typography>

                              <Typography variant="h6" sx={{textAlign:"left", mt: "2vh", mb:"3vh"}}>Inputs</Typography>
                              <Typography variant="body1" sx={{textAlign:"left", mt: "2vh", mb:"3vh"}}>
                                    One of these groups of inputs must be provided or the function will fail:
                                    <ul>
                                          <li>
                                                instructorID: Allowed alone & prioritized</li>
                                          <li>
                                                instructor: Object of instructor which guarantees the four required fields (firstName, lastName, rank, & email) are provided.</li>
                                          <li>
                                                Instructor Details: The four required instructor fields (firstName, lastName, rank, & email) with, optionally, department.
                                                This is transformed into an instructor object for entry into the request. 
                                          </li>
                                    </ul>
                              </Typography>
                              <List>
                                    <ListItem><ListItemText primary="instructorID" secondary="Optional. The instructor's id name which is in the form of an ID & auto-incremented in the backend."/></ListItem>
                                    <ListItem><ListItemText primary="instructor" secondary="Optional. A instructor object from which the other parameters may be pulled. "/></ListItem>
                                    <ListItem><ListItemText primary="firstName" secondary="Optional. The instructor's first name which is in the form of a string."/></ListItem>
                                    <ListItem><ListItemText primary="lastName" secondary="Optional. The instructor's last name which is in the form of a string."/></ListItem>
                                    <ListItem><ListItemText primary="rank" secondary="Optional. The instructor's rank, which is a string."/></ListItem>
                                    <ListItem><ListItemText primary="email" secondary="Optional. The instructor's email which is in the form of a string."/></ListItem>
                                    <ListItem><ListItemText primary="department" secondary="Optional. The instructor's department which is in the form of a string."/></ListItem>
                              </List>
                              
                              <Typography variant="h6" sx={{textAlign:"left", mt: "2vh", mb:"3vh"}}>Routes Used</Typography>
                              <List>
                                    <ListItem><ListItemText primary="deleteFromInstructorByInstructorID" secondary="Used when instructorID is given. The route then searches the database to find the instructor with the given ID and then remove them.."/></ListItem>
                                    <ListItem><ListItemText primary="deleteFromInstructorByDetails" secondary="Used when a instructorID is not given. The route then searches the database to find the instructor with the correct details and remove them."/></ListItem>
                              </List>

                        </CardContent>
                        <CardActions>

                        </CardActions>
                  </Card>

                  <Divider sx={{mt:"5vh"}}></Divider>

                  <Card>
                        <CardContent>
                              <Typography variant="h5" sx={{textAlign:"left", mt: "2vh", mb:"3vh"}}>selectInstructor</Typography>
                              <Typography variant="body1" sx={{textAlign:"left", mt: "2vh", mb:"3vh"}}>
                                    Get Request. 
                                    Selects instructor using provided details. 
                              </Typography>
                              <Typography variant="body1" sx={{textAlign:"left", mt: "2vh", mb:"3vh"}}>
                                    One of these options for inputs must be provided or the function will fail:
                                    <ul>
                                          <li>
                                                Instructor ID
                                          </li>
                                          <li>
                                                firstName, lastName, rank, email, & department 
                                          </li>
                                          <li>
                                                firstName & lastName
                                          </li>
                                          <li>
                                                firstName
                                          </li>
                                          <li>
                                                lastName
                                          </li>
                                          <li>
                                                rank
                                          </li>
                                          <li>
                                                email
                                          </li>
                                          <li>
                                                department
                                          </li>
                                    </ul>
                              </Typography>

                              <Typography variant="h6" sx={{textAlign:"left", mt: "2vh", mb:"3vh"}}>Inputs</Typography>
                              <List>
                                    <ListItem><ListItemText primary="instructorID" secondary="Optional. The instructor's id name which is in the form of an ID & auto-incremented in the backend."/></ListItem>
                                    <ListItem><ListItemText primary="firstName" secondary="Optional. The instructor's first name which is in the form of a string."/></ListItem>
                                    <ListItem><ListItemText primary="lastName" secondary="Optional. The instructor's last name which is in the form of a string."/></ListItem>
                                    <ListItem><ListItemText primary="rank" secondary="Optional. The instructor's rank."/></ListItem>
                                    <ListItem><ListItemText primary="email" secondary="Optional. The instructor's email which is in the form of a string."/></ListItem>
                                    <ListItem><ListItemText primary="department" secondary="Optional. The instructor's department which is in the form of a string."/></ListItem>
                              </List>
                              
                              <Typography variant="h6" sx={{textAlign:"left", mt: "2vh", mb:"3vh"}}>Routes Used</Typography>
                              <List>
                                    <ListItem><ListItemText primary="selectFromInstructorByID" secondary="Used when an instructor's ID is specified. This calls the SQL call to the backend which selects the instructor from the database."/></ListItem>
                                    <ListItem><ListItemText primary="selectFromInstructorByDetailswDepartment" secondary="Used when all an instructor's details are specified (including department). This calls the SQL call to the backend which selects the instructor from the database."/></ListItem>
                                    <ListItem><ListItemText primary="selectInstructorByName" secondary="Used when instructor's first and last names are specified. This calls the SQL to the database to pull all instructors with the matching name."/></ListItem>
                                    <ListItem><ListItemText primary="selectInstructorByFirstName" secondary="Used when only an instructor's first name is specified. Selects all instructors with the given first name."/></ListItem>
                                    <ListItem><ListItemText primary="selectInstructorByLastName" secondary="Used when only the instructor's last name is specified. Selects all instructors with the given last name."/></ListItem>
                                    <ListItem><ListItemText primary="selectFromInstructorByrank" secondary="When only rank is given, selects all instructors of that rank."/></ListItem>
                                    <ListItem><ListItemText primary="selectInstructorByEmail" secondary="When only instructor email is specified, selects instructor by email."/></ListItem>
                                    <ListItem><ListItemText primary="selectInstructorByDepartment" secondary="When only instructor department is specified, selects all instructors in the specified department."/></ListItem>
                              </List>

                        </CardContent>
                        <CardActions>

                        </CardActions>
                  </Card>

                  <Divider sx={{mt:"5vh"}}></Divider>

                  <Card>
                        <CardContent>
                              <Typography variant="h5" sx={{textAlign:"left", mt: "2vh", mb:"3vh"}}>addCourse</Typography>
                              <Typography variant="body1" sx={{textAlign:"left", mt: "2vh", mb:"3vh"}}>
                                    Post Request. 
                                    Inserts courses into the database. 
                                    Calls <Link href="#selectInstructorID">selectInstructorID</Link> if only given details about instructor. 
                                    Note: Either an instructor or the details of an instructor must be provided. 
                              </Typography>

                              <Typography variant="h6" sx={{textAlign:"left", mt: "2vh", mb:"3vh"}}>Inputs</Typography>
                              <List>
                                    <ListItem><ListItemText primary="year" secondary="Required. Number. The year in which the course will be offered."/></ListItem>
                                    <ListItem><ListItemText primary="coursePrefix" secondary="Required. String. The course's prefix as by the type of course being offered."/></ListItem>
                                    <ListItem><ListItemText primary="courseNumber" secondary="Required. Number. The course's number, which must be three digits."/></ListItem>
                                    <ListItem><ListItemText primary='courseSection' secondary="Required. Number. The course's section, which is exactly two digits."/></ListItem>
                                    <ListItem><ListItemText primary='daysOffered' secondary="Required. String. The days the course is offered, which are abbreviated as MWF, TTH, MW, or similar."/></ListItem>
                                    <ListItem><ListItemText primary="timeOffered" secondary="Required. String. The time the course is offered, in the form X:XX[AM] (e.g. 9:00AM)"/></ListItem>
                                    <ListItem><ListItemText primary="creditHours" secondary="Required. Number. The number of credit hours, which must be between 1 & 3."/></ListItem>
                                    <ListItem><ListItemText primary="enrollmentCap" secondary="Required. Number. The maximum number of students who may enroll in the course"/></ListItem>
                                    <ListItem><ListItemText primary="instructor" secondary="Optional. Instructor. Instructor object representing the details of the course's instructor."/></ListItem>
                                    <ListItem><ListItemText primary="firstName" secondary="Optional. String. Course instructor's first name."/></ListItem>
                                    <ListItem><ListItemText primary="lastName" secondary="Optional. String. Course instructor's last name."/></ListItem>
                                    <ListItem><ListItemText primary="rank" secondary="Optional. String. Course instructor's rank."/></ListItem>
                                    <ListItem><ListItemText primary="email" secondary="Optional. String. Course instructor's email. "/></ListItem>
                                    <ListItem><ListItemText primary="department" secondary="Optional. String. Course instructor's department."/></ListItem>
                                    <ListItem><ListItemText primary="courseName" secondary="Optional. String. The course's name (may be used for search if provided)."/></ListItem>
                                    <ListItem><ListItemText primary="room" secondary="Optional. String. The room the course will be taught in."/></ListItem>
                              </List>
                              
                              <Typography variant="h6" sx={{textAlign:"left", mt: "2vh", mb:"3vh"}}>Routes Used</Typography>
                              <List>
                                    <ListItem><ListItemText primary="insertIntoCoursewRoom&Name" secondary="Used when course room & name are specified alongside other details. Calls route to insert course."/></ListItem>
                                    <ListItem><ListItemText primary="insertIntoCoursewRoom" secondary="Used when course room, but not name, is specified. The course is then inserted into the database."/></ListItem>
                                    <ListItem><ListItemText primary="insertIntoCoursewName" secondary="Used when course name, but not room, is specified. The course is then inserted into the database."/></ListItem>
                                    <ListItem><ListItemText primary="insertIntoCoursewoRoom&Name" secondary="Used when course name & room are unspecified. The course is then inserted into the database."/></ListItem>
                              </List>

                        </CardContent>
                        <CardActions>

                        </CardActions>
                  </Card>

                  <Divider sx={{mt:"5vh"}}></Divider>

                  <Card>
                        <CardContent>
                              <Typography variant="h5" sx={{textAlign:"left", mt: "2vh", mb:"3vh"}}>removeCourse</Typography>
                              <Typography variant="body1" sx={{textAlign:"left", mt: "2vh", mb:"3vh"}}>
                                    Post Request. 
                                    Deletes course form database.
                              </Typography>

                              <Typography variant="h6" sx={{textAlign:"left", mt: "2vh", mb:"3vh"}}>Inputs</Typography>
                              <List>
                                    <ListItem><ListItemText primary="courseID" secondary="Required. The course's ID which is used to locate and delete it."/></ListItem>
                              </List>
                              
                              <Typography variant="h6" sx={{textAlign:"left", mt: "2vh", mb:"3vh"}}>Routes Used</Typography>
                              <List>
                                    <ListItem><ListItemText primary="deleteCourseByID" secondary="Deletes course from database using ID to locate course in database."/></ListItem>
                              </List>

                        </CardContent>
                        <CardActions>

                        </CardActions>
                  </Card>

                  <Divider sx={{mt:"5vh"}}></Divider>

                  <Card>
                        <CardContent>
                              <Typography variant="h5" sx={{textAlign:"left", mt: "2vh", mb:"3vh"}}>selectCourse</Typography>
                              <Typography variant="body1" sx={{textAlign:"left", mt: "2vh", mb:"3vh"}}>
                                    Get Request. 
                                    Selects course from database. 
                                    Instructor object, ID, or details must be provided. 
                                    If ID is provided, the database is searched to locate the associated instructor. 
                              </Typography>

                              <Typography variant="h6" sx={{textAlign:"left", mt: "2vh", mb:"3vh"}}>Inputs</Typography>
                              <Typography variant="body1" sx={{textAlign:"left", mt: "2vh", mb:"3vh"}}>
                                    For the function to work correctly, one of the following sets of input must be provided:
                                    <ul>
                                          <li>courseID</li>
                                          <li>courseYear & semester</li>
                                          <li>coursePrefix</li>
                                          <li>courseNumber & courseSection</li>
                                          <li>daysOffered & timeOffered</li>
                                          <li>instructorID</li>
                                          <li>instructor (instructor object)</li>
                                          <li>instructor details</li>
                                          <li>courseName</li>
                                    </ul>
                              </Typography>
                              <List>
                                    <ListItem><ListItemText primary="courseID" secondary="Optional. Number. The course's ID number, which is originally auto-incremented in the database."/></ListItem>
                                    <ListItem><ListItemText primary="semester" secondary="Optional. String. The semester in which the desired course is offered."/></ListItem>
                                    <ListItem><ListItemText primary="year" secondary="Optional. Number. The year in which the desired course is offered."/></ListItem>
                                    <ListItem><ListItemText primary="coursePrefix" secondary="Optional. String. The coursePrefix of the desired course."/></ListItem>
                                    <ListItem><ListItemText primary="courseNumber" secondary="Optional. Number. The courseNumber of the desired course, which is three digits."/></ListItem>
                                    <ListItem><ListItemText primary="courseSection" secondary="Optional. Number. The courseSection of the desired course which is two digits."/></ListItem>
                                    <ListItem><ListItemText primary="daysOffered" secondary="Optional. String. The days the course is offered in the format MWF, TTH, MW, or similar."/></ListItem>
                                    <ListItem><ListItemText primary="timeOffered" secondary="Optional. String. The time the course is offered in the form XX:XX[AM/PM]."/></ListItem>
                                    <ListItem><ListItemText primary="instructor" secondary="Optional. Instructor. The course's instructor as an Instructor object."/></ListItem>
                                    <ListItem><ListItemText primary="firstName" secondary="Optional. String. The course instructor's first name."/></ListItem>
                                    <ListItem><ListItemText primary="lastName" secondary="Optional. String. The course instructor's last name."/></ListItem>
                                    <ListItem><ListItemText primary="rank" secondary="Optional. String. The course instructor's rank."/></ListItem>
                                    <ListItem><ListItemText primary="email" secondary="Optional. String. The course instructor's email."/></ListItem>
                                    <ListItem><ListItemText primary="department" secondary="Optional. String. The course instructor's department."/></ListItem>
                                    <ListItem><ListItemText primary="instructorID" secondary="Optional. Number. The course instructor's ID."/></ListItem>
                                    <ListItem><ListItemText primary="courseName" secondary="Optional. String. The course's name."/></ListItem>
                              </List>
                              
                              <Typography variant="h6" sx={{textAlign:"left", mt: "2vh", mb:"3vh"}}>Routes Used</Typography>
                              <List>
                                    <ListItem><ListItemText primary="selectCourseByID" secondary="Prioritized. Used when CourseID is provided. Calls database to select the course with the provided ID."/></ListItem>
                                    <ListItem><ListItemText primary="selectCourseByYear" secondary="Used when courseYear & semester are provided. Selects all courses offered in given year & semester."/></ListItem>
                                    <ListItem><ListItemText primary="selectCourseByPrefix" secondary="Used when coursePrefix is provided. Selects all courses with a given prefix."/></ListItem>
                                    <ListItem><ListItemText primary="selectCourseByNumber" secondary="Used when courseNumber & courseSection is provided. Selects all courses with a given number & section."/></ListItem>
                                    <ListItem><ListItemText primary="selectCourseByTime" secondary="Used when daysOffered & timeOffered is provided. Selects all courses offered at the specified day/time combination."/></ListItem>
                                    <ListItem><ListItemText primary="selectCourseByInstructor" secondary="Used when InstructorID is provided. Selects all courses taught by given instructor."/></ListItem>
                                    <ListItem><ListItemText primary="selectCourseByName" secondary="Used when courseName is provided. Selects all courses with the given name."/></ListItem>
                              </List>

                        </CardContent>
                        <CardActions>

                        </CardActions>
                  </Card>

                  <Divider sx={{mt:"5vh"}}></Divider>

                  <Card>
                        <CardContent>
                              <Typography variant="h5" sx={{textAlign:"left", mt: "2vh", mb:"3vh"}}>enrollStudent</Typography>
                              <Typography variant="body1" sx={{textAlign:"left", mt: "2vh", mb:"3vh"}}>
                                    Post Request. 
                                    Inserts enrollment into the database by linking studentID & courseID in own table. 
                                    Uses enrollStudent() to check whether student is already enrolled.  
                              </Typography>

                              <Typography variant="h6" sx={{textAlign:"left", mt: "2vh", mb:"3vh"}}>Inputs</Typography>
                              <List>
                                    <ListItem><ListItemText primary="studentID" secondary="Required. Number. The student's ID."/></ListItem>
                                    <ListItem><ListItemText primary="courseID" secondary="Required. Number. The course's ID."/></ListItem>
                              </List>
                              
                              <Typography variant="h6" sx={{textAlign:"left", mt: "2vh", mb:"3vh"}}>Routes Used</Typography>
                              <List>
                                    <ListItem><ListItemText primary="getEnrollments" secondary="Fetches the current number of enrollments in the given course which will be compared with the enrollmentCap once gained."/></ListItem>
                                    <ListItem><ListItemText primary="getCourseEnrollmentCap" secondary="Fetches the given course's enrollment cap for comparison with the number of enrollments."/></ListItem>
                                    <ListItem><ListItemText primary="enrollStudent" secondary="Once it has been confirmed there is space in the course, the student is enrolled by inserting a new record into the Enrollment Table of the database."/></ListItem>
                              </List>

                        </CardContent>
                        <CardActions>

                        </CardActions>
                  </Card>

                  <Divider sx={{mt:"5vh"}}></Divider>

                  <Card>
                        <CardContent>
                              <Typography variant="h5" sx={{textAlign:"left", mt: "2vh", mb:"3vh"}}>dropCourse</Typography>
                              <Typography variant="body1" sx={{textAlign:"left", mt: "2vh", mb:"3vh"}}>
                                    Post Request. 
                                    Removes enrollment from the table by deleting linked record of student & enrollment. 
                                    Uses enrollStudent to ensure student is enrolled before removing them.
                              </Typography>

                              <Typography variant="h6" sx={{textAlign:"left", mt: "2vh", mb:"3vh"}}>Inputs</Typography>
                              <List>
                                    <ListItem><ListItemText primary="studentID" secondary="Required. Number. The student's ID."/></ListItem>
                                    <ListItem><ListItemText primary="courseID" secondary="Required. Number. The course's ID."/></ListItem>
                              </List>
                              
                              <Typography variant="h6" sx={{textAlign:"left", mt: "2vh", mb:"3vh"}}>Routes Used</Typography>
                              <List>
                                    <ListItem><ListItemText primary="dropCourse" secondary="Deletes corresponding enrollment from the table."/></ListItem>
                              </List>

                        </CardContent>
                        <CardActions>

                        </CardActions>
                  </Card>

                  <Divider sx={{mt:"5vh"}}></Divider>


                  <Card>
                        <CardContent>
                              <Typography variant="h5" sx={{textAlign:"left", mt: "2vh", mb:"3vh"}}>selectEnrollment</Typography>
                              <Typography variant="body1" sx={{textAlign:"left", mt: "2vh", mb:"3vh"}}>
                                    Get Request. 
                                    Selects enrollment based on studentID and courseID. 
                                    Primarily used as helper function for other functions. 
                              </Typography>

                              <Typography variant="h6" sx={{textAlign:"left", mt: "2vh", mb:"3vh"}}>Inputs</Typography>
                              <List>
                                    <ListItem><ListItemText primary="studentID" secondary="Required. Number. The student's ID."/></ListItem>
                                    <ListItem><ListItemText primary="courseID" secondary="Required. Number. The course's ID."/></ListItem>
                              </List>
                              
                              <Typography variant="h6" sx={{textAlign:"left", mt: "2vh", mb:"3vh"}}>Routes Used</Typography>
                              <List>
                                    <ListItem><ListItemText primary="checkEnrollment" secondary="Selects from enrollment based on studentID & courseID to check whether student is enrolled in course."/></ListItem>
                              </List>

                        </CardContent>
                        <CardActions>

                        </CardActions>
                  </Card>

                  <Divider sx={{mt:"5vh"}}></Divider>

                  <Card>
                        <CardContent>
                              <Typography variant="h5" sx={{textAlign:"left", mt: "2vh", mb:"3vh"}}>selectStudentID</Typography>
                              <Typography variant="body1" sx={{textAlign:"left", mt: "2vh", mb:"3vh"}}>
                                    Get Request. 
                                    Selects studentID using provided details. 
                              </Typography>

                              <Typography variant="h6" sx={{textAlign:"left", mt: "2vh", mb:"3vh"}}>Inputs</Typography>
                              <Typography variant="body2">Note: either an student or all required fields in the student table must be provided; no selection will be made with details which may be shared.</Typography>
                              <List>
                                    <ListItem><ListItemText primary="student" secondary="Optional. String. Student object containing required details."/></ListItem>
                                    <ListItem><ListItemText primary="firstName" secondary="Optional. String. Student's first name."/></ListItem>
                                    <ListItem><ListItemText primary="lastName" secondary="Optional. String. Student's last name."/></ListItem>
                                    <ListItem><ListItemText primary="major" secondary="Optional. String. Student's major (optional in student object)."/></ListItem>
                                    <ListItem><ListItemText primary="classRank" secondary="Optional. String. Student's class rank / class year (terms used interchangeably in documentation)."/></ListItem>
                                    <ListItem><ListItemText primary="email" secondary="Optional. String. Student's email."/></ListItem>
                              </List>
                              
                              <Typography variant="h6" sx={{textAlign:"left", mt: "2vh", mb:"3vh"}}>Routes Used</Typography>
                              <List>
                                    <ListItem><ListItemText primary="selectStudentIDByDetailswMajor" secondary="Used when a student's major is specified. Selects studentID of student with corresponding details."/></ListItem>
                                    <ListItem><ListItemText primary="selectStudentIDByDetails" secondary="Used when a student's major is not specified. Selects studentID of student with corresponding details."/></ListItem>
                              </List>

                        </CardContent>
                        <CardActions>

                        </CardActions>
                  </Card>

                  <Divider sx={{mt:"5vh"}}></Divider>

                  <Card>
                        <CardContent>
                              <Typography variant="h5" sx={{textAlign:"left", mt: "2vh", mb:"3vh"}}>selectInstructorID</Typography>
                              <Typography variant="body1" sx={{textAlign:"left", mt: "2vh", mb:"3vh"}}>
                                    Get Request. 
                                    Selects instructorID using provided details. 
                              </Typography>

                              <Typography variant="h6" sx={{textAlign:"left", mt: "2vh", mb:"3vh"}}>Inputs</Typography>
                              <Typography variant="body2">Note: either an instructor or all required fields in the instructor table must be provided; no selection will be made with details which may be shared.</Typography>
                              <List>
                                    <ListItem><ListItemText primary="instructor" secondary="Optional. String. Instructor object containing required details."/></ListItem>
                                    <ListItem><ListItemText primary="firstName" secondary="Optional. String. Instructor's first name."/></ListItem>
                                    <ListItem><ListItemText primary="lastName" secondary="Optional. String. Instructor's last name."/></ListItem>
                                    <ListItem><ListItemText primary="department" secondary="Optional. String. Instructor's department (optional in student object)."/></ListItem>
                                    <ListItem><ListItemText primary="rank" secondary="Optional. String. Instructor's rank."/></ListItem>
                                    <ListItem><ListItemText primary="email" secondary="Optional. String. Instructor's email."/></ListItem>
                              </List>
                              
                              <Typography variant="h6" sx={{textAlign:"left", mt: "2vh", mb:"3vh"}}>Routes Used</Typography>
                              <List>
                                    <ListItem><ListItemText primary="selectInstructorIDByDetailswDepartment" secondary="Used when a instructor's department is specified. Selects instructorID of instructor with corresponding details."/></ListItem>
                                    <ListItem><ListItemText primary="selectStudentIDByDetails" secondary="Used when a instructor's department is not specified. Selects instructorID of instructor with corresponding details."/></ListItem>
                              </List>

                        </CardContent>
                        <CardActions>

                        </CardActions>
                  </Card>

                  <Divider sx={{mt:"5vh"}}></Divider>

                  <Card>
                        <CardContent>
                              <Typography variant="h5" sx={{textAlign:"left", mt: "2vh", mb:"3vh"}}>selectCourseID</Typography>
                              <Typography variant="body1" sx={{textAlign:"left", mt: "2vh", mb:"3vh"}}>
                                    Get Request. 
                                    Selects courseID of corresponding course. 
                              </Typography>

                              <Typography variant="h6" sx={{textAlign:"left", mt: "2vh", mb:"3vh"}}>Inputs</Typography>
                              <Typography variant="body1">Note: Either instructor or instructorID must be provided alongside the course to properly select.</Typography>
                              <List>
                                    <ListItem><ListItemText primary="course" secondary="Required. Course. Course object containing required details."/></ListItem>
                                    <ListItem><ListItemText primary="instructor" secondary="Optional. Instructor. Instructor object containing required details."/></ListItem>
                                    <ListItem><ListItemText primary="instructorID" secondary="Optional. Number. Course instructor's ID."/></ListItem>
                              </List>
                              
                              <Typography variant="h6" sx={{textAlign:"left", mt: "2vh", mb:"3vh"}}>Routes Used</Typography>
                              <List>
                                    <ListItem><ListItemText primary="selectCourseIDByDetails" secondary="Uses provided details to select ID of corresponding course."/></ListItem>
                              </List>

                        </CardContent>
                        <CardActions>

                        </CardActions>
                  </Card>

                  <Typography variant="h4" sx={{textAlign:"left", mt: "2vh", mb:"3vh"}}>Back End Routes</Typography>

                  <List>
                        <ListItem><ListItemText primary="insertStudentwMajor" secondary="Inserts student into Student table with the properties firstName, lastName, classYear, email, & major."/></ListItem>
                        <ListItem><ListItemText primary="insertStudentwoMajor" secondary="Inserts student into Student table with the properties firstName, lastName, classYear, & email."/></ListItem>
                        <ListItem><ListItemText primary="selectStudentIDByDetailswMajor" secondary="Selects studentID from Student table using firstName, lastName, classYear, email, & major. Returns studentID as JSON."/></ListItem>
                        <ListItem><ListItemText primary="selectStudentIDByDetails" secondary="Selects studentID from Student table using firstName, lastName, classYear, & email. Returns studentID as JSON."/></ListItem>
                        <ListItem><ListItemText primary="deleteFromStudentByDetails" secondary="Deletes student with the properties firstName, lastName, classYear, email, & major from Student table."/></ListItem>
                        <ListItem><ListItemText primary="deleteFromStudentbyStudentID" secondary="Deletes student with specified studentID from Student table."/></ListItem>
                        <ListItem><ListItemText primary="selectFromStudentByDetailswMajor" secondary="Selects student from Student table using firstName, lastName, classYear, email, & major. Returns student as JSON."/></ListItem>
                        <ListItem><ListItemText primary="selectFromStudentByDetails" secondary="Selects student from Student table using firstName, lastName, classYear, & email. Returns student as JSON."/></ListItem>
                        <ListItem><ListItemText primary="selectFromStudentByFirstName" secondary="Selects students from Student table using firstName. Returns students as JSON."/></ListItem>
                        <ListItem><ListItemText primary="selectFromStudentByLastName" secondary="Selects students from Student table using lastName. Returns students as JSON."/></ListItem>
                        <ListItem><ListItemText primary="selectStudentByName" secondary="Selects students from Student table using firstName & lastName. Returns students as JSON."/></ListItem>
                        <ListItem><ListItemText primary="selectFromStudentByClassYear" secondary="Selects students from Student table using classYear (classRank). Returns students as JSON."/></ListItem>
                        <ListItem><ListItemText primary="selectFromStudentByEmail" secondary="Selects student from Student table using email. Returns student as JSON."/></ListItem>
                        <ListItem><ListItemText primary="selectFromStudentByMajor" secondary="Selects students from Student table using major. Returns students as JSON."/></ListItem>
                        <ListItem><ListItemText primary="selectFromStudentByID" secondary="Selects student from Student table using studentID. Returns student as JSON."/></ListItem>
                        <ListItem><ListItemText primary="insertIntoInstructorwDepartment" secondary="Inserts instructor into Instructor table with the properties firstName, lastName, rank, email, & department."/></ListItem>
                        <ListItem><ListItemText primary="insertIntoInstructorwoDepartment" secondary="Inserts instructor into Instructor table with the properties firstName, lastName, rank, & email."/></ListItem>
                        <ListItem><ListItemText primary="deleteFromInstructorByDetails" secondary="Deletes from Instructor table using properties firstName, lastName, rank, email, & department."/></ListItem>
                        <ListItem><ListItemText primary="deleteFromInstructorByInstructorID" secondary="Deletes from Instructor table using instructorID."/></ListItem>
                        <ListItem><ListItemText primary="selectFromInstructorByDetailswDepartment" secondary="Selects instructor from Instructor table using firstName, lastName, rank, email, & department. Returns instructor as JSON."/></ListItem>
                        <ListItem><ListItemText primary="selectFromInstructorByDetailswoDepartment" secondary="Selects instructor from Instructor table using firstName, lastName, rank, & email. Returns instructor as JSON."/></ListItem>
                        <ListItem><ListItemText primary="selectInstructorIDByDetailswDepartment" secondary="Selects instructorID from Instructor table using firstName, lastName, rank, email, & department. Returns instructor as JSON."/></ListItem>
                        <ListItem><ListItemText primary="selectInstructorIDByDetailswoDepartment" secondary="Selects instructorID from Instructor table using firstName, lastName, rank, & email. Returns instructor as JSON."/></ListItem>
                        <ListItem><ListItemText primary="selectFromInstructorByFirstName" secondary="Selects instructors from Instructor table using firstName. Returns instructors as JSON."/></ListItem>
                        <ListItem><ListItemText primary="selectFromInstructorByLastName" secondary="Selects instructors from Instructor table using lastName. Returns instructors as JSON."/></ListItem>
                        <ListItem><ListItemText primary="selectInstructorByName" secondary="Selects instructors from Instructor table using firstName & lastName. Returns instructors as JSON."/></ListItem>
                        <ListItem><ListItemText primary="selectFromInstructorByInstructorRank" secondary="Selects instructors from Instructor table using rank. Returns instructors as JSON."/></ListItem>
                        <ListItem><ListItemText primary="selectInstructorByEmail" secondary="Selects instructor from Instructor table using email. Returns instructor as JSON."/></ListItem>
                        <ListItem><ListItemText primary="selectInstructorByDepartment" secondary="Selects instructors from Instructor table using department. Returns instructors as JSON."/></ListItem>
                        <ListItem><ListItemText primary="selectFromInstructorByID" secondary="Selects instructor from Instructor table using instructorID. Returns instructor as JSON."/></ListItem>
                        <ListItem><ListItemText primary="insertIntoCoursewRoom&Name" secondary="Inserts into Course table with the properties semester, year, coursePrefix, courseNumber, courseSection, daysOffered, timeOffered, creditHours, instructorID, enrollmentCap, courseName, & room."/></ListItem>
                        <ListItem><ListItemText primary="insertIntoCoursewName" secondary="Inserts into Course table with the properties semester, year, coursePrefix, courseNumber, courseSection, daysOffered, timeOffered, creditHours, instructorID, enrollmentCap, & courseName."/></ListItem>
                        <ListItem><ListItemText primary="insertIntoCoursewRoom" secondary="Inserts into Course table with the properties semester, year, coursePrefix, courseNumber, courseSection, daysOffered, timeOffered, creditHours, instructorID, enrollmentCap, & room."/></ListItem>
                        <ListItem><ListItemText primary="insertIntoCoursewoRoom&Name" secondary="Inserts into Course table with the properties semester, year, coursePrefix, courseNumber, courseSection, daysOffered, timeOffered, creditHours, instructorID, & enrollmentCap."/></ListItem>
                        <ListItem><ListItemText primary="selectCourseIDByDetails" secondary="Selects courseID from Course table using semester, year, coursePrefix, courseNumber, courseSection, daysOffered, timeOffered, creditHours, instructorID, & enrollmentCap. Returns course as JSON."/></ListItem>
                        <ListItem><ListItemText primary="deleteCourseByID" secondary="Deletes from Course table by courseID."/></ListItem>
                        <ListItem><ListItemText primary="selectCourseByID" secondary="Selects course from Course table by courseID. Returns course as JSON."/></ListItem>
                        <ListItem><ListItemText primary="selectCourseByYear" secondary="Selects courses from Course table by semester & year. Returns courses as JSON."/></ListItem>
                        <ListItem><ListItemText primary="selectCourseByPrefix" secondary="Selects courses from Course table by coursePrefix. Returns courses as JSON."/></ListItem>
                        <ListItem><ListItemText primary="selectCourseByNumber" secondary="Selects courses from Course table by courseNumber & courseSection. Returns courses as JSON."/></ListItem>
                        <ListItem><ListItemText primary="selectCourseByTime" secondary="Selects courses from Course table by daysOffered & timeOffered. Returns courses as JSON."/></ListItem>
                        <ListItem><ListItemText primary="selectCourseByInstructor" secondary="Selects courses from Course table by instructor. Returns courses as JSON."/></ListItem>
                        <ListItem><ListItemText primary="selectCourseByName" secondary="Selects courses from Course table by courseName. Returns courses as JSON."/></ListItem>
                        <ListItem><ListItemText primary="getCourseEnrollmentCap" secondary="Selects course's enrollmentCap by courseID. Returns enrollmentCap as JSON."/></ListItem>
                        <ListItem><ListItemText primary="enrollStudent" secondary="Inserts enrollment into Enrollment using studentID & courseID."/></ListItem>
                        <ListItem><ListItemText primary="getEnrollments" secondary="Counts the number of enrollments in Enrollment using studentID & courseID. Returns count as JSON."/></ListItem>
                        <ListItem><ListItemText primary="checkEnrollment" secondary="Selects enrollment from Enrollment using studentID & courseID. Returns enrollment as JSON."/></ListItem>
                        <ListItem><ListItemText primary="dropCourse" secondary="Deletes from Enrollment using studentID & courseID."/></ListItem>
                  </List>

            </>
      )
}