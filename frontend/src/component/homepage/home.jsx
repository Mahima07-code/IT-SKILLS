import { useState } from 'react'
import './home.css'
function Home() {

    const [menuOpen, setMenuOpen] = useState(false)
    const [loginOpen, setLoginOpen] = useState(false)

    const closeMenus = () => {
        setMenuOpen(false)
        setLoginOpen(false)
    }

    return (
        <div className="website">

            {/* ================= NAVBAR ================= */}

            <nav className="navbar">

                {/* LOGO */}
                <a
                    href="#home"
                    className="logo"
                    onClick={closeMenus}
                >

                    <div className="logo-icon">

                        <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <path d="M22 10L12 5 2 10l10 5 10-5Z" />
                            <path d="M6 12v5c3.5 3 8.5 3 12 0v-5" />
                            <path d="M22 10v6" />
                        </svg>

                    </div>

                    <span>IT-SKILLS</span>

                </a>


                {/* THREE LINE HAMBURGER MENU */}

                <button
                    className={`menu-toggle ${menuOpen ? 'active' : ''}`}
                    onClick={() => {
                        setMenuOpen(!menuOpen)
                        setLoginOpen(false)
                    }}
                    aria-label="Toggle navigation"
                    aria-expanded={menuOpen}
                >

                    <span></span>
                    <span></span>
                    <span></span>

                </button>


                {/* NAVIGATION LINKS */}

                <div className={`nav-links ${menuOpen ? 'active' : ''}`}>

                    <a href="#home" onClick={closeMenus}>
                        HOME
                    </a>

                    <a href="#about" onClick={closeMenus}>
                        ABOUT US
                    </a>

                    <a href="#courses" onClick={closeMenus}>
                        COURSES
                    </a>

                    <a href="#services" onClick={closeMenus}>
                        SERVICES
                    </a>


                    {/* LOGIN DROPDOWN */}

                    <div className="login-dropdown">

                        <button
                            className="login-btn"
                            onClick={() => setLoginOpen(!loginOpen)}
                            aria-expanded={loginOpen}
                        >

                            Login <span className="arrow">⌄</span>

                        </button>


                        <div className={`dropdown-menu ${loginOpen ? 'show' : ''}`}>

                            <a href="#student-login" onClick={closeMenus}>
                                Student Login
                            </a>

                            <a href="#admin-login" onClick={closeMenus}>
                                Admin Login
                            </a>

                        </div>

                    </div>

                </div>

            </nav>


            {/* ================= HOME SECTION ================= */}

            <section className="hero" id="home">

                <div className="hero-overlay"></div>

                <div className="hero-content">

                    <p className="tagline">
                        WELCOME TO IT-SKILLS
                    </p>

                    <h1>
                        LEARN NEW SKILLS
                        <br />
                        <span>BUILD YOUR FUTURE.</span>
                    </h1>

                    <p className="hero-text">

                        Learn, Create and Grow with Technology.
                        Explore new opportunities and build your future
                        with IT-SKILLS.

                    </p>

                </div>


                {/* SCROLL INDICATOR */}

                <div className="scroll-indicator">
                    <span></span>
                </div>

            </section>


            {/* ================= ABOUT US ================= */}

            <section
                className="blank-section about-section"
                id="about"
                aria-label="About Us section"
            >

            </section>


            {/* ================= COURSES ================= */}

            <section
                className="blank-section courses-section"
                id="courses"
                aria-label="Courses section"
            >

            </section>


            {/* ================= SERVICES ================= */}

            <section
                className="blank-section services-section"
                id="services"
                aria-label="Services section"
            >

            </section>


            {/* ================= STUDENT LOGIN ================= */}

            <section
                className="blank-section login-section"
                id="student-login"
                aria-label="Student Login section"
            >

            </section>


            {/* ================= ADMIN LOGIN ================= */}

            <section
                className="blank-section admin-section"
                id="admin-login"
                aria-label="Admin Login section"
            >

            </section>

        </div>
    )
}

export default Home