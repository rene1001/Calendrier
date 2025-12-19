import React from 'react';
import './Calendar.css';

const Calendar = ({ year, onYearChange }) => {
  const months = [
    'Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin',
    'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'
  ];

  const daysOfWeek = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'];

  const getDaysInMonth = (month, year) => {
    return new Date(year, month + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (month, year) => {
    const firstDay = new Date(year, month, 1).getDay();
    return firstDay === 0 ? 6 : firstDay - 1;
  };

  const generateCalendarDays = (month, year) => {
    const daysInMonth = getDaysInMonth(month, year);
    const firstDay = getFirstDayOfMonth(month, year);
    const days = [];

    for (let i = 0; i < firstDay; i++) {
      days.push(null);
    }

    for (let i = 1; i <= daysInMonth; i++) {
      days.push(i);
    }

    return days;
  };

  const handleYearChange = (newYear) => {
    onYearChange(newYear);
  };

  const renderMonth = (month, index) => {
    const days = generateCalendarDays(index, year);
    const today = new Date();
    const isCurrentMonth = today.getFullYear() === year && today.getMonth() === index;
    const currentDay = today.getDate();

    return (
      <div key={index} className="month">
        <h3 className="month-title">{month}</h3>
        <div className="calendar-grid">
          <div className="days-header">
            {daysOfWeek.map(day => (
              <div key={day} className="day-header">{day}</div>
            ))}
          </div>
          <div className="days-grid">
            {days.map((day, dayIndex) => (
              <div
                key={dayIndex}
                className={`day ${day === null ? 'empty' : ''} ${
                  isCurrentMonth && day === currentDay ? 'today' : ''
                }`}
              >
                {day}
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="calendar">
      <div className="year-navigation">
        <button 
          onClick={() => handleYearChange(year - 1)}
          className="year-button"
        >
          ←
        </button>
        <h2 className="year-title">{year}</h2>
        <button 
          onClick={() => handleYearChange(year + 1)}
          className="year-button"
        >
          →
        </button>
      </div>
      
      <div className="months-grid">
        {months.map((month, index) => renderMonth(month, index))}
      </div>
    </div>
  );
};

export default Calendar;
