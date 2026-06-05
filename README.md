# Gallery App

A simple image gallery built with React that fetches and displays photos from the Lorem Picsum API with pagination support.

## What It Does

This app loads a grid of random photos from the Lorem Picsum API, showing 10 images per page. Each image displays the photographer's name below it and links to the original photo source. Users can move between pages using the Previous and Next buttons at the bottom of the screen.

## Tech Stack

- React (with Hooks)
- Axios for HTTP requests
- Tailwind CSS for styling
- Lorem Picsum API (https://picsum.photos)

## Getting Started

Follow these steps to run the project on your local machine.

### Prerequisites

Make sure you have Node.js and npm installed on your system.

### Installation

Clone the repository and install the dependencies:

```bash
git clone https://github.com/kunalchauhan01/GalleryApp.git
cd GalleryApp
npm install
```

### Running the App

```bash
npm start
```

The app will open in your browser at http://localhost:3000.

## How It Works

When the app loads, it calls the Lorem Picsum API to fetch a list of 10 photos for the current page. Each photo is displayed as a card with a thumbnail image and the author's name. Clicking on a photo opens the original image in a new tab. The page number is tracked in state, and changing the page triggers a new API call automatically through a useEffect hook.

## Project Structure

```
src/
  App.jsx      Main component with all the logic and UI
  index.js     Entry point
```

## API Used

Lorem Picsum - https://picsum.photos/v2/list

This free API provides random photos with metadata including author name, dimensions, and download URL.

## Author

Kunal Chauhan
GitHub: https://github.com/kunalchauhan01