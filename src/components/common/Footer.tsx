import { Link } from 'react-router-dom'
import logo from '../../assets/logo.png'
import socialMedia from './SocialMedia'

const Footer = () => {
  return (
    <footer className="bg-soil-900 text-soil-50 mt-auto md:ml-56">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo & About */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img
                src={logo}
                alt="HFADO Logo"
                className="w-12 h-12 object-contain"
              />
              <h3 className="text-2xl font-bold">HFADO</h3>
            </div>
            <p className="text-soil-400 text-sm leading-relaxed">
              Empowering communities through sustainable agriculture and aquaculture in Kakuma, Kenya.
            </p>
          </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-lg font-bold mb-4 text-leaf-400">Quick Links</h4>
              <ul className="space-y-2">
                <li>
                  <Link to="/" className="text-soil-300 hover:text-leaf-400 transition-colors">
                    Home
                  </Link>
                </li>
                <li>
                  <Link to="/produce" className="text-soil-300 hover:text-leaf-400 transition-colors">
                    Fresh Produce
                  </Link>
                </li>
                <li>
                  <Link to="/projects" className="text-soil-300 hover:text-leaf-400 transition-colors">
                    Our Projects
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="text-soil-300 hover:text-leaf-400 transition-colors">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="text-soil-300 hover:text-leaf-400 transition-colors">
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="text-lg font-bold mb-4 text-leaf-400">Contact Us</h4>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                {socialMedia.location()}
                  <span className="text-soil-300 text-sm">
                    Kakuma 3, Zone 1, Block 10<br />
                    Kakuma, Kenya
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  {socialMedia.email()}
                  <a
                    href="mailto:fisheriesharvest@gmail.com"
                    className="text-soil-300 hover:text-leaf-400 transition-colors text-sm"
                  >
                    fisheriesharvest@gmail.com
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  {socialMedia.phone()}
                  <span className="text-soil-300 text-sm">
                    0795488963 / +254 707 689600
                  </span>
                </li>
              </ul>
            </div>

            {/* Social Media */}
            <div>
              <h4 className="text-lg font-bold mb-4 text-leaf-400">Follow Us</h4>
              <div className="flex gap-3">
                {socialMedia.linkedin()}

               {socialMedia.facebook()}

                {/* Instagram */}
                {socialMedia.instagram()}
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-soil-800 mt-8 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-soil-400 text-sm">
                © {new Date().getFullYear()} HFADO. All rights reserved.
              </p>
              <div className="flex gap-6 text-sm">
                <Link to="/about" className="text-soil-400 hover:text-leaf-400 transition-colors">
                  Privacy Policy
                </Link>
                <Link to="/about" className="text-soil-400 hover:text-leaf-400 transition-colors">
                  Terms of Service
                </Link>
              </div>
            </div>
          </div>
        </div>
    </footer>
  )
}

export default Footer
