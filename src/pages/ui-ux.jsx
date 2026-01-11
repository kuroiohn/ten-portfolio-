import { Link } from "react-router-dom";
import "../App.css";
import "./ui-ux.css";
import PortfolioHeader from "../components/portfolio-header";

// project images
import ResbacMobile from "../assets/resbac-mobile-landing.png";
import ResbacWeb from "../assets/resbac-web-landing.png";
import Pupslp from "../assets/pupslp-landing.png";

function UIUX() {
  return (
    <div className='uiux-page'>
      <PortfolioHeader />

      <div className='uiux-content'>
        <h1 className='uiux-title'>UI / UX Projects</h1>

        <p className='uiux-description'>
          This page showcases my UI/UX design process, including user research,
          wireframing, prototyping, and final visual designs. My focus is on
          creating intuitive, accessible, and visually engaging experiences.
        </p>

        {/* PROJECTS ROW */}
        <div className='uiux-projects'>
          <a
            href='https://www.figma.com/design/4JJ4IvHfKPDIyppYrJaIng/Portfolio--2026?node-id=2-35073&t=Qe8g4LioQpUwY80L-1'
            target='_blank'
            rel='noopener noreferrer'
            className='uiux-project-card'
          >
            <img src={ResbacMobile} alt='Resbac Mobile Application' />
            <h3>Resbac Mobile Application</h3>
            <h5 className='uiux-proj-description'>
              A mobile emergency response application that provides users with
              guided emergency information and real-time assistance. The app
              allows users to send rescue requests, receive alerts, and access
              critical resources during emergency situations.
            </h5>
          </a>

          <a
            href='https://www.figma.com/design/4JJ4IvHfKPDIyppYrJaIng/Portfolio--2026?node-id=1-1415&t=Qe8g4LioQpUwY80L-1'
            target='_blank'
            rel='noopener noreferrer'
            className='uiux-project-card'
          >
            <img src={ResbacWeb} alt='Resbac Website' />
            <h3>Resbac Website</h3>
            <h5 className='uiux-proj-description'>
              A centralized web dashboard connected to the Resbac mobile app,
              designed for monitoring and response coordination. The platform
              visualizes rescue requests on a live map, manages vulnerable user
              data, and controls alerts and push notifications sent to mobile
              users.
            </h5>
          </a>

          <a
            href='https://www.figma.com/design/4JJ4IvHfKPDIyppYrJaIng/Portfolio--2026?node-id=0-1&t=Qe8g4LioQpUwY80L-1'
            target='_blank'
            rel='noopener noreferrer'
            className='uiux-project-card'
          >
            <img src={Pupslp} alt='PUP SLP Landing' />
            <h3>PUP SLP Landing</h3>
            <h5 className='uiux-proj-description'>
              A web-based ticketing system developed for the PUP Sining-Lahi
              Polyrepertory, enabling users to browse events, reserve tickets,
              and manage attendance efficiently through a streamlined booking
              experience.
            </h5>
          </a>
        </div>
      </div>
    </div>
  );
}

export default UIUX;
