import { useUiSettings } from '../context/UiSettingsContext'

export function PreviewCard() {
  const { language, fontSize } = useUiSettings()
  const isRussian = language === 'ru'
  const isLarge = fontSize === 'large'

  return (
    <article className={fontSize} lang={language} aria-live="polite">
      <h2>{isRussian ? 'Утро у озера' : 'Morning by the lake'}</h2>
      <p>
        {isRussian
          ? 'Над водой медленно поднимается туман. У берега покачивается лодка, а из леса уже доносится пение птиц.'
          : 'Mist slowly rises over the water. A boat rocks gently by the shore, and birds are already singing in the woods.'}
      </p>
      <footer>
        {isRussian ? 'Русский' : 'English'} · {isRussian
          ? (isLarge ? 'Крупный шрифт' : 'Обычный шрифт')
          : (isLarge ? 'Large font' : 'Normal font')}
      </footer>
    </article>
  )
}
