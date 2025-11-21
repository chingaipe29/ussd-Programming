require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');

const app = express();
app.use(bodyParser.urlencoded({ extended: false }));

app.post('/ussd', (req, res) => {
    const { sessionId, serviceCode, phoneNumber, text } = req.body;

    let response = '';

    if (text === '') {
        // First menu
        response = `CON Welcome to Hero Control Systems\n`;
        response += `1. Check Status\n`;
        response += `2. Request Support\n`;
    } else if (text === '1') {
        response = `END System status: All systems are operational.`;
    } else if (text === '2') {
        response = `CON Please enter your issue:\n`;
    } else {
        // User has entered issue description
        response = `END Thank you. Our team will contact you soon.`;
    }

    res.set('Content-Type: text/plain');
    res.send(response);
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`USSD server running on port ${PORT}`));
