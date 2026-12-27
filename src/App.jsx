import { MotionConfig } from 'motion/react';
import { Route, Routes } from 'react-router-dom';
import SmoothScroll from './components/SmoothScroll.jsx';
import Nav from './components/Nav.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import Studio from './pages/Studio.jsx';
import Projects from './pages/Projects.jsx';
import ProjectDetail from './pages/ProjectDetail.jsx';
import Service from './pages/Service.jsx';
import ServiceDetail from './pages/ServiceDetail.jsx';
import News from './pages/News.jsx';
import Article from './pages/Article.jsx';
import Contact from './pages/Contact.jsx';
import Legal from './pages/Legal.jsx';
import NotFound from './pages/NotFound.jsx';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <SmoothScroll />
      <Nav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/studio" element={<Studio />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/projects/:slug" element={<ProjectDetail />} />
        <Route path="/service" element={<Service />} />
        <Route path="/service/:slug" element={<ServiceDetail />} />
        <Route path="/news" element={<News />} />
        <Route path="/news/:slug" element={<Article />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/privacy-policy" element={<Legal page="privacy-policy" />} />
        <Route path="/terms-conditions" element={<Legal page="terms-conditions" />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </MotionConfig>
  );
}
