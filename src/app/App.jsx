
import LoadingScreen from "../components/LoadingScreen";
import { useState, useEffect } from "react";
import { BrowserRouter } from "react-router-dom";
import RouteManager from "../routes/RouteManager";

function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return <LoadingScreen />;
  }

  return (
    <BrowserRouter>
      <RouteManager />
    </BrowserRouter>
  );
}

export default App;