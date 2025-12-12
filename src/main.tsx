import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { Provider, useSelector } from 'react-redux'
import { store } from './store'
import type { RootState } from './store'
import { ConfigProvider, theme } from 'antd'
import zhCN from 'antd/es/locale/zh_CN'
import enUS from 'antd/es/locale/en_US'
import React, { useEffect } from 'react'
import { useTranslation } from 'react-i18next'

function getThemeColor(mode: string): string {
  try {
    const config = window.__APP_CONFIG__ || {}
    return (config.themes && config.themes[mode] && config.themes[mode].colorPrimary) || '#1677ff'
  } catch {
    return '#1677ff'
  }
}

export const AntdWapper: React.FC = () => {
  const { i18n } = useTranslation()
  const locale = i18n.language === 'en' ? enUS : zhCN
  const state = useSelector((state: RootState) => state.setting)
  const { theme: storeTheme } = state
  const themeColor = getThemeColor(storeTheme)

  useEffect(() => {
    document.documentElement.style.setProperty('--active-collapse-bg', themeColor)
  }, [themeColor])

  return (
    <ConfigProvider
      locale={locale}
      theme={{
        algorithm: storeTheme === 'light' ? theme.defaultAlgorithm : theme.darkAlgorithm,
        token: {
          colorPrimary: getThemeColor(storeTheme),
          colorInfo: getThemeColor(storeTheme),
          colorLink: getThemeColor(storeTheme),
        },
      }}
    >
      <App />
    </ConfigProvider>
  )
}

export const AppWapper: React.FC = () => {
  return (
    <Provider store={store}>
      <AntdWapper />
    </Provider>
  )
}
createRoot(document.getElementById('root')!).render(<AppWapper />)
