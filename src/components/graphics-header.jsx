import React from "react";
import { Link } from "react-router-dom";
import EasyBus from "../../src/assets/easybus-btn.png";
import DLTB from "../../src/assets/dltb-btn.png";
import ALPS from "../../src/assets/alps-btn.png";
import NextBus from "../../src/assets/nextbus-btn.png";

import Calendar from "./calendar";

function GraphicsHeaderContent() {
  return (
    <div className='graphics-header'>
      <div className='cal-left'>
        <Calendar />
      </div>

      <div className='graphics-center'>
        <div className='easybus-liners'>
          <Link to='/easybus'>
            <img src={EasyBus} alt='EasyBus Liner' className='liner-btn' />
          </Link>
          <Link to='/dltb'>
            <img src={DLTB} alt='DLTB Liner' className='liner-btn' />
          </Link>
          <Link to='/alps'>
            <img src={ALPS} alt='ALPS Liner' className='liner-btn' />
          </Link>
          <Link to='/nextbus'>
            <img src={NextBus} alt='NextBus Liner' className='liner-btn' />
          </Link>
        </div>
        <h1 className='content-cal'>Content Calendar</h1>
      </div>

      <div className='cal-right'>
        <Calendar />
      </div>
    </div>
  );
}

export default GraphicsHeaderContent;
