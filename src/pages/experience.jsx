import "../App.css";
import PortfolioHeader from "../components/portfolio-header";
import Footer from "../components/footer";
import { Link } from "react-router-dom";
import "./experience.css";

// Logos (already in your project)
import EasyBus from "../../src/assets/exp-easybus.jpg";
import Ahead from "../../src/assets/ahead-btn.png";
import GradSchool from "../../src/assets/pupgs-btn.png";
import aws from "../../src/assets/aws-icon.png";
import gdg from "../../src/assets/exp-gdg.jpg";

function Experience() {
  return (
    <div className='exp-page'>
      <PortfolioHeader />

      <div className='exp-content'>
        <h1 className='uiux-title'>Experience</h1>

        <p className='uiux-description'>
          Experience shaped by real-world projects, collaborative teams, and
          user-focused design. From academic organizations to industry
          internships, I’ve worked across UI/UX and graphic design roles,
          contributing to digital products, visual systems, and experiences
          built for real users and real needs.
        </p>

        <div className='exp-grid'>
          {/* LEFT COLUMN */}
          <div className='exp-column'>
            {/* Easybus */}
            <div className='exp-card'>
              <img src={EasyBus} alt='Easybus PH' className='exp-logo' />
              <div>
                <h3>Graphic Design Intern</h3>
                <p className='exp-company'>Easybus PH Inc. · Internship</p>
                <p className='exp-meta'>
                  May 2025 – Present · Hybrid · Maginhawa, QC
                </p>
              </div>
            </div>

            {/* PUP Graduate School */}
            <div className='exp-card'>
              <img
                src={GradSchool}
                alt='PUP Graduate School'
                className='exp-logo'
              />
              <div>
                <h3>Graduate School Office Student Assistant</h3>
                <p className='exp-company'>
                  Polytechnic University of the Philippines · Internship
                </p>
                <p className='exp-meta'>Sep 2024 – Jun 2025 · On-site</p>
              </div>
            </div>

            {/* AHEAD */}
            <div className='exp-card'>
              <img src={Ahead} alt='AHEAD Tutorial' className='exp-logo' />
              <div>
                <h3>Graphic Design Intern</h3>
                <p className='exp-company'>
                  AHEAD Tutorial and Review Center · Internship
                </p>
                <p className='exp-meta'>Aug 2023 – Oct 2023 · Katipunan, QC</p>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN */}
          <div className='exp-column'>
            {/* GDG */}
            <div className='exp-card'>
              <img src={gdg} alt='GDG PUP' className='exp-logo' />
              <div>
                <h3>UI/UX Cadet</h3>
                <p className='exp-company'>
                  Google Developer Student Clubs – PUP · Apprenticeship
                </p>
                <p className='exp-meta'>Oct 2023 – Oct 2025 · 2 yrs 1 mo</p>

                <p className='exp-subrole'>
                  Senior Graphic Designer <span>· Nov 2024 – Jun 2025</span>
                </p>
              </div>
            </div>

            {/* AWS Cloud Club */}
            <div className='exp-card'>
              <img src={aws} alt='AWS Cloud Club' className='exp-logo' />
              <div>
                <h3>Graphic Designer</h3>
                <p className='exp-company'>AWS Cloud Club PUP</p>
                <p className='exp-meta'>Nov 2024 – Jun 2025 · 8 mos</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Experience;
