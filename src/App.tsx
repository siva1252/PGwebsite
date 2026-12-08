import { Header } from './components/layout/Header'
import { AboutSection } from './components/home/about/AboutSection'
import { Hero } from './components/home/Hero'

const upcomingSections = [
  { id: 'residences', title: 'Residences', note: 'Four properties — showcase next' },
  { id: 'facilities', title: 'Facilities', note: 'Lifestyle & amenities next' },
  { id: 'contact', title: 'Contact', note: 'Enquiry destination' },
] as const

function App() {
  return (
    <div className="cs-shell">
      <Header />
      <main>
        <Hero />
        <AboutSection />
        {upcomingSections.map((section, index) => (
          <section
            key={section.id}
            id={section.id}
            className={`cs-section ${index % 2 === 1 ? 'cs-section--alt' : ''}`.trim()}
            aria-label={section.title}
          >
            <p className="cs-label cs-section__note">{section.note}</p>
            <h2 className="cs-title">{section.title}</h2>
          </section>
        ))}
      </main>
    </div>
  )
}

export default App
