export default function NotesPanel({ notes, setNotes }) {
  return (
    <div className="mt-3 md:mt-4">
      <h2 className="font-semibold text-sm md:text-base mb-2">
        Notes
      </h2>

      <textarea
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        placeholder="Write monthly notes..."
        className="
          w-full
          h-[80px] md:h-[100px]
          rounded-2xl
          border
          border-gray-300
          p-3 md:p-4
          text-sm md:text-base
          resize-none
          focus:outline-none
          focus:ring-2
          focus:ring-blue-300
        "
      />
    </div>
  );
}