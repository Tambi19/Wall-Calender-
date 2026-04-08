import { useEffect, useMemo, useState } from "react";
import {
  eachDayOfInterval,
  format,
  startOfMonth,
  startOfWeek,
  addMonths,
} from "date-fns";
import { motion } from "framer-motion";

import Hero from "./Hero";
import CalendarGrid from "./CalenderGrid";
import NotesPanel from "./NotesPanel";
import flipSound from "../assets/flip.mp3";

export default function WallCalendar() {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [hoverDate, setHoverDate] = useState(null);
  const [notes, setNotes] = useState("");
  const [holidays, setHolidays] = useState([]);

  // ✅ Important dates state FIRST
  const [importantDates, setImportantDates] = useState(() => {
    return JSON.parse(localStorage.getItem("importantDates")) || {};
  });

  const monthImages = [
    "https://images.unsplash.com/photo-1511497584788-876760111969",
    "https://images.unsplash.com/photo-1516483638261-f4dbaf036963",
    "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
    "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b",
    "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
    "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
    "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429",
    "https://images.unsplash.com/photo-1470770841072-f978cf4d019e",
    "https://images.unsplash.com/photo-1500534623283-312aade485b7",
    "https://images.unsplash.com/photo-1502082553048-f009c37129b9",
    "https://images.unsplash.com/photo-1441974231531-c6227db76b6e",
    "https://images.unsplash.com/photo-1482192596544-9eb780fc7f66",
  ];

  const monthThemes = {
  0: "bg-gradient-to-br from-orange-50 to-red-100", // Jan
  1: "bg-gradient-to-br from-pink-50 to-purple-100", // Feb
  2: "bg-gradient-to-br from-pink-100 to-yellow-100", // Holi
  3: "bg-gradient-to-br from-green-50 to-emerald-100", // Bihu
  4: "bg-gradient-to-br from-blue-50 to-cyan-100", // Summer
  5: "bg-gradient-to-br from-sky-50 to-blue-100",
  6: "bg-gradient-to-br from-yellow-50 to-orange-100",
  7: "bg-gradient-to-br from-green-50 to-lime-100",
  8: "bg-gradient-to-br from-yellow-100 to-orange-200", // Ganesh
  9: "bg-gradient-to-br from-red-100 to-pink-200", // Durga
  10: "bg-gradient-to-br from-yellow-100 to-amber-300", // Diwali
  11: "bg-gradient-to-br from-cyan-50 to-blue-100", // Christmas
};

  // ✅ Notes persistence
  useEffect(() => {
    const saved = localStorage.getItem("notes");
    if (saved) setNotes(saved);
  }, []);

  useEffect(() => {
    localStorage.setItem("notes", notes);
  }, [notes]);

  // ✅ Important dates persistence
  useEffect(() => {
    localStorage.setItem(
      "importantDates",
      JSON.stringify(importantDates)
    );
  }, [importantDates]);

  useEffect(() => {
  fetchHolidays(currentMonth.getFullYear()).then(setHolidays);
}, [currentMonth]);

  // ✅ Fixed 42 cells every month
  const days = useMemo(() => {
    const start = startOfWeek(startOfMonth(currentMonth));
    const end = new Date(start);
    end.setDate(start.getDate() + 41);

    return eachDayOfInterval({ start, end });
  }, [currentMonth]);

  const fetchHolidays = async (year) => {
  try {
    const res = await fetch(
      `https://date.nager.at/api/v3/PublicHolidays/${year}/IN`
    );

    if (!res.ok) throw new Error("API failed");

    const text = await res.text();
    if (!text) throw new Error("Empty");

    return JSON.parse(text);
  } catch {
    // ✅ fallback for guaranteed demo markers
   return [
  // 🇮🇳 National
  { date: `${year}-01-26`, localName: "Republic Day" },
  { date: `${year}-08-15`, localName: "Independence Day" },
  { date: `${year}-10-02`, localName: "Gandhi Jayanti" },
  { date: `${year}-12-25`, localName: "Christmas" },

  // 🔥 January
  { date: `${year}-01-14`, localName: "Makar Sankranti" },
  { date: `${year}-01-14`, localName: "Pongal" },
  { date: `${year}-01-15`, localName: "Magh Bihu" },
  { date: `${year}-01-13`, localName: "Lohri" },

  // 🌸 February
  { date: `${year}-02-26`, localName: "Maha Shivratri" },
  { date: `${year}-02-02`, localName: "Saraswati Puja" },

  // 🌈 March
  { date: `${year}-03-04`, localName: "Holi" },
  { date: `${year}-03-30`, localName: "Ram Navami" },
  { date: `${year}-03-19`, localName: "Ugadi" },
  { date: `${year}-03-19`, localName: "Gudi Padwa" },

  // 🌾 April
  { date: `${year}-04-14`, localName: "Bohag Bihu" },
  { date: `${year}-04-14`, localName: "Baisakhi" },
  { date: `${year}-04-14`, localName: "Puthandu" },
  { date: `${year}-04-15`, localName: "Vishu" },
  { date: `${year}-04-12`, localName: "Hanuman Jayanti" },

  // ☸️ May
  { date: `${year}-05-12`, localName: "Buddha Purnima" },

  // 🎀 August
  { date: `${year}-08-09`, localName: "Raksha Bandhan" },
  { date: `${year}-08-16`, localName: "Janmashtami" },

  // 🐘 September
  { date: `${year}-09-14`, localName: "Ganesh Chaturthi" },
  { date: `${year}-09-05`, localName: "Onam" },

  // 🙏 October
  { date: `${year}-10-02`, localName: "Kati Bihu" },
  { date: `${year}-10-18`, localName: "Durga Puja" },
  { date: `${year}-10-19`, localName: "Durga Ashtami" },
  { date: `${year}-10-20`, localName: "Dussehra" },

  // 🪔 November
  { date: `${year}-11-08`, localName: "Diwali" },
  { date: `${year}-11-09`, localName: "Govardhan Puja" },
  { date: `${year}-11-10`, localName: "Bhai Dooj" },
  { date: `${year}-11-15`, localName: "Chhath Puja" },
  { date: `${year}-11-24`, localName: "Guru Nanak Jayanti" },

  { date: `${year}-12-01`, localName: "Hornbill Festival" },
];
  }
};

  const playFlipSound = () => {
    const audio = new Audio(flipSound);
    audio.volume = 0.4;
    audio.play();
  };

  const addImportantDate = (day) => {
    const label = prompt("Enter important event / wishlist:");
    if (!label) return;

    const key = format(day, "yyyy-MM-dd");

    setImportantDates((prev) => ({
      ...prev,
      [key]: label,
    }));
  };

  const inRange = (day) => {
    if (!startDate) return false;
    const finalEnd = endDate || hoverDate;
    if (!finalEnd) return false;

    return day > startDate && day < finalEnd;
  };

  const handleDateClick = (day) => {
    if (!startDate || endDate) {
      setStartDate(day);
      setEndDate(null);
      return;
    }

    if (day < startDate) {
      setEndDate(startDate);
      setStartDate(day);
    } else {
      setEndDate(day);
    }
  };

  return (
    <div
  className={`h-screen overflow-hidden p-2 md:p-8 transition-all duration-700 ${
    monthThemes[currentMonth.getMonth()]
  }`}
>
      <div className="max-w-6xl h-[95vh] mx-auto bg-white/90 backdrop-blur-md rounded-3xl shadow-[0_20px_60px_rgba(0,0,0,0.15)] overflow-hidden grid md:grid-cols-2 transition-all duration-700">
        <Hero
  month={format(currentMonth, "MMMM yyyy")}
  currentMonth={currentMonth}
  image={monthImages[currentMonth.getMonth()]}
/>

        <motion.div
          key={format(currentMonth, "MM-yyyy")}
          initial={{
            rotateX: -90,
            opacity: 0,
            scale: 0.95,
            transformPerspective: 1200,
          }}
          animate={{
            rotateX: 0,
            opacity: 1,
            scale: 1,
          }}
          exit={{
            rotateX: 90,
            opacity: 0,
          }}
          transition={{
            duration: 0.8,
            ease: "easeInOut",
          }}
          className="p-4 md:p-8 h-full flex flex-col overflow-hidden"
        >
          {/* Month navigation */}
          <div className="flex justify-between items-center mb-6">
            <button
              onClick={() => {
                playFlipSound();
                setCurrentMonth(addMonths(currentMonth, -1));
              }}
              className="px-4 py-2 bg-gray-100 rounded-xl hover:bg-gray-200"
            >
              ← Prev
            </button>

            <h2 className="font-bold text-xl">
              {format(currentMonth, "MMMM yyyy")}
            </h2>

            <button
              onClick={() => {
                playFlipSound();
                setCurrentMonth(addMonths(currentMonth, 1));
              }}
              className="px-4 py-2 bg-gray-100 rounded-xl hover:bg-gray-200"
            >
              Next →
            </button>
          </div>
          <div className="flex-1 overflow-y-auto">

          <CalendarGrid
            days={days}
            currentMonth={currentMonth}
            startDate={startDate}
            endDate={endDate}
            inRange={inRange}
            onDateClick={handleDateClick}
            onHover={setHoverDate}
            importantDates={importantDates}
            addImportantDate={addImportantDate}
            holidays={holidays}
          />

          <NotesPanel notes={notes} setNotes={setNotes} />
          </div>
        </motion.div>
      </div>
    </div>
  );
}