import React from 'react';
import {
  format,
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  isSameMonth,
  isToday,
  isSameDay
} from 'date-fns';

const CalendarGrid = ({ currentDate, events }) => {
  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(currentDate);
  const startDate = startOfWeek(monthStart);
  const endDate = endOfWeek(monthEnd);

  const days = eachDayOfInterval({ start: startDate, end: endDate });
  const daysOfWeek = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const MAX_EVENTS_VISIBLE = 2;

  return (
    <div className="calendar-grid">
      {daysOfWeek.map(day => (
        <div key={day} className="day-name">{day}</div>
      ))}
      {days.map((day, i) => {
        const dayEvents = events
          .filter(event => isSameDay(event.date, day))
          .sort((a, b) => a.date - b.date);

        return (
          <div
            key={i}
            className={`calendar-day ${!isSameMonth(day, monthStart) ? 'disabled' : ''} ${isToday(day) ? 'today' : ''}`}
          >
            <span className="day-number">{format(day, 'd')}</span>
            <div className="events-container">
              {dayEvents.slice(0, MAX_EVENTS_VISIBLE).map(event => (
                <div key={event.id} className="event-item">
                  {format(event.date, 'HH:mm')} - {event.title}
                </div>
              ))}
              {dayEvents.length > MAX_EVENTS_VISIBLE && (
                <div className="more-events">
                  + {dayEvents.length - MAX_EVENTS_VISIBLE} more
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default CalendarGrid;