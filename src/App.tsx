import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import WhoWeAre from './pages/WhoWeAre'
import WhyWorkWithUs from './pages/WhyWorkWithUs'
import ContactUs from './pages/ContactUs'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="who-we-are" element={<WhoWeAre />} />
        <Route path="why-work-with-us" element={<WhyWorkWithUs />} />
        <Route path="contact-us" element={<ContactUs />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
