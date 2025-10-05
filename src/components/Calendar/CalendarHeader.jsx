import React from 'react';
import { format } from 'date-fns';

const CalendarHeader = ({ currentDate, onPrevMonth, onNextMonth }) => {
  const dateFormat = "MMMM yyyy";
  return (
    <div className="calendar-header">
      <button className="nav-button" onClick={onPrevMonth}>&lt;</button>
      <div className="current-month">
        {format(currentDate, dateFormat)}
      </div>
      <button className="nav-button" onClick={onNextMonth}>&gt;</button>
    </div>
  );
};

export default CalendarHeader;