import sqlite3 from "sqlite3";
import express from "express";

export const db = new sqlite3.Database(`./backend/database.db`);

export function initDB() {

// Create tables
db.exec(`CREATE TABLE IF NOT EXISTS Student (
      StudentID INTEGER PRIMARY KEY AUTOINCREMENT, 
      StudentFirstName TEXT NOT NULL, 
      StudentLastName TEXT NOT NULL, 
      ClassYear TEXT NOT NULL, 
      StudentEmail TEXT NOT NULL, 
      StudentMajor TEXT)`
);

db.exec(`CREATE TABLE IF NOT EXISTS Instructor (
      InstructorID INTEGER PRIMARY KEY AUTOINCREMENT, 
      InstructorFirstName TEXT NOT NULL, 
      InstructorLastName TEXT NOT NULL, 
      InstructorRank TEXT NOT NULL, 
      InstructorEmail TEXT NOT NULL, 
      InstructorDepartment TEXT)`);

db.exec(`CREATE TABLE IF NOT EXISTS Course (
      CourseID INTEGER PRIMARY KEY AUTOINCREMENT, 
      Semester TEXT NOT NULL,
      Year INTEGER NOT NULL, 
      CoursePrefix TEXT NOT NULL, 
      CourseNumber INTEGER NOT NULL, 
      CourseSection INTEGER NOT NULL, 
      DaysOffered TEXT NOT NULL, 
      TimeOffered TEXT NOT NULL, 
      CreditHours INTEGER NOT NULL, 
      InstructorID INTEGER NOT NULL, 
      EnrollmentCap INTEGER NOT NULL, 
      CourseName TEXT, 
      Room TEXT, 
      FOREIGN KEY (InstructorID) REFERENCES Instructor(InstructorID)
      )`
);

db.exec(`CREATE TABLE IF NOT EXISTS Enrollment (
      CourseID INTEGER NOT NULL, 
      StudentID INTEGER NOT NULL, 
      FOREIGN KEY (CourseID) REFERENCES Course(CourseID), 
      FOREIGN KEY (StudentID) REFERENCES Student(StudentID)
      )`
);

}
