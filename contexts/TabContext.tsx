"use client"
import React, { createContext, useContext, useState, ReactNode } from 'react'

interface TabContextType {
  selectedTab: number
  setSelectedTab: (index: number) => void
}

const TabContext = createContext<TabContextType | undefined>(undefined)

export const useTabContext = () => {
  const context = useContext(TabContext)
  if (context === undefined) {
    throw new Error('useTabContext must be used within a TabProvider')
  }
  return context
}

interface TabProviderProps {
  children: ReactNode
}

export const TabProvider = ({ children }: TabProviderProps) => {
  const [selectedTab, setSelectedTab] = useState(0)

  return (
    <TabContext.Provider value={{ selectedTab, setSelectedTab }}>
      {children}
    </TabContext.Provider>
  )
}
