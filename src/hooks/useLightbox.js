import { useState } from 'react'

/** State for ImageLightbox: spread `props` on it and call `open(index)`. */
export function useLightbox(items) {
  const [index, setIndex] = useState(null)
  const step = (by) => setIndex((i) => (i === null ? null : (i + by + items.length) % items.length))

  return {
    open: setIndex,
    props: {
      items,
      activeIndex: index,
      onClose: () => setIndex(null),
      onPrev: () => step(-1),
      onNext: () => step(1),
    },
  }
}
