import { useState } from 'react'
import SearchContext from './SearchContext'

export function SearchProvider({ children }) {
  const [search, setSearch] = useState('')
  const [selectedFile, setSelectedFile] = useState(null)
  const [heroPassed, setHeroPassed] = useState(false)

  return (
    <SearchContext.Provider
      value={{
        search,
        setSearch,
        selectedFile,
        setSelectedFile,
        heroPassed,
        setHeroPassed,
      }}
    >
      {children}
    </SearchContext.Provider>
  )
}