# Stream Corner

A responsive football match discovery and stream-listing site.

## Features
- Football-focused match listings from the PPV feed
- Live and upcoming filters
- Search across match names and competitions
- Stream player for feed-provided embed URLs
- Automatic feed refresh every 60 seconds
- Responsive dark interface

## Data source
The site requests `https://api.ppv.st/api/streams`. It is designed to tolerate common JSON response wrappers and identifies football listings using category and event text.

## Run locally
Open `index.html` in a browser, or serve this directory with any static web server.

## Deploy
This is a static site and can be deployed directly to Vercel from the repository root. No build command or framework is required.

## Rights and availability
A listing or playable URL does not establish that a stream is licensed for every territory. Only access and distribute streams where the relevant rights have been granted.