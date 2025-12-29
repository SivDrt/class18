const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 3000;

app.use(express.json());
app.use(cors());

const history = [];

app.post('/api/user', (req, res) => {
    const { firstName, lastName } = req.body;

    if (!firstName || !lastName || firstName.trim() === "" || lastName.trim() === "") {
        return res.status(400).json({ message: "שגיאה: חסר שם פרטי או משפחה!" });
    }

    const currentTime = new Date().toLocaleString(); 
    const welcomeMessage = `Hello ${firstName} ${lastName}!`;

    history.push({
        name: `${firstName} ${lastName}`,
        time: currentTime
    });

    res.json({ 
        message: welcomeMessage,
        time: currentTime
    });
});

app.get('/api/history', (req, res) => {
    res.json(history);
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});