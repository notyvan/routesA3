# Assignment 3, API Routing

## Overview

Assignment 3 API routing using Node.js and Express.js.
Gives access to painting, artist, and gallery data that's stored in JSON files.

I hosted the app using vercel [Visit App](https://api-routing-psi.vercel.app)

## API Routes
### Paintings
|Route|Description|
|---|---|
|/api/paintings| Returns all paintings in the dataset
|/api/painting/:id | Returns a single painting with provided Painting ID
|/api/gallery/:id| Returns all paintings with provided Gallery ID
|/api/painting/artists/:id| Returns all paintings with specified Artist ID
|/api/painting/year/:min/:max| Returns paintings created within range of years specified|
|/api/painting/title/:text| Returns paintings whose titles contain provided text|

### Artists

|Route|Description|
|---|---|
|/api/artists| Returns all artists in the dataset|
|/api/artists/:country| Returns artists with nationality matches specified country|
|/api/artists/year/:country/:min/:max| Returns artists from the specified country, and birth year is within specified range

### Galleries

|Route|Description|
|---|---|
|/api/galleries| Returns all galleries in the dataset|
|/api/galleries/:country| Returns all galleries located within specified country|

## Links
https://api-routing-psi.vercel.app/api/paintings

https://api-routing-psi.vercel.app/api/painting/433

https://api-routing-psi.vercel.app/api/painting/sdfds

https://api-routing-psi.vercel.app/api/painting/43374534856

https://api-routing-psi.vercel.app/api/painting/gallery/7

https://api-routing-psi.vercel.app/api/painting/gallery/43374534856

https://api-routing-psi.vercel.app/api/painting/artist/106

https://api-routing-psi.vercel.app/api/painting/artist/43374534856

https://api-routing-psi.vercel.app/api/painting/year/1850/1900

https://api-routing-psi.vercel.app/api/painting/year/1900/1850

https://api-routing-psi.vercel.app/api/painting/year/2200/2400

https://api-routing-psi.vercel.app/api/painting/title/self

https://api-routing-psi.vercel.app/api/painting/title/dfjkghdfkgh

https://api-routing-psi.vercel.app/api/artists

https://api-routing-psi.vercel.app/api/artists/Netherlands

https://api-routing-psi.vercel.app/api/artists/sdfjjsdf

https://api-routing-psi.vercel.app/api/artists/year/France/1800/1900

https://api-routing-psi.vercel.app/api/artists/year/dsfdskj/1800/1900

https://api-routing-psi.vercel.app/api/artists/year/France/1900/1700

https://api-routing-psi.vercel.app/api/galleries

https://api-routing-psi.vercel.app/api/galleries/france

https://api-routing-psi.vercel.app/api/galleries/kcvhvxchbkcj
