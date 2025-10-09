const express = require("express"); 
const cors = require("cors");

const app = express(); 
const port = 3000; 

app.use(express.json()); // Middleware a JSON kezeléséhez
app.use(cors()); // Cross-Origin Resource Sharing (CORS) 

// POST végpont a klienstől érkező adatok fogadására és feldolgozására
app.post('/api/math', (req, res) => {  // Itt a 'rec' helyett 'req'
    // A klienstől érkező adatok elérése változókban
    const { num1, num2, operator } = req.body;  // 'req' a helyes, nem 'rec'

    // Backend oldali validáció: Ellenőrizzük, hogy mind a két szám valóban szám típusú
    if (typeof num1 !== 'number' || typeof num2 !== 'number') {
        return res.status(400).json({ error: "Hiányzó vagy érvénytelen számok" });
    }

    // Számolási logika
    let result;
    if (operator == 'add') {
        result = num1 + num2;
    } else if (operator == 'subtract') {
        result = num1 - num2;    
    } else {
        return res.status(400).json({ message: "Érvénytelen művelet" });  // Hibás operátor
    }

    // Válasz küldése a kiszámolt eredménnyel
    res.status(200).json({ message: "A kiszámolt eredmény: ", result });
});

app.listen(port, () => {
    console.log(`A webszerver fut a https://localhost:${port} webcímen`);
});
