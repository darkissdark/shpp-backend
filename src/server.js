import express from 'express';
import { readFileSync, writeFileSync, existsSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const COUNTERS_FILE = join(__dirname, '..', 'counters.json');

const app = express();
const PORT = process.env.PORT || 8001;

/**
 * Load counters from file or return empty object
 * @returns {Object<string, number>}
 */
function loadCounters() {
  if (!existsSync(COUNTERS_FILE)) {
    return {};
  }
  try {
    const data = readFileSync(COUNTERS_FILE, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error loading counters:', error.message);
    return {};
  }
}

/**
 * Save counters to file
 * @param {Object<string, number>} counters
 */
function saveCounters(counters) {
  try {
    writeFileSync(COUNTERS_FILE, JSON.stringify(counters, null, 2), 'utf-8');
  } catch (error) {
    console.error('Error saving counters:', error.message);
  }
}

/**
 * Get current visit count for a URL path
 * @param {string} path
 * @returns {number}
 */
function getVisitCount(path) {
  const counters = loadCounters();
  return counters[path] || 0;
}

/**
 * Increment visit count for a URL path
 * @param {string} path
 * @returns {number}
 */
function incrementVisitCount(path) {
  const counters = loadCounters();
  counters[path] = (counters[path] || 0) + 1;
  saveCounters(counters);
  return counters[path];
}

/**
 * Create HTML response with visit count
 * @param {string} path
 * @param {number} count
 * @returns {string}
 */
function createHTML(path, count) {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Visit Counter - ${path}</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            display: flex;
            justify-content: center;
            align-items: center;
            min-height: 100vh;
            margin: 0;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        }
        .container {
            text-align: center;
            background: white;
            padding: 40px;
            border-radius: 10px;
            box-shadow: 0 10px 40px rgba(0,0,0,0.2);
        }
        h1 {
            color: #333;
            margin-bottom: 20px;
        }
        .path {
            color: #666;
            font-size: 18px;
            margin-bottom: 30px;
        }
        .count {
            font-size: 72px;
            font-weight: bold;
            color: #667eea;
            margin: 20px 0;
        }
        .description {
            color: #999;
            font-size: 14px;
            margin-top: 20px;
        }
    </style>
</head>
<body>
    <div class="container">
        <h1>Visit Counter</h1>
        <div class="path">Path: <strong>${path}</strong></div>
        <div class="count">${count}</div>
        <div class="description">This page has been visited ${count} time${count !== 1 ? 's' : ''}</div>
    </div>
</body>
</html>
  `.trim();
}

/**
 * Create HTML response for sum calculation
 * @param {number} a
 * @param {number} b
 * @param {number} sum
 * @returns {string}
 */
function createSumHTML(a, b, sum) {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Sum Calculator</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            display: flex;
            justify-content: center;
            align-items: center;
            min-height: 100vh;
            margin: 0;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        }
        .container {
            text-align: center;
            background: white;
            padding: 40px;
            border-radius: 10px;
            box-shadow: 0 10px 40px rgba(0,0,0,0.2);
        }
        h1 {
            color: #333;
            margin-bottom: 30px;
        }
        .formula {
            color: #666;
            font-size: 24px;
            margin-bottom: 20px;
        }
        .result {
            font-size: 72px;
            font-weight: bold;
            color: #667eea;
            margin: 20px 0;
        }
        .example {
            color: #999;
            font-size: 14px;
            margin-top: 20px;
        }
    </style>
</head>
<body>
    <div class="container">
        <h1>Sum Calculator</h1>
        <div class="formula">${a} + ${b} =</div>
        <div class="result">${sum}</div>
        <div class="example">Try: /sum?a=5&b=10</div>
    </div>
</body>
</html>
  `.trim();
}

/**
 * Route: Sum calculator
 * Example: /sum?a=1&b=2
 */
app.get('/sum', (req, res) => {
  const a = parseFloat(req.query.a) || 0;
  const b = parseFloat(req.query.b) || 0;
  const sum = a + b;

  res.status(200).send(createSumHTML(a, b, sum));
});

/**
 * Route: Visit counter for any path
 * Example: /hello, /world, /any-path
 */
app.get('*', (req, res) => {
  const path = req.path;

  // Get current count before incrementing (to show the count that was before this visit)
  const currentCount = getVisitCount(path);

  // Increment counter for this path
  incrementVisitCount(path);

  // Send response
  res.status(200).send(createHTML(path, currentCount));
});

/**
 * Start server
 */
const server = app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
  console.log(`Visit counter: http://localhost:${PORT}/hello`);
  console.log(`Sum calculator: http://localhost:${PORT}/sum?a=1&b=2`);
});

// Handle server errors
server.on('error', (error) => {
  if (error.code === 'EADDRINUSE') {
    console.error(`Port ${PORT} is already in use. Please use a different port.`);
  } else {
    console.error('Server error:', error);
  }
  process.exit(1);
});

// Graceful shutdown
process.on('SIGINT', () => {
  console.log('\nShutting down server...');
  server.close(() => {
    console.log('Server closed');
    process.exit(0);
  });
});
