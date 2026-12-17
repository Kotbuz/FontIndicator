import type { ReactNode } from 'react'
import { SettingsBar } from './SettingsBar'
import { PreviewCard } from './PreviewCard'

export function Layout({ children }: { children: ReactNode }) {
  return (
    <main>
      {children}
      <SettingsBar />
      <PreviewCard />
    </main>
  )
}
