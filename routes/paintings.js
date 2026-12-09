const express = require('express');
const fs = require('fs');
const path = require('path');

const router = express.Router();

const filePath = path.join(__dirname, '../data/paintings-nested.json');

const paintings = JSON.parse(fs.readFileSync(filePath, 'utf-8'));

router.get('/paintings', (req, res) => {
    res.status(200).json(paintings);
});

router.get('/painting/:id', (req, res) => {
    const id = Number(req.params.id);

    const result = paintings.find(painting => 
        painting.paintingID === id
    );

    if (!result) {
        return res.status(404).json({
            error: `No painting found with ID: ${id}`
        });
    } 
    res.status(200).json(result);
    
});

router.get('/painting/gallery/:id', (req, res) => {
    const id = Number(req.params.id);

    const result = paintings.find(painting => 
        painting.gallery.galleryID === id
    );

    if (!result) {
        return res.status(404).json({
            error: `No painting found with Gallery ID: ${id}`
        });
    } 
    res.status(200).json(result)

});

router.get('/painting/artist/:id', (req, res) => {
    const id = Number(req.params.id);

    const result = paintings.find(painting => 
        painting.artist.artistID === id
    );

    if (!result) {
        return res.status(404).json({
            error: `No data found with Artist ID: ${id}`
        });
    } 
    return res.status(200).json(result);

});

// Returning ALL paintings within this year, but route specifies painting
// Not plural
// So this route returns more than one painting if it's within conditions
router.get('/painting/year/:min/:max', (req, res) => {
    const min = Number(req.params.min);
    const max = Number(req.params.max);

    if (isNaN(min) || isNaN(max) || min > max) {
        return res.status(400).json({
            error: "Input is invalid"
        });
    }

    const result = paintings.filter(painting => 
        Number(painting.yearOfWork) >= min &&
        Number(painting.yearOfWork) <= max
    );

    if (result.length == 0) {
        return res.status(404).json({
            error: `No painting found with Year Range: ${min}-${max}`
        });
    }
    res.status(200).json(result);
});

router.get('/painting/title/:text', (req, res) => {
    const text = req.params.text.toLowerCase();

    const result = paintings.filter(painting => 
        painting.title.toLowerCase().includes(text)
    );

    if (result.length == 0) {
        return res.status(404).json({
            error: `No painting found with text: ${text}`
        });
    }

    res.status(200).json(result);
});


module.exports = router;