🚀 StellarDash | Space Operations Command Center
StellarDash is a high-performance space monitoring platform built with React 19, Tailwind CSS v4, and Framer Motion. The application integrates real-time NASA data and global satellite tracking services to deliver an immersive "Mission Control" experience with a cutting-edge Glassmorphism aesthetic.

🛠️ Technical Stack
Core: React.js + Vite (optimized for speed)

Styling: Tailwind CSS v4 (Custom Glassmorphism & PostCSS)

Animations: Framer Motion (Orchestrated entry transitions & glitch effects)

Data Visualization: Recharts (Real-time telemetry streaming)

External APIs:

NASA APOD: Hybrid multimedia feed (Images, YouTube, and native MP4 support).

WhereTheISS: Real-time International Space Station geolocation.

🌟 Key Features
1. Telemetry Console
Live Orbital Feed: Dynamic line charts simulating real-time velocity updates.

System Vital Signs: Animated progress bars monitoring Fuel, Oxygen, and Energy levels with "glow" effects.

Event Log Terminal: A specialized mono-spaced auto-scrolling log for system events and mission updates.

2. Deep Space Media Archive
Smart Media Detection: Intelligent rendering logic that distinguishes between high-res images, YouTube embeds, and native .mp4 video files.

Interactive Lightbox: Full-screen modal expansion with background blur and native download functionality for mission assets.

3. ISS Real-Time Tracker
Mercator Projection Tracking: Precise mapping of the ISS position using live Latitude/Longitude data.

Interactive Radar Overlay: A custom crosshair system that calculates and displays geographic coordinates based on user cursor position.

Telemetry Widgets: Instant display of current altitude, velocity, and signal strength.

🚀 Installation & Setup
Clone the repository:

Bash
git clone https://github.com/your-username/stellar-dash.git
Install dependencies:

Bash
npm install
Environment Variables:
Create a .env file in the root directory:

Fragmento de código
VITE_NASA_KEY=your_nasa_api_key_here
Start the development server:

Bash
npm run dev
📐 Project Architecture
The project follows a component-based architecture for maximum reusability:

Sidebar.jsx: Stateful navigation and tab management.

TelemetryChart.jsx: Real-time data visualization logic.

NasaArchive.jsx: Hybrid media rendering and modal management.

IssTracker.jsx: Geospatial mapping and coordinate conversion.

📸 Final Preview

<img width="1860" height="902" alt="image" src="https://github.com/user-attachments/assets/8f527142-abb6-471b-9192-53b941670ffb" />
<img width="1852" height="908" alt="image" src="https://github.com/user-attachments/assets/206f9413-d714-4845-bbf4-23d7bc8a1a6d" />
<img width="1855" height="763" alt="image" src="https://github.com/user-attachments/assets/e819f200-3fc1-4f84-beed-28f497a69d09" />

Developed with 🛸 by Andres Briceño
