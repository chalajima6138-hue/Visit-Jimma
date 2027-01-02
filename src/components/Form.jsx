import Button from './Button'

export function FieldError({ id, children }) {
  return children ? <p id={id} className="mt-1.5 text-[0.9375rem] font-medium text-cherry">{children}</p> : null
}

/** Labelled input or textarea with its error underneath. */
export function Field({ id, label, hint, error, multiline, ...props }) {
  const Control = multiline ? 'textarea' : 'input'
  const described = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(' ')
  return (
    <div>
      <label htmlFor={id} className="label">{label}</label>
      {hint && <p id={`${id}-hint`} className="-mt-1 mb-2 text-[0.9375rem] text-muted">{hint}</p>}
      <Control id={id} name={id} aria-invalid={Boolean(error)} aria-describedby={described || undefined} className="field" {...props} />
      <FieldError id={`${id}-error`}>{error}</FieldError>
    </div>
  )
}

/** Send button, the field only bots fill in, and what went wrong if anything. */
export function FormEnd({ form, label, note }) {
  const sending = form.status === 'sending'
  return (
    <div>
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute -left-[9999px]"
        value={form.values.website ?? ''}
        onChange={(event) => form.set('website', event.target.value)}
      />
      <Button type="submit" aria-disabled={sending}>{sending ? 'Sending' : label}</Button>
      <p role="alert" className="mt-3 font-medium text-cherry empty:hidden">{form.status === 'failed' ? form.problem : ''}</p>
      {note && <p className="mt-3 max-w-[56ch] text-[0.9375rem] text-muted">{note}</p>}
    </div>
  )
}

const focusIt = (el) => el?.focus()

/** Replaces a form once it has been sent. */
export function FormSent({ title, children, again, onAgain }) {
  return (
    <div ref={focusIt} tabIndex={-1} role="status" className="rounded-[10px] bg-mist p-7 outline-none md:p-9">
      <h2 className="t-item">{title}</h2>
      <p className="mt-2 max-w-[52ch] leading-relaxed text-muted">{children}</p>
      <Button variant="outline" className="mt-6" onClick={onAgain}>{again}</Button>
    </div>
  )
}
