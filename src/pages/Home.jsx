import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Hero from '../components/home/Hero'
import Categories from '../components/home/Categories'

/**
 * MM STORE Homepage.
 * Handles hash scrolling when navigating back to /#categories from another route.
 */
function Home() {
  const { hash } = useLocation()

  useEffect(() => {
    if (hash === '#categories') {
      const target = document.getElementById('categories')
      target?.scrollIntoView({ behavior: 'smooth' })
    }
  }, [hash])

  return (
    <>
      <Hero />
      <Categories />
    </>
  )
}

export default Home
