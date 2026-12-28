require('dotenv').config();
const mongoose = require('mongoose');

mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('Connexion à MongoDB réussie !'))
  .catch(error => console.error(
    'Connexion à MongoDB échouée :',
    error.message
  ));

const express = require('express');

const app = express();

app.use(express.json());

app.use((req, res, next) => {
   res.setHeader('Access-Control-Allow-Origin', '*');
   res.setHeader('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content, Accept, Content-Type, Authorization');
   res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, PATCH, OPTIONS');
   next();
});

app.get('/api/books', (req, res) => {
   const books = [
      {
         _id: 'id1',
         userId: 'test',
         title: 'Le Petit Prince',
         author: 'Antoine de Saint-Exupéry',
         imageUrl: 'https://images-na.ssl-images-amazon.com/images/I/51Z0nLAfLmL._SX331_BO1,204,203,200_.jpg',
         year: 1943,
         genre: 'Fiction',
         ratings: [
            {
               userId: 'test',
               grade: 5,
            }
         ],
         averageRating: 5,
      },
      {
         _id: 'id2',
         userId: 'test2',
         title: 'Le Petit Prince',
         author: 'Antoine de Saint-Exupéry',
         imageUrl: 'https://images-na.ssl-images-amazon.com/images/I/51Z0nLAfLmL._SX331_BO1,204,203,200_.jpg',
         year: 1943,
         genre: 'Fiction',
         ratings: [
            {
               userId: 'test2',
               grade: 4,
            }
         ],
         averageRating: 4,
      }
   ];

   res.json(books);
});

app.post('/api/books', (req, res, next) => {
   console.log(req.body);
   res.status(201).json({
    message: 'Livre créé !'
  });
});

module.exports = app;