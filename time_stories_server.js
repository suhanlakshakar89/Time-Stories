const https = require('https');
const http = require('http');

function fetchTimeHomepage(callback) {
  https.get('https://time.com', (res) => {
    let data = '';
    res.on('data', (chunk) => { data += chunk; });
    res.on('end', () => callback(data));
  }).on('error', (err) => {
    console.error('Error fetching Time homepage:', err);
    callback(null);
  });
}

// Extract latest stories from HTML
function extractStories(html) {
  let stories = [];
  let h3Index = 0;

  while (stories.length < 6) {
    h3Index = html.indexOf('<h3', h3Index);
    if (h3Index === -1) break;

    let hrefIndex = html.indexOf('href="', h3Index);
    if (hrefIndex === -1) {
      h3Index += 4;
      continue;
    }

    let hrefEnd = html.indexOf('"', hrefIndex + 6);
    let link = html.substring(hrefIndex + 6, hrefEnd);

    let spanIndex = html.indexOf('<span', hrefEnd);
    if (spanIndex === -1) {
      h3Index = hrefEnd;
      continue;
    }

    let spanClose = html.indexOf('>', spanIndex);
    let spanEnd = html.indexOf('</span>', spanClose);
    let title = html.substring(spanClose + 1, spanEnd).replace(/\s+/g, ' ').trim();

    if (title.length > 0 && link.startsWith('https://time.com')) {
      stories.push({ title, link });
    }

    h3Index = spanEnd;
  }

  return stories;
}

http.createServer((req, res) => {
  if (req.url === '/' || req.url === '/home') {
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end('<h1>Welcome! Use <a href="/getTimeStories">/getTimeStories</a> to fetch latest Time stories.</h1>');
  } 
  else if (req.url === '/getTimeStories') {
    fetchTimeHomepage((html) => {
      if (!html) {
        res.writeHead(500, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Failed to fetch Time homepage' }));
        return;
      }
      let stories = extractStories(html);
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(stories));
    });
  } 
  else {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('Not found');
  }
}).listen(8080, () => {
  console.log('Server running at http://localhost:8080/');
});
