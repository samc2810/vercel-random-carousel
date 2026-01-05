# Random Pictures Carousel

This project is a simple web application that displays a carousel of random images.

## Project Structure

- `index.html`: The main HTML file containing the carousel container and control buttons.
- `script.js`: JavaScript logic to:
  - Generate 10 random image URLs using `picsum.photos`.
  - Dynamically create image slides.
  - Manage the fade transition between slides.
  - Handle manual navigation via on-screen buttons and keyboard arrow keys.
  - Toggle full-screen mode.
  - Automatically advance through the slides every 30 seconds (timer resets on manual interaction).
- `style.css`: CSS styling for:
  - A dark theme with a large, centered carousel (80% viewport).
  - Absolute positioning of slides to support fade transitions.
  - Styling for the "Previous", "Next", and "Full Screen" buttons.

## Functionality

1.  **Initialization**: 10 random images are fetched and loaded into the DOM.
2.  **Display**: Images take up 80% of the screen. The application uses a dark theme.
3.  **Navigation**:
    *   **Auto-play**: Slides change automatically every 30 seconds.
    *   **Buttons**: "<" (Previous) and ">" (Next) buttons allow manual control. They appear dynamically when the mouse hovers over the left or right sides of the carousel.
    *   **Keyboard**: Left and Right arrow keys control the slides.
4.  **Transitions**: Slides transition using a smooth fade effect (opacity change).
5.  **Full Screen**: A button allows users to toggle full-screen mode for an immersive experience.