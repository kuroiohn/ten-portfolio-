import { useNavigate } from "react-router-dom";

import dltbBus from "../../src/assets/DLTB-Bus.png";
import alpsBus from "../../src/assets/ALPS-Bus.png";
import nextBus from "../../src/assets/Nextbus-Bus.png";
import ohayamiBus from "../../src/assets/Ohayami-Bus.png";

import ALPS1 from "../../src/assets/ALPS1.png";
import ALPS2 from "../../src/assets/ALPS2.png";
import ALPS3 from "../../src/assets/ALPS3.png";
import ALPS4 from "../../src/assets/ALPS4.png";
import ALPS5 from "../../src/assets/ALPS5.png";

import NEXTBUS13 from "../../src/assets/NEXTBUS13.png";
import NEXTBUS12 from "../../src/assets/NEXTBUS12.png";
import NEXTBUS3 from "../../src/assets/NEXTBUS3.png";
import NEXTBUS10 from "../../src/assets/NEXTBUS10.png";
import NEXTBUS7 from "../../src/assets/NEXTBUS7.png";

import OHAYAMI1 from "../../src/assets/Ohayami1.png";
import OHAYAMI2 from "../../src/assets/Ohayami6.png";
import OHAYAMI3 from "../../src/assets/Ohayami8.png";
import OHAYAMI4 from "../../src/assets/Ohayami10.png";
import OHAYAMI5 from "../../src/assets/Ohayami9.png";

import DLTB1 from "../assets/DLTB1-Off.png";
import DLTB2 from "../assets/DLTB2-Off.png";
import DLTB3 from "../assets/DLTB3-Off.png";
import DLTB4 from "../assets/DLTB4-Off.png";

import "../pages/graphics.css";

function BusSection() {
  const navigate = useNavigate();

  const goToDLTB = () => navigate("/dltb");
  const goToALPS = () => navigate("/alps");
  const goToOhayami = () => navigate("/ohayami");
  const goToNextBus = () => navigate("/nextbus");

  const buses = [
    {
      name: "DLTB",
      images: [DLTB1, DLTB2, DLTB3, DLTB2, DLTB4],
      mainImage: dltbBus,
      goTo: goToDLTB,
      facebook: "https://www.facebook.com/dltbonline",
      description: "Premium provincial bus service with modern booking flow.",
    },
    {
      name: "Ohayami",
      images: [OHAYAMI1, OHAYAMI3, OHAYAMI2, OHAYAMI4, OHAYAMI5],
      mainImage: ohayamiBus,
      goTo: goToOhayami,
      facebook: "https://www.facebook.com/travel.banaue",
      description:
        "Primarily serves routes to Banaue, Lagawe, and Baguio from Manila.",
    },
    {
      name: "ALPS",
      images: [ALPS1, ALPS2, ALPS5, ALPS4, ALPS3],
      mainImage: alpsBus,
      goTo: goToALPS,
      facebook: "https://www.facebook.com/alpsthebus.ph/",
      description:
        "ALPS The Bus is a prominent provincial bus operator in the Philippines.",
    },
    {
      name: "NextBus",
      images: [NEXTBUS3, NEXTBUS13, NEXTBUS10, NEXTBUS12, NEXTBUS7],
      mainImage: nextBus,
      goTo: goToNextBus,
      facebook: "https://www.facebook.com/nextbus.ph",
      description: "Experience the NEXT level in Bicol Transport",
    },
  ];

  return (
    <div className='bus-section'>
      <div className='bus-flex'>
        {buses.map((bus, idx) => (
          <div key={idx} className='alps-card'>
            <div className='alps-hover-area'>
              <div className='alps-fan'>
                {bus.images.map((img, i) => (
                  <img key={i} src={img} className={`alps-fan-img i${i + 1}`} />
                ))}
              </div>

              <img
                src={bus.mainImage}
                alt={`${bus.name} Bus`}
                className='bus-image'
                onClick={bus.goTo ? bus.goTo : undefined}
              />
            </div>

            <div className='alps-info'>
              <h3>
                <a
                  href={bus.facebook}
                  target='_blank'
                  rel='noopener noreferrer'
                  style={{
                    color: "inherit",
                    textDecoration: "none",
                    cursor: "pointer",
                  }}
                >
                  {bus.name}
                </a>
              </h3>
              <p>{bus.description}</p>
            </div>

            {bus.goTo && (
              <div className='bus-glass-btn' onClick={bus.goTo}>
                {bus.name}
              </div>
            )}

            {!bus.goTo && <div className='bus-glass-btn'>{bus.name}</div>}
          </div>
        ))}
      </div>
    </div>
  );
}

export default BusSection;
