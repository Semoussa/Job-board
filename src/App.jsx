import Header from "./assets/Components/Header";
import Jobs from "./assets/Components/Jobs";
import Footer from "./assets/Components/Footer";
import "./App.css";

function App() {
  return (
    <>
      <div className="header">
        <Header />
      </div>
      <div>
        <Jobs />
      </div>
      <div>
        <Footer footer="Made with React at Le Reacteur by Seydy SAMB" />
      </div>
    </>
  );
}

export default App;
