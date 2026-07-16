# Home Security Monitor - Frontend README

React-based dashboard for the DIY Home Security Monitor system.

## Prerequisites

- Node.js 16+
- npm or yarn

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

Starts development server at `http://localhost:3000` with hot module replacement.

## Build

```bash
npm run build
```

Creates optimized production build in `dist/` folder.

## Features

### Dashboard
- Real-time device status overview
- Recent security events (24h window)
- Unacknowledged alerts counter
- Quick statistics

### Device Management
- Register new devices
- View all registered devices
- Update device information
- Delete devices
- Filter devices by room and type

### Event Tracking
- View all security events
- Filter by severity (LOW, MEDIUM, HIGH)
- Acknowledge individual events
- Real-time event timestamps

## API Integration

All API calls are proxied through `/api` to the backend server (configured in vite.config.js).

### Environment Variables

```
VITE_API_URL=http://localhost:8080/api
```

## Component Structure

```
src/
├── components/
│   ├── DeviceCard.jsx       # Device display component
│   ├── DeviceForm.jsx       # Device registration form
│   └── EventCard.jsx        # Event display component
├── pages/
│   ├── Dashboard.jsx        # Main dashboard
│   ├── Devices.jsx          # Device management
│   └── Events.jsx           # Event viewer
├── api.js                   # API client
├── App.jsx                  # Main app component
├── main.jsx                 # Entry point
└── index.css                # Global styles (Tailwind)
```

## Styling

Uses Tailwind CSS for styling with a responsive design approach.

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)

## Deployment

### Production Build
```bash
npm run build
npm run preview
```

### Docker
```bash
docker build -t home-security-frontend .
docker run -p 3000:3000 home-security-frontend
```

## Troubleshooting

### Backend Connection Issues
- Verify backend is running at http://localhost:8080
- Check CORS settings in backend
- Open browser DevTools Network tab to see API calls

### Build Errors
- Clear node_modules: `rm -rf node_modules && npm install`
- Clear cache: `npm cache clean --force`
- Check Node version: `node -v` (should be 16+)

## Next Steps

- Add authentication/login
- Implement real-time updates via WebSocket
- Add charts/graphs for historical data
- Mobile app version
- Alert notifications (email, SMS, push)
- System configuration interface
