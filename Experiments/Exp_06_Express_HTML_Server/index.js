import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 8000;

function sendHtmlPage(res, fileName) {
  const filePath = path.join(__dirname, 'pages', fileName);
  fs.readFile(filePath, 'utf8', (err, data) => {
    if (err) {
      res.status(500).send('Error reading the file');
      return;
    }
    res.send(data);
  });
}

app.get(['/', '/home'], (req, res) => {
  sendHtmlPage(res, 'home.html');
});

app.get('/about', (req, res) => {
  sendHtmlPage(res, 'about.html');
});

app.get('/contact', (req, res) => {
  sendHtmlPage(res, 'contact.html');
});

app.use((req, res) => {
  res.status(404).send('<h1>404 - Page Not Found</h1><p><a href="/">Go back to Home</a></p>');
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
