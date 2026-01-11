import React from "react";
import "./calendar.css";

function Calendar() {
  const today = new Date();
  const day = today.getDate();
  const month = today.toLocaleString("default", { month: "long" });
  const year = today.getFullYear();

  const firstDayOfMonth = new Date(year, today.getMonth(), 1).getDay();
  const daysInMonth = new Date(year, today.getMonth() + 1, 0).getDate();

  const days = [];

  // Empty slots before first day
  for (let i = 0; i < firstDayOfMonth; i++) {
    days.push(<div key={`empty-${i}`} className='day empty' />);
  }

  // Month days
  for (let i = 1; i <= daysInMonth; i++) {
    days.push(
      <div key={i} className={`day ${i === day ? "today" : ""}`}>
        {i}
      </div>
    );
  }

  return (
    <div className='parent-calendar'>
      <div className='calendar'>
        {/* Header */}
        <div className='calendar-header'>
          <span className='calendar-day'>{day}</span>
          <span className='calendar-month'>| {month}</span>
        </div>

        {/* Week labels */}
        <div className='weekdays'>
          {["S", "M", "T", "W", "T", "F", "S"].map((d) => (
            <div key={d} className='weekday'>
              {d}
            </div>
          ))}
        </div>

        {/* Days */}
        <div className='days-grid'>{days}</div>
      </div>
    </div>
  );
}

export default Calendar;
