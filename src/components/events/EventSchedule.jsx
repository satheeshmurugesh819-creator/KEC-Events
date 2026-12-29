export default function EventSchedule({ schedule }) {
  return (
    <ol className="relative space-y-0 border-l-2 border-brand-100 pl-6 md:pl-8">
      {schedule.map((item, index) => (
        <li key={index} className="relative pb-7 last:pb-0">
          <span
            className={`absolute -left-[1.9rem] top-1 h-4 w-4 rounded-full border-[3px] border-white bg-brand-500 shadow-sm md:-left-[2.35rem] ${
              index === schedule.length - 1 ? 'bg-accent-500' : 'bg-brand-500'
            }`}
          />
          <span className="block font-display text-sm font-bold text-brand-700">
            {item.time}
          </span>
          <p className="mt-1 text-sm leading-relaxed text-slate-600">{item.activity}</p>
        </li>
      ))}
    </ol>
  );
}