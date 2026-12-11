type FacilitiesProgressProps = {
  total: number
}

/** Written to directly by `useFacilitiesAnimation`, so scrolling never re-renders React. */
export function FacilitiesProgress({ total }: FacilitiesProgressProps) {
  return (
    <div className="cs-res-progress">
      <p className="cs-res-progress__count" aria-hidden="true">
        <span data-progress="current">01</span>
        <span className="cs-res-progress__total"> / {String(total).padStart(2, '0')}</span>
      </p>
      <div className="cs-res-progress__track" aria-hidden="true">
        <span className="cs-res-progress__fill" data-progress="fill" />
      </div>
      <p className="cs-visually-hidden" data-progress="label">
        Showing facility 1 of {total}
      </p>
    </div>
  )
}
