import Navbar from '../Home/Navbar'
import Footer from '../Home/Footer'
import Details from './Details'

// each page = Navbar + its own content (+ Footer)
function AboutPage() {
  return (
    <div>
      <Navbar />
      <br />
      <Details />
      <Footer />
    </div>
  )
}
export default AboutPage
