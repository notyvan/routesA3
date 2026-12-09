const express = require('express');
const fs = require('fs');
const path = require('path');

const router = express.Router();

const filePath = path.join(__dirname, '../data/artists.json');

const artists = JSON.parse(fs.readFileSync(filePath, 'utf-8'));


router.get('/artists', (req, res) => {
    res.status(200).json(artists);
});


router.get('/artists/:country', (req, res) => {
    const country = req.params.country.toLowerCase();

    const result = artists.filter(artist => 
        artist.Nationality.toLowerCase() === country
    );

    if (result.length === 0) {
        res.status(404).json({
            error: `No data found with: ${country}`
        });
    } 
    
    res.status(200).json(result);

});


router.get('/artists/year/:min/:max/:country', (req, res) => {
    const min = Number(req.params.min);
    const max = Number(req.params.max);
    const country = req.params.country.toLowerCase();

    if(isNaN(min) || isNaN(max) || min > max) {
        return res.status(400).json({
            error: "Input is invalid"
        });
    }

    const result = artists.filter(artist => 
        artist.Nationality.toLowerCase() === country &&
        Number(artist.YearOfBirth) >= min && 
        Number(artist.YearOfBirth) <= max
    );

    if (result.length == 0) {
        return res.status(404).json({
            error:
             `No data found for Country: ${country} within ${min}-${max}`
        });

    } 
    res.status(200).json(result);


});

module.exports = router;