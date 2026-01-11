import { Link, useNavigate } from "react-router-dom";
import "./graphics.css";

import PortfolioHeader from "../components/portfolio-header";
import BusSection from "../components/bus-section";

import DLTB1 from "../assets/DLTB1-Off.png";
import DLTB2 from "../assets/DLTB2-Off.png";
import DLTB3 from "../assets/DLTB3-Off.png";
import DLTB4 from "../assets/DLTB4-Off.png";

import DLTBLogo from "../../src/assets/dltb-btn.png";

function Graphics() {
  const navigate = useNavigate();

  return (
    <div className='dltb-page-root'>
      <PortfolioHeader />

      <div className='dltb-upper'>
        <img src={DLTBLogo} className='dltb-page-logo' />
      </div>

      <div className='parent-easybus-liners'>
        <div className='dltb-gallery'>
          <img src={DLTB1} alt='DLTB Graphic 1' className='dltb-image' />
          <img src={DLTB2} alt='DLTB Graphic 2' className='dltb-image' />
          <img src={DLTB3} alt='DLTB Graphic 3' className='dltb-image' />
          <img src={DLTB4} alt='DLTB Graphic 4' className='dltb-image' />
        </div>
      </div>
      <div className='dltb-bus-section'>
        <BusSection />
      </div>
    </div>
  );
}

export default Graphics;
