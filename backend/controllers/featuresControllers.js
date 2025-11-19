import featuresData from '../data./featuresData';

// Get all features
export const getAllFeatures = (req, res) => {
  res.json(featuresData);
};

// Get single feature by ID
export const getFeatureById = (req, res) => {
  const id = parseInt(req.params.id);
  const feature = featuresData.find(f => f.id === id);

  if (!feature) return res.status(404).json({ message: "Feature not found" });

  res.json(feature);
};
