import { useEffect, useRef, useState } from "react";
import "./graphics.css";

import PortfolioHeader from "../components/portfolio-header";
import Footer from "../components/footer";

import Calendar from "../components/calendar";
import BigCalendar from "../components/big-calendar";

import DLTB1 from "../assets/DLTB1-Off.png";
import DLTB2 from "../assets/DLTB2-Off.png";
import DLTB3 from "../assets/DLTB3-Off.png";
import DLTB4 from "../assets/DLTB4-Off.png";

import DLTBLogo from "../../src/assets/dltb-btn.png";
import ALPSLogo from "../../src/assets/alps-btn.png";

import BusSection from "../components/bus-section";

function Graphics() {
  const calendarRef = useRef(null);
  const [showCalendar, setShowCalendar] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShowCalendar(true);
        }
      },
      { threshold: 0.2 }
    );

    if (calendarRef.current) observer.observe(calendarRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <div className='graphics-root'>
      <PortfolioHeader />

      {/* ========================= */}
      {/* SECTION 2 — CALENDAR PAGE */}
      {/* ========================= */}

      <section
        ref={calendarRef}
        className={`graphics-section calendar-section ${
          showCalendar ? "show" : ""
        }`}
      >
        <div className='graphics-header'>
          <div className='cal-left'>
            <Calendar />
          </div>

          <div className='graphics-center'>
            <h1 className='content-cal'>Content Calendar</h1>
            <div className='alps-wrapper'>
              <img src={ALPSLogo} className='alps-page-logo' />
            </div>
          </div>

          <div className='cal-right'>
            <Calendar />
          </div>
        </div>

        <div className='main-calendar'>
          <BigCalendar className='anak-main-calendar' />
        </div>
      </section>
      <div className='alps-bus-section'>
        <BusSection />
      </div>
    </div>
  );
}

export default Graphics;
