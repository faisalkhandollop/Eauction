import { Link, useLocation } from 'react-router-dom';
import './Header.css';
import { useEffect, useState } from 'react';
import Auth from '../AuthenticationComponent/AuthComponent';
import Cursor from '../CursorComponent/Cursor';
import { motion, AnimatePresence } from 'framer-motion';

function NavLink({ to, children, onClick }) {
  const location = useLocation();
  const active = location.pathname === to || (to !== '/home' && location.pathname.startsWith(to));
  return (
    <Link to={to} className={`av-nav-link${active ? ' av-nav-link--active' : ''}`} onClick={onClick}>
      {children}
      {active && (
        <motion.span
          className="av-nav-link__dot"
          layoutId="nav-active-dot"
          transition={{ type: 'spring', stiffness: 500, damping: 35 }}
        />
      )}
    </Link>
  );
}

function DropdownItem({ to, children, onClick }) {
  return (
    <Link to={to} className="av-dropdown__item" onClick={onClick}>
      <span className="av-dropdown__item-icon">›</span>
      {children}
    </Link>
  );
}

function Header() {
  const [role, setRole] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [userName, setUserName] = useState('');
  const location = useLocation();

  useEffect(() => {
    const token = localStorage.getItem('token');
    const r = localStorage.getItem('role');
    const n = localStorage.getItem('name');
    setRole(token ? r : null);
    setUserName(n || '');
  }, [location]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeMobile = () => setMobileOpen(false);

  return (
    <>
      <Auth />
      <Cursor />

      <motion.nav
        className={`av-navbar${scrolled ? ' av-navbar--scrolled' : ''}`}
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        {/* Top gradient line */}
        <div className="av-navbar__topline" />

        <div className="av-navbar__inner">

          {/* Logo */}
          <Link to="/home" className="av-navbar__logo" onClick={closeMobile}>
            <span className="av-navbar__logo-icon">◆</span>
            Auction<span className="av-navbar__logo-dim">Villa</span>
          </Link>

          {/* Center Nav Pills */}
          <div className="av-navbar__center">
            <div className="av-navbar__pill-group">
              {!role && (
                <>
                  <NavLink to="/home">Home</NavLink>
                  <NavLink to="/service">Services</NavLink>
                  <NavLink to="/brand">Brands</NavLink>
                </>
              )}
              {role === 'admin' && (
                <>
                  <NavLink to="/adminhome">Dashboard</NavLink>
                  <NavLink to="/manageuser">Users</NavLink>

                  <div className="av-dropdown">
                    <button className="av-nav-link av-dropdown__trigger">
                      Category
                      <svg className="av-caret-icon" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
                    </button>
                    <motion.div className="av-dropdown__menu" initial={{ opacity: 0, y: -8, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }}>
                      <DropdownItem to="/addcategory" onClick={closeMobile}>Add Category</DropdownItem>
                      <DropdownItem to="/addsubcategory" onClick={closeMobile}>Add Sub Category</DropdownItem>
                    </motion.div>
                  </div>

                  <div className="av-dropdown">
                    <button className="av-nav-link av-dropdown__trigger">
                      Settings
                      <svg className="av-caret-icon" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
                    </button>
                    <div className="av-dropdown__menu">
                      <DropdownItem to="/cpadmin" onClick={closeMobile}>Change Password</DropdownItem>
                      <DropdownItem to="/epadmin" onClick={closeMobile}>Edit Profile</DropdownItem>
                    </div>
                  </div>
                </>
              )}
              {role === 'user' && (
                <>
                  <NavLink to="/user">Home</NavLink>
                  <NavLink to="/viewpc">Browse</NavLink>
                  <NavLink to="/addproduct">List Item</NavLink>
                  <NavLink to="/viewbidproduct">My Bids</NavLink>

                  <div className="av-dropdown">
                    <button className="av-nav-link av-dropdown__trigger">
                      Settings
                      <svg className="av-caret-icon" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
                    </button>
                    <div className="av-dropdown__menu">
                      <DropdownItem to="/cpuser" onClick={closeMobile}>Change Password</DropdownItem>
                      <DropdownItem to="/epuser" onClick={closeMobile}>Edit Profile</DropdownItem>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Right CTA */}
          <div className="av-navbar__right">
            {!role && (
              <>
                <Link to="/login" className="av-btn av-btn--ghost">
                  Sign In
                </Link>
                <Link to="/register" className="av-btn av-btn--primary">
                  <span className="av-btn__text">Get Started</span>
                  <span className="av-btn__arrow">→</span>
                </Link>
              </>
            )}
            {role && (
              <div className="av-user-area">
                {userName && (
                  <div className="av-user-avatar">
                    {userName.charAt(0).toUpperCase()}
                  </div>
                )}
                <Link to="/logout" className="av-btn av-btn--ghost">
                  Log Out
                </Link>
              </div>
            )}
          </div>

          {/* Hamburger */}
          <button
            className={`av-hamburger${mobileOpen ? ' is-open' : ''}`}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle navigation"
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
              transition={{ duration: 0.28, ease: 'easeInOut' }}
            >
              <div className="av-mobile-menu__inner">
                {!role && (
                  <>
                    <Link to="/home" className="av-mobile-link" onClick={closeMobile}>Home</Link>
                    <Link to="/service" className="av-mobile-link" onClick={closeMobile}>Services</Link>
                    <Link to="/brand" className="av-mobile-link" onClick={closeMobile}>Brands</Link>
                    <div className="av-mobile-divider" />
                    <Link to="/login" className="av-mobile-link" onClick={closeMobile}>Sign In</Link>
                    <Link to="/register" className="av-mobile-cta" onClick={closeMobile}>Get Started →</Link>
                  </>
                )}
                {role === 'admin' && (
                  <>
                    <Link to="/adminhome" className="av-mobile-link" onClick={closeMobile}>Dashboard</Link>
                    <Link to="/manageuser" className="av-mobile-link" onClick={closeMobile}>Manage Users</Link>
                    <Link to="/addcategory" className="av-mobile-link" onClick={closeMobile}>Add Category</Link>
                    <Link to="/addsubcategory" className="av-mobile-link" onClick={closeMobile}>Add Sub Category</Link>
                    <div className="av-mobile-divider" />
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
                    <div className="av-mobile-divider" />
                    <Link to="/cpuser" className="av-mobile-link" onClick={closeMobile}>Change Password</Link>
                    <Link to="/epuser" className="av-mobile-link" onClick={closeMobile}>Edit Profile</Link>
                    <Link to="/logout" className="av-mobile-link" onClick={closeMobile}>Log Out</Link>
                  </>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </>
  );
}

export default Header;
