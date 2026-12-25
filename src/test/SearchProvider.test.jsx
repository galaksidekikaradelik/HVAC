
import { describe, it, expect } from 'vitest'
import { render, screen, act } from '@testing-library/react'
import { useContext } from 'react'

import SearchContext from '../context/SearchContext'
import { SearchProvider } from '../context/SearchProvider'

function TestComponent() {
  const {
    search,
    setSearch,
    selectedFile,
    setSelectedFile,
    heroPassed,
    setHeroPassed,
  } = useContext(SearchContext)

  return (
    <div>
      <p data-testid="search">{search}</p>
      <p data-testid="selected-file">
        {selectedFile?.name || 'No file'}
      </p>
      <p data-testid="hero-passed">{String(heroPassed)}</p>

      <button onClick={() => setSearch('compressor')}>
        Set search
      </button>

      <button
        onClick={() =>
          setSelectedFile(
            new File(['test'], 'compressor.png', {
              type: 'image/png',
            })
          )
        }
      >
        Set file
      </button>

      <button onClick={() => setSelectedFile(null)}>
        Remove file
      </button>

      <button onClick={() => setHeroPassed(true)}>
        Pass hero
      </button>
    </div>
  )
}

describe('SearchProvider', () => {
  it('başlanğıc state-ləri düzgün olmalıdır', () => {
    render(
      <SearchProvider>
        <TestComponent />
      </SearchProvider>
    )

    expect(screen.getByTestId('search')).toHaveTextContent('')
    expect(screen.getByTestId('selected-file')).toHaveTextContent('No file')
    expect(screen.getByTestId('hero-passed')).toHaveTextContent('false')
  })

  it('search state-ni dəyişməlidir', async () => {
    render(
      <SearchProvider>
        <TestComponent />
      </SearchProvider>
    )

    await act(async () => {
      screen.getByRole('button', { name: 'Set search' }).click()
    })

    expect(screen.getByTestId('search')).toHaveTextContent('compressor')
  })

  it('selectedFile state-ni dəyişməlidir', async () => {
    render(
      <SearchProvider>
        <TestComponent />
      </SearchProvider>
    )

    await act(async () => {
      screen.getByRole('button', { name: 'Set file' }).click()
    })

    expect(screen.getByTestId('selected-file')).toHaveTextContent(
      'compressor.png'
    )
  })

  it('selectedFile null edilə bilməlidir', async () => {
    render(
      <SearchProvider>
        <TestComponent />
      </SearchProvider>
    )

    await act(async () => {
      screen.getByRole('button', { name: 'Set file' }).click()
    })

    await act(async () => {
      screen.getByRole('button', { name: 'Remove file' }).click()
    })

    expect(screen.getByTestId('selected-file')).toHaveTextContent('No file')
  })

  it('heroPassed state-ni true etməlidir', async () => {
    render(
      <SearchProvider>
        <TestComponent />
      </SearchProvider>
    )

    await act(async () => {
      screen.getByRole('button', { name: 'Pass hero' }).click()
    })

    expect(screen.getByTestId('hero-passed')).toHaveTextContent('true')
  })
})
