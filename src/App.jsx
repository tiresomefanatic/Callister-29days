import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import ManagementConsulting from './pages/services/ManagementConsulting';
import DataAnalyticsAI from './pages/services/DataAnalyticsAI';
import WebsiteDevelopment from './pages/services/WebsiteDevelopment';
import DigitalMarketing from './pages/services/DigitalMarketing';
import GraphicSolutions from './pages/services/GraphicSolutions';

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="contact-us" element={<Contact />} />
          
          {/* Services */}
          <Route path="management-consulting" element={<ManagementConsulting />} />
          <Route path="data-analytics-and-ai" element={<DataAnalyticsAI />} />
          <Route path="website-development" element={<WebsiteDevelopment />} />
          <Route path="digital-marketing" element={<DigitalMarketing />} />
          <Route path="graphic-solutions" element={<GraphicSolutions />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;