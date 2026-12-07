import { useEffect } from 'react'

// Sets the browser tab title and meta description for each page.
export default function Seo({ title, description }) {
  useEffect(() => {
    document.title = title ? `${title} | Rush Flower Creations` : 'Rush Flower Creations | Floral Decorations & Event Styling, Sri Lanka'
    if (description) document.querySelector('meta[name="description"]')?.setAttribute('content', description)
  }, [title, description])
  return null
}
