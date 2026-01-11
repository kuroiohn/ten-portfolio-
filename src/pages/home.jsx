import "./../App.css";
import Spacer from "./../components/spacer";
import React, { useEffect, useState, useRef } from "react";

// Icons
import Ahead from "../../src/assets/ahead-btn.png";
import GradSchool from "../../src/assets/pupgs-btn.png";
import EasyBus from "../../src/assets/easybus-home-btn.png";

import Photoshop from "../../src/assets/ps-icon.png";
import Illustrator from "../../src/assets/ai-icon.png";
import Figma from "../../src/assets/figma-icon.png";
import PremierePro from "../../src/assets/pr-icon.png";
import ReactPic from "../../src/assets/react-icon.png";
import GithubPic from "../../src/assets/github-logo.png";
import CPic from "../../src/assets/c-prog-logo.png";

import UIUX from "../../src/assets/UIUX-Btn.png";
import GraphicDesign from "../../src/assets/Graphics-Btn.png";
import PubMat from "../../src/assets/Pubmat-Btn.png";
import aws from "../../src/assets/aws-icon.png";
import gdg from "../../src/assets/gdg-icon.png";
import PoleOn from "../../src/assets/post-asset-on.png";

import { Link } from "react-router-dom";
import PortfolioHeader from "./../components/portfolio-header";
import Footer from "./../components/footer";
import TypewriterText from "./../components/typewriter";

const text = "Hello!";
const rand = (min, max) => Math.random() * (max - min) + min;
const randomColor = () => `hsl(${Math.floor(rand(0, 360))}, 80%, 55%)`;

function Home() {
  const [showPage, setShowPage] = useState(false);
  const [showStreet, setShowStreet] = useState(false);
  const [posterFlicker, setPosterFlicker] = useState(true);
  const [showIntroPoster, setShowIntroPoster] = useState(true);
  const intervalRef = useRef(null);

  const randomizeLetters = (el) => {
    intervalRef.current = setInterval(() => {
      el.querySelectorAll(".letter").forEach((span) => {
        span.style.color = randomColor();
      });
    }, 400);
  };

  const resetLetters = () => clearInterval(intervalRef.current);

  useEffect(() => {
    const flickerDuration = 500; // duration of flicker

    // Stop flicker and remove intro poster
    const flickerTimer = setTimeout(() => {
      setPosterFlicker(false);
      setShowIntroPoster(false);
    }, flickerDuration);

    // Fade in page content after flicker
    const pageTimer = setTimeout(() => setShowPage(true), flickerDuration);

    // Show street buttons slightly after page fades in
    const streetTimer = setTimeout(
      () => setShowStreet(true),
      flickerDuration + 300
    );

    return () => {
      clearTimeout(flickerTimer);
      clearTimeout(pageTimer);
      clearTimeout(streetTimer);
    };
  }, []);

  return (
    <div className='App'>
      <PortfolioHeader />

      {/* Intro poster flicker above overlay */}

      {showIntroPoster && (
        <div className='poster-flicker'>
          <Spacer width={200} />
          <div className='left-poster'></div>
          <div className='poster-container-intro'>
            <img
              src={PoleOn}
              alt='poster asset'
              className={`poster-asset visible pole-lit ${
                posterFlicker ? "flicker" : ""
              }`}
            />
          </div>
        </div>
      )}

      {/* Black overlay */}
      {/*
      <div className={`intro-black ${showPage ? "hide" : ""}`} />
      */}

      {/* Page content */}
      <div className={`parent-container reveal ${showPage ? "show" : ""}`}>
        <div className='left-container'>
          <Spacer height={0} />

          <p
            className='hello'
            onMouseEnter={(e) => randomizeLetters(e.currentTarget)}
            onMouseLeave={(e) => resetLetters(e.currentTarget)}
          >
            {text.split("").map((char, i) => (
              <span key={i} className='letter' style={{ "--i": i }}>
                {char}
              </span>
            ))}
          </p>

          <TypewriterText />

          <Spacer height={20} />

          <p className='text-content'>Internship Experience</p>
          <div className='intern-btns'>
            <Spacer width={0} />

            <a
              href='https://www.ahead.com.ph/'
              target='_blank'
              rel='noreferrer'
            >
              <img src={Ahead} alt='AHEAD' className='intern-btn-img' />
            </a>

            <a
              href='https://www.pup.edu.ph/graduate/'
              target='_blank'
              rel='noreferrer'
            >
              <img
                src={GradSchool}
                alt='PUP Graduate School'
                className='gs-img'
              />
            </a>

            <a href='https://easybus.ph/' target='_blank' rel='noreferrer'>
              <img src={EasyBus} alt='EasyBus' className='easybus-img' />
            </a>

            <Spacer width={0} />
          </div>

          <Spacer height={20} />

          <p className='text-content'>Expertise</p>
          <div className='expertise-btn'>
            <img src={Photoshop} alt='Photoshop' className='expertise-icon' />
            <img
              src={Illustrator}
              alt='Illustrator'
              className='expertise-icon'
            />
            <img src={Figma} alt='Figma' className='expertise-icon' />
            <img
              src={PremierePro}
              alt='Premiere Pro'
              className='expertise-icon'
            />
            <Spacer width={10} />
            <img src={GithubPic} alt='Github' className='expertise-icon' />
            <Spacer width={0} />
            <img src={ReactPic} alt='Premiere Pro' className='expertise-icon' />
            <Spacer width={20} />
            <img src={CPic} alt='Premiere Pro' className='expertise-icon' />
          </div>

          <Spacer height={20} />

          <div className='organizations'>
            <img src={gdg} alt='gdg' className='org-icons' />
            <img src={aws} alt='aws' className='org-icons' />
          </div>
        </div>

        <div className='right-container'>
          <div className={`street-btns ${showStreet ? "show-street" : ""}`}>
            <Spacer height={80} />

            <Link to='/graphics' aria-label='Go to Graphic Design page'>
              <img
                src={GraphicDesign}
                alt='Graphic Design'
                className='street-icon'
              />
            </Link>

            <Link to='/ui-ux' aria-label='Go to UI/UX page'>
              <img src={UIUX} alt='UI/UX' className='street-icon' />
            </Link>

            <Link to='/graphics' aria-label='Go to Publication Materials page'>
              <img
                src={PubMat}
                alt='Publication Materials'
                className='street-icon'
              />
            </Link>
          </div>

          <div className='pole'>
            <img
              src={PoleOn}
              alt='poster asset'
              className={`poster-asset visible pole-lit ${
                posterFlicker ? "flicker" : ""
              }`}
            />
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default Home;
