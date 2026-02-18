const express = require('express');
const axios = require('axios');
const books = require('./booksdb.js');

const public_users = express.Router();


// Task 1 - Get all books
public_users.get('/', function (req, res) {
    return res.status(200).json(books);
});


// Task 2 - Get book by ISBN
public_users.get('/isbn/:isbn', function (req, res) {
    const isbn = req.params.isbn;
    return res.status(200).json(books[isbn]);
});


// Task 3 - Get book by Author
public_users.get('/author/:author', function (req, res) {
    const author = req.params.author;
    const result = {};

    Object.keys(books).forEach(key => {
        if (books[key].author.toLowerCase() === author.toLowerCase()) {
            result[key] = books[key];
        }
    });

    return res.status(200).json(result);
});


// Task 4 - Get book by Title
public_users.get('/title/:title', function (req, res) {
    const title = req.params.title;
    const result = {};

    Object.keys(books).forEach(key => {
        if (books[key].title.toLowerCase() === title.toLowerCase()) {
            result[key] = books[key];
        }
    });

    return res.status(200).json(result);
});


// Task 5 - Get reviews by ISBN
public_users.get('/review/:isbn', function (req, res) {
    const isbn = req.params.isbn;
    return res.status(200).json(books[isbn].reviews);
});


/* ---------------------------
   TASK 10-13 (Async/Await)
----------------------------*/

// Task 10 - Get all books using Axios
public_users.get('/async/books', async function (req, res) {
    const response = await axios.get('http://localhost:5000/');
    return res.status(200).json(response.data);
});

// Task 11 - Get by ISBN using Axios
public_users.get('/async/isbn/:isbn', async function (req, res) {
    const isbn = req.params.isbn;
    const response = await axios.get(`http://localhost:5000/isbn/${isbn}`);
    return res.status(200).json(response.data);
});

// Task 12 - Get by Author using Axios
public_users.get('/async/author/:author', async function (req, res) {
    const author = req.params.author;
    const response = await axios.get(`http://localhost:5000/author/${author}`);
    return res.status(200).json(response.data);
});

// Task 13 - Get by Title using Axios
public_users.get('/async/title/:title', async function (req, res) {
    const title = req.params.title;
    const response = await axios.get(`http://localhost:5000/title/${title}`);
    return res.status(200).json(response.data);
});

module.exports.general = public_users;
