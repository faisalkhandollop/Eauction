import { Link, useLocation } from 'react-router-dom';
import './Header.css';
import { useEffect, useState } from 'react';
import Auth from '../AuthenticationComponent/AuthComponent';
import { motion, AnimatePresence } from 'framer-motion';

function Header() {
  const [role, setRole] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [categoryOpen, setCategoryOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const token = localStorage.getItem('token');
    const r = localStorage.getItem('role');
    if (token) {
      setRole(r);
    } else {
      setRole(null);
    }
  }, [location]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeMobile = () => {
    setMobileOpen(false);
    setSettingsOpen(false);
    setCategoryOpen(false);
  };

  return (
    <>
      <Auth />
      <motion.nav
        className={`av-navbar${scrolled ? ' av-navbar--scrolled' : ''}`}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        <div className="av-navbar__inner">
          <Link to="/home" className="av-navbar__logo" onClick={closeMobile}>
            Auction<span>Villa</span>
          </Link>

          {/* Desktop Nav */}
          <div className="av-navbar__links">
            {!role && (
              <>
                <Link to="/home" className="av-nav-link">Home</Link>
                <Link to="/service" className="av-nav-link">Services</Link>
                <Link to="/brand" className="av-nav-link">Brands</Link>
              </>
            )}
            {role === 'admin' && (
              <>
                <Link to="/adminhome" className="av-nav-link">Dashboard</Link>
                <Link to="/manageuser" className="av-nav-link">Manage Users</Link>
                <div className="av-dropdown">
                  <button className="av-nav-link av-dropdown__trigger">
                    Category <span className="av-caret">▾</span>
                  </button>
                  <div className="av-dropdown__menu">
                    <Link to="/addcategory" className="av-dropdown__item">Add Category</Link>
                    <Link to="/addsubcategory" className="av-dropdown__item">Add Sub Category</Link>
                  </div>
                </div>
                <div className="av-dropdown">
                  <button className="av-nav-link av-dropdown__trigger">
                    Settings <span className="av-caret">▾</span>
                  </button>
                  <div className="av-dropdown__menu">
                    <Link to="/cpadmin" className="av-dropdown__item">Change Password</Link>
                    <Link to="/epadmin" className="av-dropdown__item">Edit Profile</Link>
                  </div>
                </div>
              </>
            )}
            {role === 'user' && (
              <>
                <Link to="/user" className="av-nav-link">Home</Link>
                <Link to="/viewpc" className="av-nav-link">Browse</Link>
                <Link to="/addproduct" className="av-nav-link">List Item</Link>
                <Link to="/viewbidproduct" className="av-nav-link">My Bids</Link>
                <div className="av-dropdown">
                  <button className="av-nav-link av-dropdown__trigger">
                    Settings <span className="av-caret">▾</span>
                  </button>
                  <div className="av-dropdown__menu">
                    <Link to="/cpuser" className="av-dropdown__item">Change Password</Link>
                    <Link to="/epuser" className="av-dropdown__item">Edit Profile</Link>
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Desktop CTA */}
          <div className="av-navbar__cta">
            {!role && (
              <>
                <Link to="/login" className="av-btn av-btn--ghost">Sign In</Link>
                <Link to="/register" className="av-btn av-btn--primary">Get Started</Link>
              </>
            )}
            {role && (
              <Link to="/logout" className="av-btn av-btn--ghost">Log Out</Link>
            )}
          </div>

          {/* Hamburger */}
          <button
            className={`av-hamburger${mobileOpen ? ' is-open' : ''}`}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <span /><span /><span />
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              className="av-mobile-menu"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
            >
              {!role && (
                <>
                  <Link to="/home" className="av-mobile-link" onClick={closeMobile}>Home</Link>
                  <Link to="/service" className="av-mobile-link" onClick={closeMobile}>Services</Link>
                  <Link to="/brand" className="av-mobile-link" onClick={closeMobile}>Brands</Link>
                  <Link to="/login" className="av-mobile-link" onClick={closeMobile}>Sign In</Link>
                  <Link to="/register" className="av-mobile-btn" onClick={closeMobile}>Get Started</Link>
                </>
              )}
              {role === 'admin' && (
                <>
                  <Link to="/adminhome" className="av-mobile-link" onClick={closeMobile}>Dashboard</Link>
                  <Link to="/manageuser" className="av-mobile-link" onClick={closeMobile}>Manage Users</Link>
                  <Link to="/addcategory" className="av-mobile-link" onClick={closeMobile}>Add Category</Link>
                  <Link to="/addsubcategory" className="av-mobile-link" onClick={closeMobile}>Add Sub Category</Link>
                  <Link to="/cpadmin" className="av-mobile-link" onClick={closeMobile}>Change Password</Link>
                  <Link to="/epadmin" className="av-mobile-link" onClick={closeMobile}>Edit Profile</Link>
                  <Link to="/logout" className="av-mobile-link" onClick={closeMobile}>Log Out</Link>
                </>
              )}
              {role === 'user' && (
                <>
                  <Link to="/user" className="av-mobile-link" onClick={closeMobile}>Home</Link>
                  <Link to="/viewpc" className="av-mobile-link" onClick={closeMobile}>Browse</Link>
                  <Link to="/addproduct" className="av-mobile-link" onClick={closeMobile}>List Item</Link>
                  <Link to="/viewbidproduct" className="av-mobile-link" onClick={closeMobile}>My Bids</Link>
                  <Link to="/cpuser" className="av-mobile-link" onClick={closeMobile}>Change Password</Link>
                  <Link to="/epuser" className="av-mobile-link" onClick={closeMobile}>Edit Profile</Link>
                  <Link to="/logout" className="av-mobile-link" onClick={closeMobile}>Log Out</Link>
                </>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </>
  );
}

export default Header;
