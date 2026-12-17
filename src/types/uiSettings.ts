export type Language = 'ru' | 'en'
export type FontSize = 'normal' | 'large'

export interface UiSettings {
    language: Language
    fontSize: FontSize
    toggleLanguage: () => void
    toggleFontSize: () => void
}
