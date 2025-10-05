import React, { useState, useEffect } from 'react';
import { addMonths, subMonths } from 'date-fns';
import CalendarHeader from './CalendarHeader';
import CalendarGrid from './CalendarGrid';
import rawEvents from '../../data/events.json';
import './calendar.css';

const Calendar = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [events, setEvents] = useState([]);

  useEffect(() => {
    const parsedEvents = rawEvents.map(event => ({
      ...event,
      date: new Date(event.date + 'T' + event.time)
    }));
    setEvents(parsedEvents);
  }, []);

  const handleNextMonth = () => {
    setCurrentDate(addMonths(currentDate, 1));
  };

  const handlePrevMonth = () => {
    setCurrentDate(subMonths(currentDate, 1));
  };

  return (
    <div className="calendar">
      <CalendarHeader
        currentDate={currentDate}
        onNextMonth={handleNextMonth}
        onPrevMonth={handlePrevMonth}
      />
      <CalendarGrid currentDate={currentDate} events={events} />
    </div>
  );
};

export default Calendar;