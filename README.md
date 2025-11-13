# SHP Backend

The project implements a class hierarchy using prototype-based inheritance, validation utilities, search and sort functionality, and CSV data processing.

## Features

- **Product Management**: Abstract product class with specialized classes for Clothes and Electronics
- **Validation Utilities**: Email, phone, and password validation using regular expressions
- **Search & Sort**: Product search by name/description and sorting by various criteria
- **Rating System**: Product reviews with average rating calculation
- **CSV Processing**: City data processing with text replacement functionality
- **Express Server**: HTTP server built with Express.js
- **Visit Counter**: Visit counter for each URL path (persists data to file)
- **Sum Calculator**: Query string parameter calculator (e.g., `/sum?a=1&b=2`)

## Project Structure

```
src/
├── constants/
│   └── product.js          # Default sizes and rating keys
├── models/
│   ├── AbstractProduct.js  # Abstract base class for products
│   ├── Clothes.js          # Clothing products class
│   ├── Electronics.js      # Electronics products class
│   ├── Product.js          # Product exports
│   └── Review.js           # Review model
├── utils/
│   ├── csvToObject.js      # CSV data processing utility
│   ├── ratings.js          # Rating calculation utility
│   ├── search.js           # Product search utility
│   ├── sort.js             # Product sorting utility
│   └── validator.js        # Field validation utilities
├── server.js               # Visit counter HTTP server
├── test.js                 # Product classes tests
├── test-csv.js             # CSV processing tests
└── test-validator.js       # Validation utilities tests
```

## Installation

This project uses Node.js (ES modules) and Express.js framework.

```bash
# Clone the repository
git clone <repository-url>
cd shpp-backend

# Install dependencies
npm install

# Run tests
npm test
npm run test-csv
npm run test-validator

# Start Express server
npm start
# or
node src/server.js
```

## Usage

### Product Classes

#### AbstractProduct

Abstract base class that cannot be instantiated directly. Provides common properties and methods for all products.

**Properties:**

- `id` - Unique product key
- `name` - Product name
- `description` - Short description
- `price` - Product price
- `brand` - Product brand
- `quantity` - Quantity in stock
- `date` - Creation date
- `reviews` - Array of reviews
- `images` - Array of image URLs

**Methods:**

- `getFullInformation()` - Returns a string with all product properties
- `getPriceForQuantity(quantity)` - Returns formatted price for specified quantity (e.g., "$12.40")
- `access(property, value)` - Universal getter/setter for any property
- `getReviewByID(reviewId)` - Find review by ID
- `getImage(param)` - Get image by index or name
- `addReview(review)` - Add a review
- `deleteReview(reviewId)` - Delete review by ID
- `getAverageRating()` - Calculate average rating from reviews

#### Clothes

Extends `AbstractProduct` with clothing-specific properties.

**Additional Properties:**

- `type` - Clothing type
- `material` - Material (string)
- `color` - Color (string)
- `sizes` - Available sizes array
- `activeSize` - Currently selected size

**Additional Methods:**

- `getType()` / `setType(type)`
- `getMaterial()` / `setMaterial(material)`
- `getColor()` / `setColor(color)`
- `getSizes()` / `setSizes(sizes)`
- `getActiveSize()` / `setActiveSize(activeSize)`
- `addSize(size)` - Add a size if it exists in DEFAULT_SIZES
- `deleteSize(key)` - Delete size by value or index

**Example:**

```javascript
import { Clothes } from './models/Product.js';
import { Review } from './models/Review.js';

const review = new Review('rev1', 'John', new Date(), 'Great product!', {
  service: 5,
  price: 4,
  value: 5,
  quality: 5,
});

const clothes = new Clothes(
  'prod1',
  'Classic T-Shirt',
  'Comfortable cotton t-shirt',
  299.99,
  'BrandX',
  ['S', 'M', 'L'],
  'M',
  10,
  new Date(),
  [review],
  ['image1.jpg'],
  't-shirt',
  'Cotton',
  'White'
);

console.log(clothes.getName()); // "Classic T-Shirt"
console.log(clothes.getPriceForQuantity(3)); // "$899.97"
console.log(clothes.getFullInformation());
```

#### Electronics

Extends `AbstractProduct` with electronics-specific properties.

**Additional Properties:**

- `type` - Electronics type
- `warranty` - Warranty period in months (number)
- `power` - Power consumption in watts (number)

**Additional Methods:**

- `getType()` / `setType(type)`
- `getWarranty()` / `setWarranty(warranty)`
- `getPower()` / `setPower(power)`

**Example:**

```javascript
import { Electronics } from './models/Product.js';

const electronics = new Electronics(
  'prod4',
  'TurboClean Vacuum',
  'Powerful home vacuum',
  4999.99,
  'CleanHome',
  4,
  new Date(),
  [],
  ['vacuum.jpg'],
  'vacuum',
  24, // warranty in months
  1800 // power in watts
);

console.log(electronics.getWarranty()); // 24
console.log(electronics.getPower()); // 1800
```

### Validation Utilities

The `Validator` object provides validation methods for common fields.

#### validateEmail(email)

Validates email address format:

- First part: 2-20 chars, starts with letter/digit, can contain letters, digits, ., -, +
- Second part: 1-15 chars, letters, digits, .!$%&'\*+/=?^\_-
- End: 1-5 letters (TLD)

```javascript
const Validator = require('./utils/validator.js');

Validator.validateEmail('user@example.com'); // true
Validator.validateEmail('invalid.email'); // false
```

#### validatePhone(phone)

Validates Ukrainian phone number format:

- Optional country code (+38)
- Operator code: 0XX where XX is 39-99
- 7 more digits after operator code
- Allows spaces, dashes, parentheses

```javascript
Validator.validatePhone('+38 (099) 567 8901'); // true
Validator.validatePhone('0995678901'); // true
```

#### validatePassword(password)

Validates password requirements:

- At least 8 characters
- Only letters, digits, and underscore
- At least one uppercase letter
- At least one lowercase letter
- At least one digit

```javascript
Validator.validatePassword('Password123'); // true
Validator.validatePassword('weak'); // false
```

### Search and Sort

#### searchProducts(products, search)

Case-insensitive substring search by product name or description.

```javascript
import { searchProducts } from './utils/search.js';

const products = [clothes1, clothes2, electronics1];
const results = searchProducts(products, 't-shirt');
```

#### sortProducts(products, sortRule)

Sorts products by specified rule ('id', 'name', or 'price').

```javascript
import { sortProducts } from './utils/sort.js';

const sorted = sortProducts(products, 'price');
```

### CSV Processing

#### csvToObject(data)

Parses CSV data and returns a function that replaces city names in text with detailed information (rank and population).

**CSV Format:**

```
x,y,name,population
10.5,20.3,Kyiv,2800000
49.8,24.0,Lviv,721000
```

**Example:**

```javascript
import { csvToObject } from './utils/csvToObject.js';

const csvData = `10.5,20.3,Kyiv,2800000
49.8,24.0,Lviv,721000`;

const replaceCities = csvToObject(csvData);
const result = replaceCities('Kyiv is the capital of Ukraine.');
// Returns: "Kyiv (1 місце в ТОП-10 найбільших міст України, населення: 2800000 людей) is the capital of Ukraine."
```

**Features:**

- Filters empty rows and comments (lines starting with #)
- Removes duplicate cities by name
- Sorts by population (descending)
- Takes top 10 cities
- Adds Ukrainian pluralization for population numbers

### Express Server

The server is built with Express.js framework and provides two main features:

#### 1. Sum Calculator

A route that calculates the sum of two numbers from query string parameters.

**Route:** `/sum`

**Query Parameters:**

- `a` - First number
- `b` - Second number

**Example:**

```
http://localhost:8001/sum?a=1&b=2
```

**Response:** Displays the sum (3) in a beautiful HTML interface.

**Usage:**

```javascript
// Express automatically parses query string parameters
app.get('/sum', (req, res) => {
  const a = parseFloat(req.query.a) || 0;
  const b = parseFloat(req.query.b) || 0;
  const sum = a + b;
  res.status(200).send(createSumHTML(a, b, sum));
});
```

#### 2. Visit Counter

Tracks visit counts for each URL path. Counters are persisted to a file, so they survive server restarts.

**Features:**

- Tracks visit count for each unique URL path
- Persists counters to `counters.json` file
- Beautiful HTML interface with visit count display
- First visit shows 0, second visit shows 1, etc.

**Usage:**

```bash
# Start the server (default port: 8001)
npm start

# Or specify a custom port
PORT=3000 npm start
```

**Example:**

1. Start the server: `npm start`
2. Open browser: `http://localhost:8001/hello`
3. First visit: Shows `0`
4. Refresh page: Shows `1`
5. Visit another URL: `http://localhost:8001/world` - Shows `0` (new path)
6. Restart server: Counters persist in `counters.json`

**How it works:**

- Each URL path has its own visit counter
- Counters are stored in `counters.json` file in the project root
- On each request, the server increments the counter for that path
- The page displays the count before the current visit (so first visit shows 0)

**Express Routes:**

```javascript
// Sum calculator route
app.get('/sum', (req, res) => {
  // req.query contains parsed query string parameters
  const a = parseFloat(req.query.a) || 0;
  const b = parseFloat(req.query.b) || 0;
  const sum = a + b;
  res.status(200).send(createSumHTML(a, b, sum));
});

// Visit counter for any path (catch-all route)
app.get('*', (req, res) => {
  // req.path contains the URL path
  const path = req.path;
  const currentCount = getVisitCount(path);
  incrementVisitCount(path);
  res.status(200).send(createHTML(path, currentCount));
});
```

**Benefits of Express:**

- Automatic parsing of query string parameters (`req.query`)
- Easy route handling with `app.get()`, `app.post()`, etc.
- Automatic HTTP header management
- Clean request/response handling
- Middleware support for additional functionality
- Better error handling and status codes

## Testing

Run the test files to verify functionality:

```bash
# Test product classes
node src/test.js

# Test CSV processing
node src/test-csv.js

# Test validation utilities
node src/test-validator.js
```

## Architecture

### Product Classes

The project uses **prototype-based inheritance** (ES5 style) instead of ES6 classes:

- `AbstractProduct` is an abstract constructor that throws an error if instantiated directly
- `Clothes` and `Electronics` extend `AbstractProduct` using `Object.create()` and constructor chaining
- All methods are added to prototypes using `Object.assign()`

### Express Server

The server is built with **Express.js** framework, which simplifies HTTP request handling:

- **Automatic Request Parsing**: Express automatically parses query string parameters (`req.query`)
- **Route Handling**: Easy route definition with `app.get()`, `app.post()`, etc.
- **HTTP Headers**: Automatic HTTP header management
- **Status Codes**: Easy status code setting with `res.status()`
- **Response Methods**: Simple response methods like `res.send()`, `res.json()`, etc.
- **Middleware Support**: Extensible with middleware for additional functionality

**Comparison with Native Node.js HTTP:**

| Feature              | Native HTTP                | Express                  |
| -------------------- | -------------------------- | ------------------------ |
| Query string parsing | Manual parsing required    | Automatic (`req.query`)  |
| Route handling       | Manual URL checking        | Simple route definitions |
| HTTP headers         | Manual header setting      | Automatic management     |
| Status codes         | Manual status code setting | Easy `res.status()`      |
| Request body parsing | Manual parsing required    | Built-in body parsers    |
| Middleware           | Not available              | Full middleware support  |

## Constants

### DEFAULT_SIZES

Available clothing sizes: `['XS', 'S', 'M', 'L', 'XL', 'XXL']`

### RATING_KEYS

Rating categories: `['service', 'price', 'value', 'quality']`
