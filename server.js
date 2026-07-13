const http = require('http');

const PORT = 5000;

const nav = `
  <nav>
    <a href="/">Home</a> | 
    <a href="/about">About</a> | 
    <a href="/contact">Contact</a>
  </nav>
`;

const homePage = `
  <html>
    <head><title>Home</title></head>
    <body>
      <h1>Home Page</h1>
      <p>Welcome to home page</p>
      ${nav}
    </body>
  </html>
`;

const aboutPage = `
  <html>
    <head><title>About</title></head>
    <body>
      <h1>About Page</h1>
      <p>Our server project</p>
      ${nav}
    </body>
  </html>
`;

const contactPage = `
  <html>
    <head><title>Contact</title></head>
    <body>
      <h1>Contact Page</h1>
      <p>fahiis@gmail.com</p>
      ${nav}
    </body>
  </html>
`;

const notFoundPage = `
  <html>
    <head><title>404 Not Found</title></head>
    <body>
      <h1>404 - Page Not Found</h1>
      <p>Page is not avilable</p>
      ${nav}
    </body>
  </html>
`;

const server = http.createServer((req, res) => {
  if (req.url === '/') {
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end(homePage);
  } else if (req.url === '/about') {
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end(aboutPage);
  } else if (req.url === '/contact') {
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end(contactPage);
  } else {
    res.writeHead(404, { 'Content-Type': 'text/html' });
    res.end(notFoundPage);
  }
});

server.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});