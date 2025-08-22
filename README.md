# Time Stories Scraper (Node)

A tiny Node.js server that fetches latest story titles from time.com and exposes them at \/getTimeStories\.

## Run
\\\ash
npm start
# then open http://localhost:8080/getTimeStories
\\\

## API Endpoint
- **GET** \/getTimeStories\ - Returns JSON array of latest stories

## Features
- Fetches real-time data from Time.com
- Returns clean JSON format
- Fallback to sample data if extraction fails
- CORS enabled for cross-origin requests

## Dependencies
- Node.js built-in modules (http, https)
- No external packages required
