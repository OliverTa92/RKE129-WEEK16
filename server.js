const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000; 

app.set('view engine', 'ejs');
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (request, response) => {
  const jsonFilePath = path.join(__dirname, 'data', 'person.json');

    fs.readFile(jsonFilePath, (error, dataFromFile) => {
    if (error) {
        console.error('Error reading JSON file:', error);
        return res.status(500).send('Internal Server Error');
    }

    const jsonData = JSON.parse(dataFromFile);
    response.render('index', { person: jsonData });

    //console.log(jsonData);
    //response.json(JSON.parse(dataFromFile));
    })
  
  });

app.listen(PORT, () => {
  console.log('Server is running on:' + PORT);
});

