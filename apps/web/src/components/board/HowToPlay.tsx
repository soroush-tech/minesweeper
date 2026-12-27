import { useTranslation } from 'react-i18next'

interface Section {
  title: string
  items: { label: string; text: string }[]
}

export const HowToPlay = () => {
  const { t } = useTranslation()
  const sections = t('howToPlay.sections', { returnObjects: true }) as Section[]

  return (
    <>
      <p>{t('howToPlay.intro')}</p>
      {sections.map((section) => (
        <section key={section.title}>
          <h2>{section.title}</h2>
          <ul>
            {section.items.map((item) => (
              <li key={item.label}>
                <strong>{item.label}:</strong> {item.text}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  )
}
