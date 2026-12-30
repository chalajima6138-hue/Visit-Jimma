import { Camera, Coffee, Landmark, Mountain, Trees, Waves } from 'lucide-react'

const CATEGORY_ICONS = {
  'Historical Heritage': Landmark,
  History: Landmark,
  'Modern City Attractions': Landmark,
  'Coffee Tourism': Coffee,
  Coffee: Coffee,
  'Nature and Waterfalls': Waves,
  Nature: Waves,
  'Forests and Wildlife': Trees,
  'Lakes and Mountains': Mountain,
}

/**
 * Displays a verified photograph when available, or an honest editorial
 * botanical/topographic placeholder when licensed site photography is pending.
 */
function DestinationVisual({
  image,
  alt,
  category,
  locationLabel,
  className = 'w-full h-full',
  imgClassName = 'w-full h-full object-cover',
}) {
  if (image) {
    return (
      <img
        src={image}
        alt={alt}
        loading="lazy"
        className={imgClassName}
      />
    )
  }

  const Icon = CATEGORY_ICONS[category] || Trees

  return (
    <div
      className={`${className} relative flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-forest via-deep-green to-forest text-cream select-none`}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-15 bg-[radial-gradient(circle_at_30%_25%,_#C5A46D_0%,_transparent_55%)]"
      />
      <div className="relative z-10 flex flex-col items-center max-w-xs">
        <div className="w-12 h-12 rounded-full bg-white/10 border border-gold/40 flex items-center justify-center mb-3 text-gold">
          <Icon className="w-5 h-5" aria-hidden="true" />
        </div>
        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold mb-1">
          {locationLabel || category}
        </p>
        <p className="text-xs text-cream/85 inline-flex items-center gap-1.5">
          <Camera className="w-3.5 h-3.5 text-gold/80" aria-hidden="true" />
          <span>Verified local photo pending licensing</span>
        </p>
      </div>
    </div>
  )
}

export default DestinationVisual
