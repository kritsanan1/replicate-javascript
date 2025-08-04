
# Mobile Integration

This directory contains mobile-optimized examples for using the Replicate JavaScript client in mobile web applications.

## Features

- Touch-friendly interface with 44px minimum touch targets
- Responsive design that works on all screen sizes
- Optimized performance for mobile devices
- Local storage for API token persistence
- Progressive Web App ready
- Handles mobile-specific concerns like backgrounding

## Files

- `index.html` - Basic mobile interface for running models
- `streaming.html` - Real-time streaming interface optimized for mobile
- `package.json` - Dependencies and scripts for testing

## Mobile Optimizations

### Performance
- Batched event processing to prevent UI blocking
- Yielding control to allow UI updates
- Automatic stream stopping when app is backgrounded
- Memory-conscious output handling

### UX
- Large touch targets (44px minimum)
- Viewport meta tag to prevent zooming
- Loading states and progress indicators
- Error handling with user-friendly messages
- Auto-save API tokens

### Technical
- Uses `0.0.0.0` for server binding when needed
- Handles mobile network connectivity issues
- Optimized for both iOS and Android browsers
- Works offline for cached resources

## Usage

1. Open `index.html` or `streaming.html` in a mobile browser
2. Enter your Replicate API token
3. Enter a prompt and tap Generate/Start Streaming
4. View real-time results

## Development

```bash
npm run dev  # Start local server on port 8080
npm test     # Run mobile browser tests
```

## Browser Support

- iOS Safari 12+
- Android Chrome 80+
- Mobile Firefox 68+
- Samsung Internet 10+
