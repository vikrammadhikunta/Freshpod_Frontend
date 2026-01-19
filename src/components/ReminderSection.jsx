import { RiCalendarEventLine, RiToolsFill } from "react-icons/ri";

export default function ReminderSection() {
  return (
    <div className="w-full flex justify-center py-8 px-4">
      <div className="w-full max-w-4xl bg-[#E9F8F5] border border-[#C7E7DF] rounded-xl p-6 flex items-center justify-between gap-6">
        
        {/* Left Icon */}
        <div className="flex-shrink-0">
          <div className="w-12 h-12 rounded-full bg-[#D3F3EB] flex items-center justify-center">
            <RiCalendarEventLine className="text-2xl text-[#00977B]" />
          </div>
        </div>

        {/* Middle Info */}
        <div className="flex flex-col flex-1">
          <div className="text-gray-800 font-semibold text-lg">
            Next Cleaning Due
          </div>
          <div className="text-[#00977B] text-2xl font-bold mt-1">
            In 3 months
          </div>
          <div className="text-gray-600 text-sm mt-1">
            12 July 2026
          </div>

          {/* CTA */}
          <button className="mt-4 bg-[#00977B] hover:bg-[#008369] transition text-white font-medium rounded-lg py-3 w-full flex items-center justify-center gap-2">
            <RiToolsFill />
            Book Cleaning Now
          </button>
        </div>

        {/* Reminder Toggle */}
        <div className="flex items-center gap-2">
          <span className="text-gray-700 text-sm whitespace-nowrap">Reminders</span>
          <label className="relative inline-flex items-center cursor-pointer">
            <input type="checkbox" className="sr-only peer" defaultChecked />
            <div className="w-12 h-6 bg-gray-300 peer-checked:bg-[#00977B] rounded-full transition-all"></div>
            <div className="absolute left-0.5 top-0.5 w-5 h-5 bg-white rounded-full transition-all peer-checked:translate-x-6"></div>
          </label>
        </div>

      </div>
    </div>
  );
}
