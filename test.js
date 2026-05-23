console.log("Testing console output");
const express = require('express');
console.log("Express loaded");
const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
    res.send('Working!');
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});