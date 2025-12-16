# Money Tracker

A full-stack money tracking application to manage income and expenses with real-time summary calculations.

## Features

- ✅ Add income and expense transactions
- ✅ View all transactions with details
- ✅ Real-time balance calculation
- ✅ Category-based organization
- ✅ Optional notes for each transaction
- ✅ Cloud database with Prisma

## Tech Stack

### Frontend
- React + Vite
- Tailwind CSS
- Axios for API calls

### Backend
- Node.js + Express
- Prisma ORM
- PostgreSQL (Prisma Cloud)

## Project Structure

```
Money_Tracker/
├── backend/
│   ├── prisma/
│   │   └── schema.prisma
│   ├── routes/
│   │   └── transactions.js
│   ├── utils/
│   │   └── db.js
│   ├── server.js
│   └── .env
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── TransactionForm.jsx
    │   │   └── TransactionList.jsx
    │   ├── services/
    │   │   └── api.js
    │   └── App.jsx
    └── index.html
```

## Setup Instructions

### Backend Setup

1. Navigate to backend folder:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file with your database URL:
```env
DATABASE_URL="your_prisma_cloud_database_url"
PORT=4000
```

4. Run Prisma migrations:
```bash
npx prisma migrate dev --name init
npx prisma generate
```

5. Start the server:
```bash
node server.js
```

### Frontend Setup

1. Navigate to frontend folder:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start development server:
```bash
npm run dev
```

## API Endpoints

- `POST /api/transactions` - Create new transaction
- `GET /api/transactions` - Get all transactions
- `GET /api/transactions/summary?year=2025&month=12` - Get monthly summary

## Database Schema

```prisma
model Transaction {
  id       Int      @id @default(autoincrement())
  amount   Float
  type     String   // "income" or "expense"
  category String
  note     String?
  date     DateTime @default(now())
}
```

## Contributing

Feel free to open issues and pull requests!

## License

ISC
