import { useRef } from 'react'
import { useResidencesAnimation } from '../../../animations/useResidencesAnimation'
import { properties } from '../../../data/properties'
import { ResidenceCard } from './ResidenceCard'
import { ResidenceProgress } from './ResidenceProgress'
import { ResidencesIntro, ResidencesMeta } from './ResidencesIntro'

export function ResidencesSection() {
  const sectionRef = useRef<HTMLElement>(null)
  useResidencesAnimation(sectionRef)

  return (
    <section
      id="residences"
      ref={sectionRef}
      className="cs-residences"
      aria-labelledby="residences-heading"
    >
      <div className="cs-residences__layout">
        <ResidencesIntro />

        <div className="cs-residences__gallery" data-res="viewport">
          <ul className="cs-residences__track" data-res="track" aria-label="Residences">
            {properties.map((property, index) => (
              <ResidenceCard
                key={property.id}
                property={property}
                index={index}
                total={properties.length}
              />
            ))}
          </ul>
        </div>

        <ResidencesMeta>
          <ResidenceProgress total={properties.length} />
        </ResidencesMeta>
      </div>
    </section>
  )
}
