import { useEffect, useRef, useState } from 'react'
import { api } from '../lib/api'

/**
 * State for a form sent to the backend. The server checks the fields, and its
 * messages come back in `errors` under the same names.
 */
export function useApiForm(path, empty, fixed) {
  const [values, setValues] = useState(empty)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle, sending, sent, failed
  const [problem, setProblem] = useState('')
  const [result, setResult] = useState(null)
  const formRef = useRef(null)

  useEffect(() => {
    if (Object.keys(errors).length) formRef.current?.querySelector('[aria-invalid="true"]')?.focus()
  }, [errors])

  const set = (name, value) => setValues((previous) => ({ ...previous, [name]: value }))

  const submit = async (event) => {
    event.preventDefault()
    if (status === 'sending') return
    setStatus('sending')
    try {
      setResult(await api(path, { ...values, ...fixed }))
      setErrors({})
      setValues(empty)
      setStatus('sent')
    } catch (error) {
      setErrors(error.fields ?? {})
      setProblem(error.message)
      setStatus('failed')
    }
  }

  return {
    values,
    errors,
    status,
    problem,
    result,
    set,
    reset: () => setStatus('idle'),
    formProps: { ref: formRef, onSubmit: submit, noValidate: true },
    field: (name) => ({
      id: name,
      value: values[name],
      error: errors[name],
      onChange: (event) => set(name, event.target.value),
    }),
  }
}
