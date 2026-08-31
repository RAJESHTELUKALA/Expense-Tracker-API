# Expense Tracker Backend API

A simple backend REST API for managing daily expenses. The application allows users to add expenses, view all expenses, view a single expense, and get an expense summary.

## Technologies Used

* Node.js
* Express.js
* MongoDB
* Mongoose
* CORS
* Dotenv

## Features

* Add a new expense
* View all expenses
* View a single expense by ID
* Calculate total expenses
* View category-wise expense summary
* Test APIs using Postman

## Project Structure

```text
Expense Tracker/
│
├── config/
│   └── db.js
│
├── models/
│   └── expense.js
│
├── routes/
│   └── expenseRoutes.js
│
├── .env
├── .gitignore
├── package.json
└── server.js
```

## Installation

Clone the repository:

```bash
git clone YOUR_REPOSITORY_URL
```

Go to the project folder:

```bash
cd expense-tracker
```

Install dependencies:

```bash
npm install
```

## Environment Variables

Create a `.env` file in the root folder and add:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Example:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/expenseTracker
```

## Run the Application

Start the server using:

```bash
npm start
```

Or, if using Nodemon:

```bash
npm run dev
```

The server will run on:

```text
http://localhost:5000
```

## API Endpoints

### Add Expense

**POST**

```text
/api/expenses
```

Request body:

```json
{
    "title": "Food",
    "amount": 250,
    "category": "Food"
}
```

### Get All Expenses

**GET**

```text
/api/expenses
```

### Get Expense Summary

**GET**

```text
/api/expenses/summary/total
```

This API returns the total number of transactions, total expense amount, and category-wise expense summary.

### Get Single Expense

**GET**

```text
/api/expenses/:id
```

Replace `:id` with the MongoDB ID of the expense.

Example:

```text
/api/expenses/68b123456789abcdef123456
```

## Testing

All API endpoints can be tested using Postman.

Start the server and use the following base URL:

```text
http://localhost:5000
```

Example POST request:

```text
POST http://localhost:5000/api/expenses
```

## Author

Rajesh Sahu
