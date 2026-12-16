import type { FacilityId } from '../data/pgs'

export type IconName =
  | FacilityId
  | 'arrow'
  | 'arrowLeft'
  | 'arrowUp'
  | 'chevronDown'
  | 'calendar'
  | 'phone'
  | 'whatsapp'
  | 'mail'
  | 'pin'
  | 'menu'
  | 'close'
  | 'check'
  | 'bed'
  | 'clock'

/** 24×24 line icons drawn with currentColor. */
const paths: Record<IconName, string> = {
  meals: 'M4 3v8a3 3 0 0 0 3 3v7M7 3v6M10 3v8a3 3 0 0 1-3 3M17 21V3c-2 0-4 2-4 6v5h4',
  wifi: 'M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0M12 19.5h.01',
  laundry: 'M5 2h14a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1zM4 6h16M8 4h.01M11 4h.01M12 18a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9z',
  cleaning: 'M14 3l-3 9M8 12h8l2 9H6l2-9zM10 17v4M14 17v4',
  cctv: 'M3 7l14 5-2 4-14-5 2-4zM16 13l3 1.5M19 11v6M3 11v9M3 16h5',
  water: 'M12 2.5S5.5 10 5.5 14.5a6.5 6.5 0 0 0 13 0C18.5 10 12 2.5 12 2.5z',
  fridge: 'M6 2h12a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1zM5 9h14M9 5v2M9 12v4',
  hotWater: 'M8 3c-1 1.5 1 2.5 0 4M12 3c-1 1.5 1 2.5 0 4M16 3c-1 1.5 1 2.5 0 4M4 11h16v3a7 7 0 0 1-7 7h-2a7 7 0 0 1-7-7v-3z',
  kitchen: 'M3 11h18M5 11v9h14v-9M8 11V7a4 4 0 0 1 8 0v4M9 15h6',
  storage: 'M4 3h16v18H4zM12 3v18M9.5 11v2M14.5 11v2',
  powerBackup: 'M13 2L4 14h7l-1 8 9-12h-7l1-8z',
  parking: 'M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM9 17V7h4a3 3 0 0 1 0 6H9',
  arrow: 'M5 12h14M13 6l6 6-6 6',
  arrowLeft: 'M19 12H5M11 6l-6 6 6 6',
  arrowUp: 'M12 19V5M6 11l6-6 6 6',
  chevronDown: 'M6 9l6 6 6-6',
  calendar: 'M4 5h16v16H4zM4 10h16M8 3v4M16 3v4',
  phone:
    'M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z',
  whatsapp:
    'M3 21l1.6-4.8A8.5 8.5 0 1 1 8 19.6L3 21zM9 8.5c0 3.5 3 6.5 6.5 6.5l1.2-1.6-2-1-1 .8a5 5 0 0 1-2.4-2.4l.8-1-1-2L9 8.5z',
  mail: 'M3 5h18v14H3zM3 6l9 7 9-7',
  pin: 'M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
  menu: 'M3 6h18M3 12h18M3 18h18',
  close: 'M6 6l12 12M18 6L6 18',
  check: 'M4 12.5l5 5L20 6.5',
  bed: 'M3 19V6M3 14h18v5M21 14v-3a3 3 0 0 0-3-3h-7v6M7 11.5a1.5 1.5 0 1 0 0-.01',
  clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2',
}

export function Icon({ name, className = 'cs-icon' }: { name: IconName; className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d={paths[name]} />
    </svg>
  )
}
