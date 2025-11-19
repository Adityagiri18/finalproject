// backend/routes/featuresRoutes.js
import express from 'express';
import featuresData from '../data/featuresdata.js';

const router = express.Router();

// Get all features
router.get('/', (req, res) => {
  res.json(featuresData);
});

export default router;
