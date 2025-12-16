const express = require('express');
const router = express.Router();
const prisma = require('../utils/db');


// Create transaction
router.post('/', async (req, res) => {
    try {
        const { amount, type, category, note, date } = req.body;
        const tx = await prisma.transaction.create({
            data: { amount: parseFloat(amount), type, category, note, date: date ? new Date(date) : undefined }
        });
        res.json(tx);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
    }
});


// List transactions (with optional month/year filter)
router.get('/', async (req, res) => {
    try {
        const { year, month } = req.query;
        let where = {};
        if (year && month) {
            const y = parseInt(year);
            const m = parseInt(month);
            const start = new Date(y, m - 1, 1);
            const end = new Date(y, m, 1);
            where.date = { gte: start, lt: end };
        }
        const list = await prisma.transaction.findMany({ where, orderBy: { date: 'desc' } });
        res.json(list);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
    }
});


// Summary for month
router.get('/summary', async (req, res) => {
    try {
        const { year, month } = req.query;
        const y = parseInt(year);
        const m = parseInt(month);
        if (isNaN(y) || isNaN(m)) return res.status(400).json({ error: 'year & month required' });
        const start = new Date(y, m - 1, 1);
        const end = new Date(y, m, 1);
        const txs = await prisma.transaction.findMany({ where: { date: { gte: start, lt: end } } });
        const income = txs.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
        const expense = txs.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
        res.json({ income, expense, balance: income - expense });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
    }
});


module.exports = router;