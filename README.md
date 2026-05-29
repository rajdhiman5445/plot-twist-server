# Plot Twist Server

Simple Node.js server using Express and Mongoose.

## Setup

```bash
npm install
```

Create or update `.env`:

```bash
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/plot-twist
MONGODB_DB_NAME=plot-twist-book-data
```

## Run

```bash
npm run dev
```

For production-style startup:

```bash
npm start
```

## Routes

- `GET /` - server status message
- `GET /health` - basic health check
- `GET /api/books` - list books from MongoDB
- `GET /api/books/:id` - get a book by MongoDB `_id`

## Vercel

Set these environment variables in the Vercel project settings:

```bash
MONGODB_URI=your_atlas_connection_string
MONGODB_DB_NAME=plot-twist-book-data
```

After deployment, the books endpoint will be available at:

```bash
https://your-vercel-domain.vercel.app/api/books
```
# plot-twist-server
