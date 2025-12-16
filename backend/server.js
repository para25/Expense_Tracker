const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const transactions = require('./routes/transactions');
const prisma = require('./utils/db');


const app = express();
app.use(cors());
app.use(bodyParser.json());


app.use('/api/transactions', transactions);


const PORT = process.env.PORT || 4000;
app.listen(PORT, async () => {
    console.log('Server running on', PORT);
    try { await prisma.$connect(); console.log('Prisma D.B connected'); } catch (e) { console.error(e) }
});