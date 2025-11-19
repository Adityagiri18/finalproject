import express from 'express';
import cors from 'cors';
import featureRoutes from './routes/featureRoutes.js';

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// Root route
app.get('/', (req, res) => {
  res.send('Welcome to the Suraksha API!');
});

// Use the features routes
app.use('/api/features', featureRoutes);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
