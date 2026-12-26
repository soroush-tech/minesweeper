import { useTranslation } from 'react-i18next'

export const HowToPlay = () => {
  const { t } = useTranslation()
  const steps = t('howToPlay.steps', { returnObjects: true }) as string[]

  return (
    <>
      <p>{t('howToPlay.intro')}</p>
      <ul>
        {steps.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ul>
    </>
  )
}
