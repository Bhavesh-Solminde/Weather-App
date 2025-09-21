import WeatherApp from "./weatherApp";
import { CustomThemeProvider } from "./ThemeContext";

function App() {
  return (
    <CustomThemeProvider>
      <WeatherApp />
    </CustomThemeProvider>
  );
}

export default App;
