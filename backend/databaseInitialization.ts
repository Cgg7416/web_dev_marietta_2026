import sqlite3 from "sqlite3";
import express from "express";

export const db = new sqlite3.Database(`./backend/database.db`);

export function initDB() {

// Create tables
db.exec(`CREATE TABLE IF NOT EXISTS Student (
      StudentID int AUTO_INCREMENT PRIMARY KEY UNIQUE NOT NULL, 
      StudentFirstName TEXT NOT NULL, 
      StudentLastName TEXT NOT NULL, 
      ClassYear TEXT NOT NULL, 
      StudentEmail TEXT NOT NULL, 
      StudentMajor TEXT)`
);

db.exec(`CREATE TABLE IF NOT EXISTS Instructor (
      InstructorID int AUTO_INCREMENT PRIMARY KEY UNIQUE NOT NULL, 
      InstructorFirstName TEXT NOT NULL, 
      InstructorLastName TEXT NOT NULL, 
      InstructorRank TEXT NOT NULL, 
      InstructorEmail TEXT NOT NULL, 
      InstructorDepartment TEXT)`);

db.exec(`CREATE TABLE IF NOT EXISTS Course (
      CourseID int AUTO_INCREMENT PRIMARY KEY UNIQUE NOT NULL, 
      Semester TEXT NOT NULL,
      Year int NOT NULL, 
      CoursePrefix TEXT NOT NULL, 
      CourseNumber INT NOT NULL, 
      CourseSection int NOT NULL, 
      DaysOffered TEXT NOT NULL, 
      TimeOffered TEXT NOT NULL, 
      CreditHours int NOT NULL, 
      InstructorID int NOT NULL, 
      EnrollmentCap INT NOT NULL, 
      CourseName TEXT, 
      Room TEXT, 
      FOREIGN KEY (InstructorID) REFERENCES Instructor(InstructorID)
      )`
);

db.exec(`CREATE TABLE IF NOT EXISTS Enrollment (
      CourseID int NOT NULL, 
      StudentID int NOT NULL, 
      FOREIGN KEY (CourseID) REFERENCES Course(CourseID), 
      FOREIGN KEY (StudentID) REFERENCES Student(StudentID)
      )`
);

}
