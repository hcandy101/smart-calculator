# Smart Calculator

A browser-based calculator built with JavaScript, featuring structured state management, input validation, and both keyboard and button interaction.

## Features

- Button and keyboard input support
- Real-time expression display
- Input validation (prevents incomplete calculations)
- Error handling (e.g., division by zero)
- Stateful logic for multi-step calculations

## Tech Used

- HTML
- CSS
- JavaScript (vanilla)

## How It Works

The calculator tracks:

- `a`: first number
- `b`: second number
- `operation`: selected operator

User input dynamically updates state and display. Calculations are performed using a mapped operations object, keeping logic clean and extensible.

## Run Locally

1. Download or clone the repository
2. Open `index.html` in your browser

## Future Improvements

- Calculation history
- Improved UI/UX
- Support for decimals
- Keyboard shortcuts display
