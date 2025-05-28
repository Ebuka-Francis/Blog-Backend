const express = require('express');
const morgan = require('morgan');
const { connectDb } = require('./db');
const blogRoutes = require('./routes/blogRoutes');

// express app
const app = express();

// Register our view engine
app.set('view engine', 'ejs');

// listen for request
// app.listen(3002, async () => {
//    await connectDb();
// });
connectDb().then(() => {
   app.listen(3002, () => {
      console.log('Server running on port 3002');
   });
});

//MIDDLEWARE
// app.use((req, res, next) => {
//    console.log('new request made');
//    console.log('host:', req)
// next()
// })

//middleware & static files
app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'));

//mongoose and mongo sandbox routes
app.get('/add-blog', (req, res) => {
   const blog = new Blog({
      title: 'new blog 2',
      snippet: 'about my new blog',
      body: 'more about my new blog',
   });

   blog
      .save()
      .then((result) => {
         res.send(result);
      })
      .catch((err) => {
         console.log(err);
      });
});

app.get('/all-blogs', (req, res) => {
   Blog.find()
      .then((result) => {
         res.send(result);
      })
      .catch((err) => {
         console.log(err);
      });
});

app.get('/single-blog', (req, res) => {
   Blog.findById('6819ec40d3e52575ab58b561')
      .then((result) => {
         res.send(result);
      })
      .catch((err) => {
         console.log(err);
      });
});

app.get('/', (req, res) => {
   res.redirect('/blogs');
});

app.get('/about', (req, res) => {
   //  res.send('<p>about page</p>');
   //  res.sendFile('./views/about.html', { root: __dirname });
   res.render('about', { title: 'About' });
});

//blog routes

app.use('/blogs', blogRoutes);

// //redirects
// app.get('/about-us', (req, res) => {
//    res.redirect('/about');
// });s

//404 page
app.use((req, res) => {
   //  res.status(404).sendFile('./views/404.html', { root: __dirname });
   res.status(404).render('404');
});
