import { Link, useLocation } from 'react-router-dom';
import { Navbar, Nav, Container } from 'react-bootstrap';
import { User, LogOut } from 'lucide-react';
import { useState } from 'react';
import logoImg from '../assets/logoo.png';

export default function Navigation() {
  const location = useLocation();

  const [dropdownOpen, setDropdownOpen] = useState(false);

  const user = JSON.parse(localStorage.getItem('user'));

  const handleLogout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    window.location.reload();
  };

  const isActive = (path) => location.pathname === path;

  const activeStyle = {
    backgroundColor: '#F7BECC',
    color: '#393D3B',
    borderRadius: '999px',
    padding: '0.5rem 1rem',
    transition: 'all 0.3s ease',
  };

  const defaultStyle = {
    color: '#393D3B',
    padding: '0.5rem 1rem',
    transition: 'all 0.3s ease',
  };

  return (
    <>
      <style>
        {`
          .nav-link-custom {
            position: relative;
          }

          .nav-link-custom::after {
            content: "";
            position: absolute;
            left: 50%;
            bottom: 2px;
            width: 0;
            height: 2px;
            background: #F7BECC;
            transform: translateX(-50%);
            transition: width 0.3s ease;
          }

          .nav-link-custom:hover::after {
            width: 55%;
          }

          .nav-link-custom:hover {
            color: #393D3B !important;
            transform: translateY(-2px);
          }

          .navbar-blur {
            backdrop-filter: blur(14px);
            -webkit-backdrop-filter: blur(14px);
            background: rgba(250, 241, 232, 0.82) !important;
          }
        `}
      </style>

      <Navbar
        expand="lg"
        sticky="top"
        className="navbar-blur"
        style={{
          padding: '1rem 0',
          boxShadow: '0 2px 10px rgba(0,0,0,0.04)',
        }}
      >
        <Container>
          <Navbar.Brand
            as={Link}
            to="/"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              fontFamily: 'var(--font-display)',
              fontSize: '2rem',
              fontWeight: 600,
              color: 'var(--charcoal)',
            }}
          >
            <img
              src={logoImg}
              alt="Celeste Logo"
              style={{
                height: '40px',
                width: '40px',
                objectFit: 'contain',
              }}
            />
            Celeste.
          </Navbar.Brand>

          <Navbar.Toggle aria-controls="basic-navbar-nav" />

          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="mx-auto gap-lg-4 gap-2 text-center mt-3 mt-lg-0">
              <Nav.Link
                as={Link}
                to="/"
                className="nav-link-custom"
                style={isActive('/') ? activeStyle : defaultStyle}
              >
                Home
              </Nav.Link>

              <Nav.Link
                as={Link}
                to="/about"
                className="nav-link-custom"
                style={isActive('/about') ? activeStyle : defaultStyle}
              >
                About
              </Nav.Link>

              <Nav.Link
                as={Link}
                to="/instructors"
                className="nav-link-custom"
                style={isActive('/instructors') ? activeStyle : defaultStyle}
              >
                Instructors
              </Nav.Link>

              <Nav.Link
                as={Link}
                to="/classes"
                className="nav-link-custom"
                style={isActive('/classes') ? activeStyle : defaultStyle}
              >
                Classes
              </Nav.Link>

              <Nav.Link
                as={Link}
                to="/packages"
                className="nav-link-custom"
                style={isActive('/packages') ? activeStyle : defaultStyle}
              >
                Packages
              </Nav.Link>

              <Nav.Link
                as={Link}
                to="/schedule"
                className="nav-link-custom"
                style={isActive('/schedule') ? activeStyle : defaultStyle}
              >
                Schedule
              </Nav.Link>
            </Nav>

            <Nav className="gap-2 justify-content-center mt-3 mt-lg-0">

              {user ? (
                <div style={{ position: 'relative' }}>
                  <button
                    onClick={() => setDropdownOpen(!dropdownOpen)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      border: '1px solid #ddd',
                      background: 'white',
                      padding: '0.55rem 1.2rem',
                      borderRadius: '999px',
                      cursor: 'pointer',
                      color: '#393D3B',
                      fontWeight: '500',
                    }}
                  >
                    <User size={18} />
                    {user.name}
                  </button>

                  {dropdownOpen && (
                    <div
                      style={{
                        position: 'absolute',
                        top: '55px',
                        right: 0,
                        background: 'white',
                        borderRadius: '16px',
                        overflow: 'hidden',
                        boxShadow: '0 12px 30px rgba(0,0,0,0.12)',
                        minWidth: '170px',
                        zIndex: 999,
                      }}
                    >
                      <button
                        onClick={handleLogout}
                        style={{
                          width: '100%',
                          border: 'none',
                          background: 'white',
                          padding: '14px 18px',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '10px',
                          cursor: 'pointer',
                          fontSize: '15px',
                        }}
                      >
                        <LogOut size={16} />
                        Log Out
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <>
                  <Link
                    to="/login"
                    className="btn btn-outline-dark"
                    style={{
                      borderRadius: 0,
                      padding: '0.5rem 1.5rem',
                    }}
                  >
                    Log In
                  </Link>

                  <Link
                    to="/register"
                    className="btn"
                    style={{
                      background: 'var(--sage)',
                      color: 'white',
                      borderRadius: 0,
                      padding: '0.5rem 1.5rem',
                    }}
                  >
                    Join
                  </Link>
                </>
              )}

            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </>
  );
}