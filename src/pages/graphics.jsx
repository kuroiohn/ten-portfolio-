import PortfolioHeader from "../components/portfolio-header";
import Footer from "../components/footer";
import BusSection from "../components/bus-section";

function Graphics() {
  return (
    <div className='graphics-root-talaga'>
      <PortfolioHeader />
      <BusSection /> {/* Reusable bus section */}
      <Footer />
    </div>
  );
}

export default Graphics;
