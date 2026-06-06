import Header from './components/Header';
import Hero from './components/Hero';
import Reviews from './components/Reviews';
import CounterSelection from './components/CounterSelection';
import CustomCakes from './components/CustomCakes';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <CounterSelection />
        <Reviews />
        <CustomCakes />
      </main>
      <Footer />
    </>
  );
}

export default App;
