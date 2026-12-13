import { app } from './app.js';
import { connectDB } from './config/db.js';

if (!process.env.JWT_SECRET) throw new Error('Set JWT_SECRET in server/.env');
await connectDB(process.env.MONGO_URI);
const port = process.env.PORT || 5000;
app.listen(port, () => console.log(`API running on port ${port}`));