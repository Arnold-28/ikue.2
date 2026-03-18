const express = require('express');
const { engine } = require('express-handlebars');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.engine('hbs', engine({
  extname: '.hbs',
  defaultLayout: 'main',
  layoutsDir: path.join(__dirname, 'views/layouts'),
  partialsDir: path.join(__dirname, 'views/partials'),
  helpers: {
    eq: (a, b) => a === b,
    year: () => new Date().getFullYear()
  }
}));

app.set('view engine', 'hbs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Route data
const navLinks = [
  { label: 'Home', href: '/' },
  {
    label: 'About Us', href: '/about', sub: [
      { label: 'About IKUE', href: '/about' },
      { label: 'Vision & Mission', href: '/vision' },
      { label: 'Our Management', href: '/management' },
      { label: "Chairman's Message", href: '/chairman' },
      { label: 'Our Campus', href: '/campus' },
    ]
  },
  {
    label: 'Admissions', href: '/admissions', sub: [
      { label: 'Admission Process', href: '/admissions' },
      { label: 'Life Skills', href: '/life-skills' },
      { label: 'Student Achievements', href: '/achievements' },
    ]
  },
  {
    label: 'Academics', href: '/academics', sub: [
      { label: 'ICSE School', href: '/academics' },
      { label: 'PU College', href: '/pu-college' },
      { label: 'Faculty & Staff', href: '/faculty' },
    ]
  },
  {
    label: 'Campus Facilities', href: '/facilities', sub: [
      { label: 'Facilities', href: '/facilities' },
      { label: 'Student Welfare', href: '/welfare' },
    ]
  },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Contact', href: '/contact' },
];

function render(page, req, res, extra = {}) {
  res.render(`pages/${page}`, {
    title: extra.title || 'IKUE International',
    page,
    navLinks,
    ...extra
  });
}

app.get('/', (req, res) => render('home', req, res, { title: 'Home - IKUE International School & PU College' }));
app.get('/about', (req, res) => render('about', req, res, { title: 'About Us' }));
app.get('/vision', (req, res) => render('vision', req, res, { title: 'Vision & Mission' }));
app.get('/management', (req, res) => render('management', req, res, { title: 'Our Management' }));
app.get('/chairman', (req, res) => render('chairman', req, res, { title: 'Chairman Message' }));
app.get('/campus', (req, res) => render('campus', req, res, { title: 'Our Campus' }));
app.get('/academics', (req, res) => render('academics', req, res, { title: 'ICSE Academics' }));
app.get('/pu-college', (req, res) => render('pu-college', req, res, { title: 'PU College' }));
app.get('/faculty', (req, res) => render('faculty', req, res, { title: 'Faculty & Staff' }));
app.get('/admissions', (req, res) => render('admissions', req, res, { title: 'Admissions' }));
app.get('/life-skills', (req, res) => render('life-skills', req, res, { title: 'Life Skills' }));
app.get('/achievements', (req, res) => render('achievements', req, res, { title: 'Student Achievements' }));
app.get('/facilities', (req, res) => render('facilities', req, res, { title: 'Campus Facilities' }));
app.get('/welfare', (req, res) => render('welfare', req, res, { title: 'Student Welfare' }));
app.get('/gallery', (req, res) => render('gallery', req, res, { title: 'Gallery' }));
app.get('/contact', (req, res) => render('contact', req, res, { title: 'Contact Us' }));

app.post('/submit', (req, res) => {
  console.log('Form submitted:', req.body);
  res.json({ success: true, message: 'Thank you! We will contact you shortly.' });
});

app.listen(PORT, () => console.log(`IKUE running at http://localhost:${PORT}`));
