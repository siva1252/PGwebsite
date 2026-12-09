import { useRef } from 'react'
import { Link } from 'react-router'
import { useFooterAnimation } from '../../../animations/useContactAnimation'
import { brand, navLinks } from '../../../content/site'
import {
  contact,
  footerContent,
  formatLocality,
  mapsSearchUrl,
  telHref,
} from '../../../data/contact'
import { properties, propertyPath } from '../../../data/properties'
import { SectionLink } from '../../common/SectionLink'
import './Footer.css'

const YEAR = new Date().getFullYear()
const publishedResidences = properties.filter((property) => property.published)

type FooterProps = {
  /** Prefix for section anchors; use "/" when rendered outside the homepage. */
  linkPrefix?: string
}

export function Footer({ linkPrefix = '' }: FooterProps) {
  const footerRef = useRef<HTMLElement>(null)
  useFooterAnimation(footerRef)
  const { phone, email, location } = contact

  return (
    <footer ref={footerRef} className="cs-footer">
      <div className="cs-footer__inner">
        <div className="cs-footer__cols">
          <nav className="cs-footer__col" aria-labelledby="footer-explore" data-footer="col">
            <h2 className="cs-footer__heading" id="footer-explore">
              {footerContent.exploreHeading}
            </h2>
            <ul className="cs-footer__list">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <SectionLink className="cs-footer__link" href={link.href} prefix={linkPrefix}>
                    {link.label}
                  </SectionLink>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="cs-footer__col" aria-labelledby="footer-residences" data-footer="col">
            <h2 className="cs-footer__heading" id="footer-residences">
              {footerContent.residencesHeading}
            </h2>
            <ul className="cs-footer__list">
              {publishedResidences.map((property) => (
                <li key={property.id}>
                  <Link className="cs-footer__link cs-footer__residence" to={propertyPath(property)}>
                    <span>{property.name}</span>
                    <span className="cs-footer__meta">{property.location}</span>
                  </Link>
                </li>
              ))}
              <li>
                <SectionLink className="cs-footer__link" href="#residences" prefix={linkPrefix}>
                  {footerContent.allResidencesLabel}
                </SectionLink>
              </li>
            </ul>
          </nav>

          <div className="cs-footer__col" data-footer="col">
            <h2 className="cs-footer__heading">{footerContent.contactHeading}</h2>
            <address className="cs-footer__address">
              {location.landmark}
              <br />
              {formatLocality(location)}
            </address>
            <ul className="cs-footer__list cs-footer__list--tight">
              {phone ? (
                <li>
                  <a className="cs-footer__link" href={telHref(phone)}>
                    {phone}
                  </a>
                </li>
              ) : null}
              {email ? (
                <li>
                  <a className="cs-footer__link" href={`mailto:${email}`}>
                    {email}
                  </a>
                </li>
              ) : null}
              <li>
                <a
                  className="cs-footer__link"
                  href={mapsSearchUrl(location)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {footerContent.mapsLabel}
                  <span className="cs-visually-hidden"> (opens in a new tab)</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="cs-footer__wordmark-wrap" aria-hidden="true">
          <p className="cs-footer__wordmark" data-footer="wordmark">
            {brand.nameLine}
          </p>
        </div>

        <span className="cs-footer__rule" data-footer="rule" aria-hidden="true" />

        <div className="cs-footer__bottom" data-footer="fade">
          <p>
            © {YEAR} {contact.businessName}. All rights reserved.
          </p>
          <p>{brand.locationFull}</p>
          <a className="cs-footer__link cs-footer__top-link" href={linkPrefix ? '#top' : '#home'}>
            {footerContent.backToTop} <span aria-hidden="true">↑</span>
          </a>
        </div>
      </div>
    </footer>
  )
}
