const express = require('express');
const fs = require('fs');
const path = require('path');

const router = express.Router();

const filePath = path.join(__dirname, '../data/galleries.json');

const galleries = JSON.parse(fs.readFileSync(filePath, 'utf-8'));

router.get('/galleries', (req, res) => {
    res.status(200).json(galleries);
});

router.get('/galleries/:country', (req, res) => {
    const country = req.params.country.toLowerCase();

    const result = galleries.filter(gallery => 
        gallery.GalleryCountry.toLowerCase() === country
    );

    
    if (result.length === 0) {
        return res.status(404).json({
            error: `No data found with: ${country}`
        });
    } 

    res.status(200).json(result);
    
});

module.exports = router;