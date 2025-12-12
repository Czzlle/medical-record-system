import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'

interface SettingState {
  sidebarShow: boolean
  theme: string
  language: string
}

const initialState: SettingState = {
  sidebarShow: true,
  theme: 'light',
  language: 'zh',
}

export const themeSlice = createSlice({
  name: 'setting',
  initialState,
  reducers: {
    setSidebar: (state, action: PayloadAction<SettingState>) => {
      state.sidebarShow = action.payload.sidebarShow
    },
    setTheme: (state, action: PayloadAction<SettingState>) => {
      state.theme = action.payload.theme
    },
    setLanguage: (state, action: PayloadAction<SettingState>) => {
      state.language = action.payload.language
    },
  },
})

export const { setSidebar, setTheme, setLanguage } = themeSlice.actions

export default themeSlice.reducer
