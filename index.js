const express = require('express');
const axios = require('axios');
const app = express();

app.use(express.json());

const UNDER_API_KEY = process.env.UNDER_API_KEY;
const UNDER_API_URL = "https://api.under.com/v1/topup"; 

app.post('/api/topup', async (req, res) => {
    const { playerID, productID } = req.body;
    try {
        const response = await axios.post(UNDER_API_URL, {
            api_key: UNDER_API_KEY,
            player_id: playerID,
            product_id: productID
        });
        res.status(200).json({ success: true, data: response.data });
    } catch (error) {
        res.status(500).json({ success: false, message: "Erè nan sèvè a" });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server ap kouri sou pò ${PORT}`));
