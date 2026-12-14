import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import './App.css'

import NavBar from './components/common/NavBar'
import Footer from './components/common/Footer'
import HomePage from './pages/HomePage'
import AboutUs from './pages/AboutUs'
import Produce from './pages/Produce'
import ProductDetail from './pages/ProductDetail'
import Projects from './pages/Projects'
import ProjectDetailPage from './pages/ProjectDetail'
import Contact from './pages/Contact'
import StaffLogin from './pages/StaffLogin'
import logo from './assets/logo.png'
import socialMedia from './components/common/SocialMedia'

// Staff components
import StaffLayout from './pages/staff/StaffLayout'
import StaffDashboard from './pages/staff/StaffDashboard'
import StaffProduce from './pages/staff/StaffProduce'
import AddProduce from './pages/staff/AddProduce'
import EditProduce from './pages/staff/editProduce'
import StaffProjects from './pages/staff/StaffProjects'
import AddProject from './pages/staff/AddProject'
import StaffAboutUs from './pages/staff/StaffAboutUs'
import EditAboutUs from './pages/staff/EditAboutUs'
import StaffOrders from './pages/staff/StaffOrders'
import StaffInquiries from './pages/staff/StaffInquiries'
import EditProject from './pages/staff/EditProject'
import OrderDetails from './pages/staff/OrderDetail'

function App() {
  return (
    
      <div className="flex flex-col min-h-screen">
        <NavBar />
        <div className="md:hidden px-4 w-full fixed top-0 py-3 left-0 text-leaf-700 flex shrink-0 items-center flex-row justify-between bg-soil-50 z-40">
          <div className="flex items-center gap-2">
            <img
              src={logo}
              alt="HFADO Logo"
              className="w-15 h-15 object-contain"
            />
            
          </div>
          <div className="text-xl flex flex-row items-center gap-2 font-bold text-leaf-700">
              {socialMedia.instagram()}
              {socialMedia.facebook()}
              {socialMedia.linkedin()}
            </div>
        </div>
        <div className="flex-1 md:ml-56 bg-soil-50">
          <div className="pt-20 md:pt-0 pb-20 md:pb-0 min-h-screen">
            <Routes>
              {/* Public routes */}
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutUs />} />
              <Route path="/produce" element={<Produce />} />
              <Route path="/produce/:id" element={<ProductDetail />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/projects/:id" element={<ProjectDetailPage />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/staff/login" element={<StaffLogin />} />

              {/* Staff routes */}
              <Route path="/staff" element={<StaffLayout />}>
                <Route index element={<StaffDashboard />} />
                <Route path="dashboard" element={<StaffDashboard />} />
                <Route path="produce" element={<StaffProduce />} />
                <Route path="produce/add" element={<AddProduce />} />
                <Route path="produce/edit/:id" element={<EditProduce />} />
                <Route path="projects/edit/:id" element={<EditProject />} />
                <Route path="projects" element={<StaffProjects />} />
                <Route path="projects/add" element={<AddProject />} />
                <Route path="about-us" element={<StaffAboutUs />} />
                <Route path="about-us/edit" element={<EditAboutUs />} />
                <Route path="orders" element={<StaffOrders />} />
                <Route path="orders/details/:id" element={<OrderDetails />} />
                <Route path="inquiries" element={<StaffInquiries />} />
              </Route>
            </Routes>
          </div>
        </div>
        <Footer />
      </div>
    
  );
}

export default App
