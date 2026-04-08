const API_KEY = import.meta.env.VITE_CALENDARIFIC_API_KEY;

export async function fetchHolidays(year) {
  const res = await fetch(
    `https://calendarific.com/api/v2/holidays?api_key=${API_KEY}&country=IN&year=${year}`
  );

  const data = await res.json();
  return data.response.holidays;
}