# German Train Stations Map

A modern React application that visualizes train stations in Germany on an interactive Leaflet map. Built for the PANTOhealth frontend assignment.

## 🌐 Live Demo

Check out the live application: **[https://train-station-swart.vercel.app/](https://train-station-swart.vercel.app/)**

## Features

- 🗺️ **Interactive Map**: View all train stations on a Leaflet map centered on Germany
- 📋 **Stations List**: Browse stations with name and city information
- 🔍 **City Filter**: Filter stations by city with real-time updates
- 🎯 **Interactive Selection**: Click stations in the list to zoom and highlight on the map
- ⚡ **Loading States**: Smooth loading indicators while fetching data
- 🛡️ **Error Handling**: User-friendly error messages with retry functionality
- 📱 **Responsive Design**: Works seamlessly on desktop and mobile devices

## Tech Stack

- **React 19** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **React-Leaflet** - Map integration
- **Leaflet** - Map library
- **Tailwind CSS** - Styling
- **Vitest** - Testing framework
- **Testing Library** - Component testing

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd train-station
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Building for Production

```bash
npm run build
```

The production build will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

### Running Tests

```bash
npm test
```

## Project Structure

```
train-station/
├── src/
│   ├── components/          # React components
│   │   ├── Map.tsx          # Leaflet map component
│   │   ├── StationsList.tsx # Stations list component
│   │   ├── CityFilter.tsx   # City filter component
│   │   ├── LoadingSpinner.tsx
│   │   └── ErrorMessage.tsx
│   ├── services/            # API services
│   │   └── api.ts           # Train stations API
│   ├── types.ts             # TypeScript type definitions
│   ├── test/                # Test setup
│   ├── App.tsx              # Main app component
│   └── main.tsx             # Entry point
├── public/                  # Static assets
├── index.html
├── vite.config.ts          # Vite configuration
├── tailwind.config.js      # Tailwind configuration
└── package.json
```

## API

The application fetches train station data from:
```
https://gist.githubusercontent.com/neysidev/bbd40032f0f4e167a1e6a8b3e99a490c/raw/train-stations.json
```

## Deployment

### Vercel

1. Install Vercel CLI:
```bash
npm i -g vercel
```

2. Deploy:
```bash
vercel
```

Or connect your GitHub repository to Vercel for automatic deployments.

### Netlify

1. Install Netlify CLI:
```bash
npm i -g netlify-cli
```

2. Build and deploy:
```bash
npm run build
netlify deploy --prod --dir=dist
```

Or drag and drop the `dist` folder to [Netlify Drop](https://app.netlify.com/drop).

### Other Platforms

The application can be deployed to any static hosting service:
- GitHub Pages
- AWS S3 + CloudFront
- Azure Static Web Apps
- Cloudflare Pages

Just build the project and upload the `dist` directory.

## Testing

The project includes unit tests for:
- API service (`src/services/__tests__/api.test.ts`)
- City filter component (`src/components/__tests__/CityFilter.test.ts`)

Run tests with:
```bash
npm test
```

## Features Implementation

### Data Fetching
- ✅ Fetches station data from provided API
- ✅ Handles loading states
- ✅ Handles error states with retry functionality

### Map Visualization
- ✅ Displays all stations on Leaflet map
- ✅ Centers map on Germany by default
- ✅ Each station represented by a marker
- ✅ Map updates when filtering is applied
- ✅ Markers show station name and city in popup

### Stations List
- ✅ Displays list of stations with name and city
- ✅ Updates based on selected filter
- ✅ Clicking a station zooms to marker on map
- ✅ Highlights selected station

### City Filter
- ✅ Input field with datalist for city selection
- ✅ Filtering affects both list and map markers
- ✅ Clear button to reset filter
- ✅ Shows filtered vs total station count

### Interaction
- ✅ Clicking station in list zooms map to marker
- ✅ Selected station is highlighted in list
- ✅ Clicking marker shows popup with station info

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project was created for a technical interview assignment.

## Contact

For questions about this assignment, contact: mehdi@panto.org

