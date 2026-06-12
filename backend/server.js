const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static('frontend'));

const studentsRoute = require('./routes/students');
const modulesRoute = require('./routes/modules');
const progressRoute = require('./routes/progress');

app.use('/api/students', studentsRoute);
app.use('/api/modules', modulesRoute);
app.use('/api/progress', progressRoute);

app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});