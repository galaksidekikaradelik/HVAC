
import { describe, it, expect } from 'vitest'

import {
  PRODUCT_CATEGORIES,
  getProductCategory,
} from '../data/productCategories'

describe('PRODUCT_CATEGORIES', () => {
  it('12 məhsul kateqoriyası olmalıdır', () => {
    expect(PRODUCT_CATEGORIES).toHaveLength(12)
  })

  it('hər kateqoriyanın tələb olunan sahələri olmalıdır', () => {
    PRODUCT_CATEGORIES.forEach((category) => {
      expect(category).toHaveProperty('id')
      expect(category).toHaveProperty('title')
      expect(category).toHaveProperty('slug')
      expect(category).toHaveProperty('icon')
      expect(category).toHaveProperty('image')
      expect(category).toHaveProperty('description')
      expect(category).toHaveProperty('subcategories')
    })
  })

  it('bütün ID-lər unikal olmalıdır', () => {
    const ids = PRODUCT_CATEGORIES.map(
      (category) => category.id
    )

    expect(new Set(ids).size).toBe(ids.length)
  })

  it('bütün slug-lar unikal olmalıdır', () => {
    const slugs = PRODUCT_CATEGORIES.map(
      (category) => category.slug
    )

    expect(new Set(slugs).size).toBe(slugs.length)
  })

  it('slug dəyərləri boş olmamalıdır', () => {
    PRODUCT_CATEGORIES.forEach((category) => {
      expect(category.slug.trim()).not.toBe('')
    })
  })

  it('title dəyərləri boş olmamalıdır', () => {
    PRODUCT_CATEGORIES.forEach((category) => {
      expect(category.title.trim()).not.toBe('')
    })
  })

  it('description dəyərləri boş olmamalıdır', () => {
    PRODUCT_CATEGORIES.forEach((category) => {
      expect(category.description.trim()).not.toBe('')
    })
  })

  it('subcategories bütün kateqoriyalarda massiv olmalıdır', () => {
    PRODUCT_CATEGORIES.forEach((category) => {
      expect(Array.isArray(category.subcategories)).toBe(true)
    })
  })

  it('hər kateqoriyanın ID-si müsbət tam ədəd olmalıdır', () => {
    PRODUCT_CATEGORIES.forEach((category) => {
      expect(Number.isInteger(category.id)).toBe(true)
      expect(category.id).toBeGreaterThan(0)
    })
  })
})

describe('getProductCategory', () => {
  it('mövcud slug ilə düzgün kateqoriyanı qaytarmalıdır', () => {
    const result = getProductCategory('kompressorlar')

    expect(result).toBeDefined()
    expect(result.title).toBe('Kompressorlar')
    expect(result.id).toBe(1)
  })

  it('ikinci kateqoriyanı düzgün tapmalıdır', () => {
    const result = getProductCategory(
      'soyuducu-kontur-komponentleri'
    )

    expect(result).toEqual(PRODUCT_CATEGORIES[1])
  })

  it('sonuncu kateqoriyanı düzgün tapmalıdır', () => {
    const result = getProductCategory(
      'servis-ve-olcu-avadanliqlari'
    )

    expect(result).toEqual(PRODUCT_CATEGORIES[11])
  })

  it('mövcud olmayan slug üçün undefined qaytarmalıdır', () => {
    expect(
      getProductCategory('unknown-category')
    ).toBeUndefined()
  })

  it('boş slug üçün undefined qaytarmalıdır', () => {
    expect(getProductCategory('')).toBeUndefined()
  })

  it('böyük-kiçik hərf fərqinə uyğun olmayan slug üçün undefined qaytarmalıdır', () => {
    expect(
      getProductCategory('KOMPRESSORLAR')
    ).toBeUndefined()
  })

  it('undefined parametr üçün undefined qaytarmalıdır', () => {
    expect(getProductCategory(undefined)).toBeUndefined()
  })

  it('null parametr üçün undefined qaytarmalıdır', () => {
    expect(getProductCategory(null)).toBeUndefined()
  })
})
