import { useState, useEffect } from "react";
import "./bigCalendar.css";

import ALPS1 from "../../src/assets/Ohayami1.png";
import ALPS2 from "../../src/assets/Ohayami2.png";
import ALPS3 from "../../src/assets/Ohayami3.png";
import ALPS4 from "../../src/assets/Ohayami4.png";
import ALPS5 from "../../src/assets/Ohayami5.png";
import ALPS6 from "../../src/assets/Ohayami6.png";
import ALPS7 from "../../src/assets/Ohayami7.png";
import ALPS8 from "../../src/assets/Ohayami8.png";
import ALPS9 from "../../src/assets/Ohayami9.png";
import ALPS10 from "../../src/assets/Ohayami10.png";

function BigCalendar() {
  const [activeImage, setActiveImage] = useState(null);

  const days = [
    { label: "Sun", color: "red" },
    { label: "Mon" },
    { label: "Tue" },
    { label: "Wed" },
    { label: "Thu" },
    { label: "Fri" },
    { label: "Sat", color: "blue" },
  ];

  const calendarImages = {
    11: ALPS8,
    5: ALPS2,
    24: ALPS9,
    9: ALPS4,
    17: ALPS5,
    22: ALPS6,
    26: ALPS7,
    0: ALPS1,
    19: ALPS3,
    20: ALPS10,
  };

  // Close overlay on Escape key press
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") setActiveImage(null);
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, []);

  return (
    <>
      <div className='big-calendar'>
        {/* Header */}
        <div className='calendar-header-row'>
          {days.map((day, i) => (
            <div key={i} className={`calendar-header-cell ${day.color || ""}`}>
              {day.label}
            </div>
          ))}
        </div>

        {/* Calendar Grid */}
        <div className='calendar-grid'>
          {Array.from({ length: 35 }).map((_, i) => {
            const dayNumber = i < 31 ? i + 1 : null;

            const isSunday = i % 7 === 0;
            const isSaturday = i % 7 === 6;

            return (
              <div
                key={i}
                className={`calendar-cell ${
                  isSunday ? "sun" : isSaturday ? "sat" : ""
                }`}
              >
                {dayNumber && <span className='day-number'>{dayNumber}</span>}

                {calendarImages[i] && (
                  <img
                    src={calendarImages[i]}
                    alt='ALPS Event'
                    className='calendar-image'
                    onMouseEnter={() => setActiveImage(calendarImages[i])}
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}

export default BigCalendar;
