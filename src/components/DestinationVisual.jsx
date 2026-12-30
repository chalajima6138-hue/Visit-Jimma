import Basketry from './Basketry'

/** A place's photograph, or a basketry pattern when no licensed photo exists. */
function DestinationVisual({ image, alt, seed, className = '', ...props }) {
  if (!image) return <Basketry seed={seed} className={className} />
  return <img src={image} alt={alt} loading="lazy" decoding="async" className={className} {...props} />
}

export default DestinationVisual
