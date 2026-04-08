import { useState } from "react";
import { format, isSameDay, isSameMonth } from "date-fns";

export default function CalendarGrid({
  days,
  currentMonth,
  startDate,
  endDate,
  inRange,
  onDateClick,
  onHover,
  importantDates,
  addImportantDate,
  holidays = [],
}) {
  const [selectedFestival, setSelectedFestival] = useState(null);
  

 const getFestivalIcon = (name = "") => {
  // 🇮🇳 National
  if (name.includes("Republic")) return "🟢🇮🇳";
  if (name.includes("Independence")) return "🟢🇮🇳";
  if (name.includes("Gandhi")) return "🕊️";

  // 🌾 Bihu festivals
  if (name.includes("Bohag Bihu")) return "🌾";
  if (name.includes("Magh Bihu")) return "🔥";
  if (name.includes("Kati Bihu")) return "🪔";

  // 🌈 Color festivals
  if (name.includes("Holi")) return "🌈";

  // 🪔 Light festivals
  if (name.includes("Diwali")) return "🪔";
  if (name.includes("Govardhan")) return "🐄";

  // 🙏 Pujas
  if (name.includes("Durga")) return "🙏";
  if (name.includes("Lakshmi")) return "💰";
  if (name.includes("Saraswati")) return "📚";
  if (name.includes("Chhath")) return "🌞";

  // 🐘 Hindu gods
  if (name.includes("Ganesh")) return "🐘";
  if (name.includes("Janmashtami")) return "🦚";
  if (name.includes("Ram Navami")) return "🏹";
  if (name.includes("Hanuman")) return "🐒";

  // 🌸 Regional new years
  if (name.includes("Ugadi")) return "🌸";
  if (name.includes("Gudi Padwa")) return "🏳️";
  if (name.includes("Puthandu")) return "🌺";
  if (name.includes("Vishu")) return "🌼";

  // 🌾 Harvest
  if (name.includes("Pongal")) return "🍚";
  if (name.includes("Makar Sankranti")) return "🪁";
  if (name.includes("Lohri")) return "🔥";
  if (name.includes("Onam")) return "🌼";
  if (name.includes("Baisakhi")) return "🌾";

  // 🎄 Other religions
  if (name.includes("Christmas")) return "🎄";
  if (name.includes("Eid")) return "🌙";
  if (name.includes("Guru Nanak")) return "☬";
  if (name.includes("Buddha")) return "☸️";
  if (name.includes("Mahavir")) return "🪷";

  return "🎉";
};
  return (
    <div>
      {/* Week Names */}
      <div className="grid grid-cols-7 gap-1 md:gap-2 mb-2 md:mb-3 text-center text-[11px] md:text-sm font-semibold text-gray-500">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
          <div key={day}>{day}</div>
        ))}
      </div>

      {/* Calendar Dates */}
      <div className="grid grid-cols-7 gap-1 md:gap-2">
        {days.map((day) => {
          const isStart = startDate && isSameDay(day, startDate);
          const isEnd = endDate && isSameDay(day, endDate);
          const dateKey = format(day, "yyyy-MM-dd");

          const importantLabel = importantDates?.[dateKey];

          const holiday = holidays.find((h) => h.date === dateKey);

          return (
            <button
              key={day.toISOString()}
              onClick={() => onDateClick(day)}
              onDoubleClick={() => addImportantDate(day)}
              onMouseEnter={() => onHover(day)}
              className={`relative aspect-square rounded-lg md:rounded-xl text-sm md:text-base transition-all duration-300 ${
                isStart || isEnd
                  ? "bg-blue-600 text-white scale-105 shadow-lg"
                  : inRange(day)
                  ? "bg-blue-100 border border-blue-200"
                  : isSameMonth(day, currentMonth)
                  ? "bg-gray-50 hover:bg-gray-100"
                  : "bg-gray-50 text-gray-300"
              }`}
            >
              {format(day, "d")}

              {/* 🔴 Personal important event */}
              {importantLabel && (
                <span className="absolute top-2 right-2 h-2 w-2 bg-red-500 rounded-full" />
              )}

              {/* 🎉 Festival icon */}
             {holiday && (
  <span
    onClick={(e) => {
      e.stopPropagation();
      setSelectedFestival(holiday);
    }}
    className="absolute bottom-0.5 left-0.5 text-[10px] md:text-sm cursor-pointer hover:scale-110 transition-transform"
  >
    {getFestivalIcon(holiday.localName)}
  </span>
)}
            </button>
          );
        })}
      </div>

      {/* 🎊 Festival Modal */}
      {selectedFestival && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl p-6 max-w-sm w-full shadow-2xl">
            <h2 className="text-2xl font-bold mb-2">
              {getFestivalIcon(selectedFestival.localName)}{" "}
              {selectedFestival.localName}
            </h2>

            <p className="text-gray-600 mb-3">
              📅 {selectedFestival.date}
            </p>

            <p className="text-sm text-gray-500">
              National / Festival Holiday
            </p>

            <button
              onClick={() => setSelectedFestival(null)}
              className="mt-5 px-4 py-2 bg-blue-500 text-white rounded-xl hover:bg-blue-600"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}