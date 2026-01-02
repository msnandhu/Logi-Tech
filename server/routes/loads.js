const express = require('express');
const router = express.Router();
const Load = require('../models/Load');

// GET /api/loads/match
router.get('/match', async (req, res) => {
    try {
        const { lat, lng, radius } = req.query;

        console.log('Matching loads for:', lat, lng);

        if (!lat || !lng) {
            return res.status(400).json({ msg: 'Please provide valid latitude and longitude.' });
        }

        const radiusInMeters = radius ? parseFloat(radius) * 1000 : 50000; // Default 50km

        const loads = await Load.find({
            'origin.coordinates': {
                $near: {
                    $geometry: {
                        type: "Point",
                        coordinates: [parseFloat(lng), parseFloat(lat)]
                    },
                    $maxDistance: radiusInMeters
                }
            },
            status: { $in: ['open', 'Pending'] }
        });

        res.json(loads);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// GET /api/loads
router.get('/', async (req, res) => {
    try {
        const loads = await Load.find().sort({ createdAt: -1 });
        res.json(loads);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// POST /api/loads
router.post('/', async (req, res) => {
    try {
        const newLoad = new Load(req.body);
        const load = await newLoad.save();
        res.json(load);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// PUT /api/loads/:id/status
router.put('/:id/status', async (req, res) => {
    try {
        const { status } = req.body;
        const load = await Load.findByIdAndUpdate(
            req.params.id,
            { status },
            { new: true }
        );
        res.json(load);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router;
