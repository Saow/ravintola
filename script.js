
// ravintolan nimi, ruokalista ja aukioloajat
const Data = {
    "ruokalista": [
        { "nimi": "Pizza Margherita", "hinta": "10€" },
        { "nimi": "Pastaa Carbonara", "hinta": "12€" },
        { "nimi": "Caesarsalaatti", "hinta": "8€" }
    ],
    "aukioloajat": {
        "maanantai": "10:00 - 20:00",
        "tiistai": "10:00 - 20:00",
        "keskiviikko": "10:00 - 20:00",
        "torstai": "10:00 - 22:00",
        "perjantai": "10:00 - 22:00",
        "lauantai": "12:00 - 23:00",
        "sunnuntai": "12:00 - 18:00"
    }
};

// Sisällön lisääminen HTML:ään
const contentDiv = document.getElementById('content');

// Lisää ravintolan nimi ja ruokalista
contentDiv.innerHTML = `
    <ul id="list">
        ${Data.ruokalista.map(item => `<li>${item.nimi} - ${item.hinta}</li>`).join('')}
        <br>
        ${Object.entries(Data.aukioloajat).map(([päivä, ajat]) => `<li>${päivä}: ${ajat}</li>`).join('')}
    </ul>
`;
