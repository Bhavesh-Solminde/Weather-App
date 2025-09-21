# Weather App

A React-based weather application that provides real-time weather information for any city using the OpenWeatherMap API.

## Features

- Search weather by city name
- Display current temperature, humidity, and weather conditions
- Beautiful Material-UI interface
- Responsive design
- Dynamic weather images based on conditions

## Setup Instructions

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository:

   ```bash
   git clone <repository-url>
   cd weatherApp
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Set up environment variables:

   - Copy `.env.example` to `.env`:
     ```bash
     cp .env.example .env
     ```
   - Get your API key from [OpenWeatherMap](https://openweathermap.org/api)
   - Replace `your_api_key_here` in `.env` with your actual API key:
     ```
     VITE_OPENWEATHER_API_KEY=your_actual_api_key_here
     ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open your browser and navigate to `http://localhost:5173`

## Environment Variables

The application requires the following environment variable:

- `VITE_OPENWEATHER_API_KEY`: Your OpenWeatherMap API key

## Technologies Used

- React 18
- Vite
- Material-UI (MUI)
- OpenWeatherMap API

## License

This project is open source and available under the [MIT License](LICENSE).te

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
