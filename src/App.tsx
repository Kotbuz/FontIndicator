import { UiSettingsProvider } from './context/UiSettingsContext'
import { Layout } from './components/Layout'
import './App.css'

function App() {
  return (
    <UiSettingsProvider>
      <Layout>
        <h1>Настройки чтения</h1>
      </Layout>
    </UiSettingsProvider>
  )
}

export default App
