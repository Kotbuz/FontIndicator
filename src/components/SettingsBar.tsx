import { useUiSettings } from '../context/UiSettingsContext'

export function SettingsBar() {
  const { language, fontSize, toggleLanguage, toggleFontSize } = useUiSettings()

  return (
    <div className="settings">
      <button type="button" onClick={toggleLanguage}>
        Язык <span className={language === 'ru' ? 'active' : ''}>RU</span>
        <span className={language === 'en' ? 'active' : ''}>EN</span>
      </button>
      <button type="button" onClick={toggleFontSize}>
        Шрифт <span className={fontSize === 'normal' ? 'active' : ''}>A</span>
        <span className={fontSize === 'large' ? 'active' : ''}>A+</span>
      </button>
    </div>
  )
}
