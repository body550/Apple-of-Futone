const express = require('express');
const bodyParser = require('body-parser');
const app = express();
const port = 3000;

app.use(bodyParser.json());

let appleStatus = 'unknown'; // Initial apple status

app.post('/playerStatus', (req, res) => {
    const { playerId, apple } = req.body;

    // Simple game logic for demonstration
    if (apple === 'red') {
        appleStatus = 'You chose the red apple! It’s the winning apple!';
    } else {
        appleStatus = 'You chose the ' + apple + ' apple. Try again!';
    }

    res.json({ appleStatus });
});

app.get('/playerStatus', (req, res) => {
    const playerId = req.query.playerId;
    res.json({ appleStatus });
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
