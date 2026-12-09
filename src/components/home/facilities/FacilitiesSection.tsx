import { useCallback, useRef, useState } from 'react'
import { useFacilitiesAnimation } from '../../../animations/useFacilitiesAnimation'
import { facilities, type FacilityId } from '../../../data/facilities'
import { FacilitiesIntro, FacilitiesMeta } from './FacilitiesIntro'
import { FacilitiesProgress } from './FacilitiesProgress'
import { FacilityCard } from './FacilityCard'
import { FacilityDetailModal } from './FacilityDetailModal'
import './Facilities.css'

export function FacilitiesSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const triggerRef = useRef<HTMLElement | null>(null)
  const [activeId, setActiveId] = useState<FacilityId | null>(null)
  useFacilitiesAnimation(sectionRef)

  const activeIndex = facilities.findIndex((facility) => facility.id === activeId)
  const close = useCallback(() => setActiveId(null), [])
  const open = useCallback((id: FacilityId, trigger: HTMLButtonElement) => {
    triggerRef.current = trigger
    setActiveId(id)
  }, [])

  return (
    <section
      id="facilities"
      ref={sectionRef}
      className="cs-facilities"
      aria-labelledby="facilities-heading"
    >
      <div className="cs-facilities__layout">
        <FacilitiesIntro />

        <div className="cs-facilities__gallery" data-fac="viewport">
          <ul className="cs-facilities__track" data-fac="track" aria-label="Facilities">
            {facilities.map((facility, index) => (
              <FacilityCard
                key={facility.id}
                facility={facility}
                index={index}
                onOpen={open}
              />
            ))}
          </ul>
        </div>

        <FacilitiesMeta>
          <FacilitiesProgress total={facilities.length} />
        </FacilitiesMeta>
      </div>

      <FacilityDetailModal
        facility={activeIndex >= 0 ? facilities[activeIndex] : null}
        index={activeIndex}
        total={facilities.length}
        returnFocusRef={triggerRef}
        onClose={close}
      />
    </section>
  )
}
