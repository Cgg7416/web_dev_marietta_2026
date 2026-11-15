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

// Calls
export function insertIntoStudent(student : Student) {
      app.get(/\/api\/insertStudent/, (req, res) => {
            if (student.major != " ") {
                  db.all(
                        `INSERT INTO Student (StudentID, StudentFirstName, StudentLastName, ClassYear, StudentEmail, StudentMajor) VALUES(?,?,?,?,?)`,
                        [student.firstName,student.lastName,student.classYear,student.email,student.major],
                        (err, rows) => {
                        res.json(rows);
                        }
                  )
            } else {
                  db.all(
                  `INSERT INTO Student (StudentID, StudentFirstName, StudentLastName, ClassYear, StudentEmail) VALUES(?,?,?,?)`,
                  [student.firstName,student.lastName,student.classYear,student.email],
                  (err, rows) => {
                  res.json(rows);
                  }
                  )
            }
      })
}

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

