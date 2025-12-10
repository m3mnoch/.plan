import { Header, Footer } from './components/layout';
import {
  Hero,
  About,
  Markets,
  WhyGravix,
  Products,
  Partnership,
  CTABlock,
} from './components/sections';

function App() {
  return (
    <div className="min-h-screen bg-gravix-white">
      <Header />
      <main>
        <Hero />
        <About />
        <Markets />
        <WhyGravix />
        <Products />
        <Partnership />
        <CTABlock />
      </main>
      <Footer />
    </div>
  );
}

export default App;
