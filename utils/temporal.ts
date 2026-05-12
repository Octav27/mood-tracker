import { Temporal } from '@js-temporal/polyfill';

// Gets the current week's dates (Monday to Sunday)
export const getCurrentWeekDates = () => {
  const today = Temporal.Now.plainDateISO();
  const dayOfWeek = today.dayOfWeek; // 1 (Mon) to 7 (Sun)
  
  const monday = today.subtract({ days: dayOfWeek - 1 });
  
  const weekDates = [];
  for (let i = 0; i < 7; i++) {
    weekDates.push(monday.add({ days: i }).toString());
  }
  return weekDates;
};

// Formats a date string (YYYY-MM-DD) to a nice display string
export const formatDateDisplay = (dateString: string) => {
  const date = Temporal.PlainDate.from(dateString);
  const options: Intl.DateTimeFormatOptions = { 
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  };
  // @ts-ignore - formatting Temporal is somewhat tricky in older RN, 
  // but we can extract components or use Date conversion for display if needed
  return new Date(dateString).toLocaleDateString('ro-RO', options);
};

export const getDayName = (dateString: string) => {
  const date = Temporal.PlainDate.from(dateString);
  const days = ['Luni', 'Marți', 'Miercuri', 'Joi', 'Vineri', 'Sâmbătă', 'Duminică'];
  return days[date.dayOfWeek - 1];
};

export const getWeekIdentifier = (dateString: string) => {
  const date = Temporal.PlainDate.from(dateString);
  return `${date.year}-${date.weekOfYear}`;
};

export const getTodayString = () => {
  return Temporal.Now.plainDateISO().toString();
};

export const getDatesForWeekId = (weekId: string) => {
  const [yearStr, weekStr] = weekId.split('-');
  const year = parseInt(yearStr);
  const weekNum = parseInt(weekStr);
  
  // Find the first Monday of the year and add (weekNum - 1) weeks
  // This is a simplified approach, ISO weeks can be tricky
  // For university project, we can approximate or use a better logic
  let date = Temporal.PlainDate.from({ year, month: 1, day: 4 }); // Jan 4 is always in week 1
  const dayOfWeek = date.dayOfWeek;
  let monday = date.subtract({ days: dayOfWeek - 1 });
  
  // Now add (weekNum - 1) weeks
  monday = monday.add({ weeks: weekNum - 1 });
  
  const weekDates = [];
  for (let i = 0; i < 7; i++) {
    weekDates.push(monday.add({ days: i }).toString());
  }
  return weekDates;
};
