export default function NotesPanel({ notes, setNotes }) {
  return (
    <div className="mt-6">
      <h2 className="font-semibold mb-2">Notes</h2>
      <textarea
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        placeholder="Write monthly notes..."
        className="w-full min-h-[150px] rounded-2xl border p-4"
      />
    </div>
  );
}