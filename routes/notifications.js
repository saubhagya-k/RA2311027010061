const express = require('express');
const router = express.Router();


router.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Stage 1: API design only – implementation coming in Stage 2',    // GET all notifications (placeholder)
    data: []
  });
});

module.exports = router;