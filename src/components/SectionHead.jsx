/** Title of a page section, with one optional line and an action at the right. */
function SectionHead({ title, text, action }) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-x-10 gap-y-5 lg:mb-10">
      <div>
        <h2 className="t-section">{title}</h2>
        {text && <p className="t-lead mt-3 max-w-[52ch] text-muted">{text}</p>}
      </div>
      {action}
    </div>
  )
}

export default SectionHead
