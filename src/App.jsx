import { companyData } from "./data/companyData";
import "./App.css";

function App() {
  return (
    <main className="app">
      <h1>{companyData.name}</h1>
      <p>{companyData.tagline}</p>
      <p>{companyData.description}</p>
    </main>
  );
}

export default App;