/** Single-choice filter buttons. */
function Chips({ options, value, onChange, label }) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {options.map((option) => (
        <button
          key={option}
          type="button"
          aria-pressed={option === value}
          onClick={() => onChange(option)}
          className={`min-h-11 rounded-full border px-4 text-[0.9375rem] font-medium transition-colors duration-200 ${
            option === value ? 'border-ink bg-ink text-white' : 'border-line hover:border-ink'
          }`}
        >
          {option}
        </button>
      ))}
    </div>
  )
}

export default Chips
