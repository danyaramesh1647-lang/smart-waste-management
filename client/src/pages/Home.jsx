import { Link } from "react-router-dom";
import {
    ArrowRight,
    ArrowUpRight,
    Recycle,
    MapPin,
    ClipboardCheck,
    Truck,
    Leaf,
    Menu,
    X,
    Mail,
    Phone,
    CheckCircle2,
} from "lucide-react";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import "./Home.css";

function Home() {
    const { isAuthenticated, isAdmin } = useAuth();
    const [menuOpen, setMenuOpen] = useState(false);

    const dashboardLink = isAdmin ? "/admin" : "/dashboard";

    const closeMenu = () => setMenuOpen(false);

    return (
        <main className="home-page">
            <header className="home-header">
                <Link to="/" className="home-logo" onClick={closeMenu}>
                    <span className="logo-symbol">
                        <Recycle size={25} />
                    </span>
                    <span>
                        <strong>ReCircle</strong>
                        <small>SMART WASTE MANAGEMENT</small>
                    </span>
                </Link>

                <button
                    className="mobile-menu-button"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Toggle menu"
                >
                    {menuOpen ? <X /> : <Menu />}
                </button>

                <nav className={`home-nav ${menuOpen ? "nav-open" : ""}`}>
                    <a href="#home" onClick={closeMenu}>Home</a>
                    <a href="#about" onClick={closeMenu}>About</a>
                    <a href="#objectives" onClick={closeMenu}>Objectives</a>
                    <a href="#how-it-works" onClick={closeMenu}>How it works</a>
                    <a href="#contact" onClick={closeMenu}>Contact</a>

                    <div className="nav-actions">
                        {isAuthenticated ? (
                            <Link
                                to={dashboardLink}
                                className="nav-login"
                                onClick={closeMenu}
                            >
                                Dashboard
                            </Link>
                        ) : (
                            <>
                                <Link
                                    to="/login"
                                    className="nav-login"
                                    onClick={closeMenu}
                                >
                                    Log in
                                </Link>
                                <Link
                                    to="/register"
                                    className="nav-get-started"
                                    onClick={closeMenu}
                                >
                                    Get started <ArrowUpRight size={16} />
                                </Link>
                            </>
                        )}
                    </div>
                </nav>
            </header>

            <section className="hero-section" id="home">
                <div className="hero-content">
                    <div className="hero-label">
                        <span className="label-dot"></span>
                        Smart Waste Management System
                    </div>

                    <h1>
                        Report waste.
                        <br />
                        <span>Track it.</span>
                        <br />
                        Keep cities clean.
                    </h1>

                    <p className="hero-description">Report garbage in your area in a few clicks and follow its status until it is collected.</p>

                    <div className="hero-buttons">
                        <Link
                            to={isAuthenticated ? dashboardLink : "/register"}
                            className="button-dark"
                        >
                            {isAuthenticated ? "Go to dashboard" : "Report an issue"}
                            <ArrowUpRight size={18} />
                        </Link>

                        <a href="#how-it-works" className="button-text">
                            See how it works <ArrowRight size={17} />
                        </a>
                    </div>

                    <div className="hero-note">
                        <div className="hero-note-icon">
                            <Leaf size={19} />
                        </div>
                        <span>
                            Every report counts. <strong>Small actions, cleaner streets.</strong>
                        </span>
                    </div>
                </div>

                <div className="hero-visual">
                    <div className="hero-image-card">
                        <div className="visual-topline">
                            <span>Smart waste management</span>
                            <span>01 / 04</span>
                        </div>

                        <div className="visual-main">
                            <div className="visual-orbit orbit-one"></div>
                            <div className="visual-orbit orbit-two"></div>

                            <div className="visual-earth">
                                <Recycle size={100} strokeWidth={1.15} />
                            </div>

                            <span className="visual-leaf leaf-one">
                                <Leaf size={42} />
                            </span>
                            <span className="visual-leaf leaf-two">
                                <Leaf size={29} />
                            </span>
                            <span className="visual-spark spark-one">✳</span>
                            <span className="visual-spark spark-two">✳</span>
                        </div>

                        <div className="visual-bottom">
                            <div>
                                <strong>Report. Track. Collect.</strong>
                                <span>A cleaner community</span>
                            </div>
                            <span className="visual-arrow">
                                <ArrowUpRight size={22} />
                            </span>
                        </div>
                    </div>

                    <div className="floating-card floating-card-top">
                        <span className="floating-icon">
                            <CheckCircle2 size={19} />
                        </span>
                        <span>
                            <strong>Report received</strong>
                            <small>Status: Reported</small>
                        </span>
                    </div>

                    <div className="floating-card floating-card-bottom">
                        <span className="floating-number">01</span>
                        <span>
                            <strong>Track progress</strong>
                            <small>Reported, In Progress, Collected</small>
                        </span>
                    </div>
                </div>
            </section>

            <section className="intro-strip">
                <div className="intro-strip-heading">
                    <span className="section-kicker">The idea</span>
                    <h2>Clean surroundings start with a simple report.</h2>
                </div>

                <p>Our system connects citizens and administrators so that garbage problems are reported, reviewed and cleared quickly and transparently.</p>
            </section>

            <section className="about-section" id="about">
                <div className="about-visual">
                    <div className="about-art">
                        <div className="about-art-circle">
                            <Leaf size={76} strokeWidth={1.2} />
                        </div>
                        <span className="about-art-label">Think green</span>
                        <span className="about-art-number">02</span>
                    </div>

                    <div className="about-caption">
                        <span>Our belief</span>
                        <strong>Every clean street begins with one report.</strong>
                    </div>
                </div>

                <div className="about-content">
                    <span className="section-kicker">About</span>

                    <h2>
                        A simple way to
                        <span> manage waste reports.</span>
                    </h2>

                    <p>The Smart Waste Management System lets users report uncollected garbage by area, landmark and waste type, with a short description of the problem.</p>
                    <p>Administrators review every report, update its status as work progresses, and keep the community informed until the waste is collected.</p>

                    <div className="about-points">
                        <div>
                            <CheckCircle2 size={19} />
                            <span>Easy waste reporting</span>
                        </div>
                        <div>
                            <CheckCircle2 size={19} />
                            <span>Real-time status tracking</span>
                        </div>
                        <div>
                            <CheckCircle2 size={19} />
                            <span>Secure role-based access</span>
                        </div>
                    </div>
                </div>
            </section>

            <section className="objectives-section" id="objectives">
                <div className="section-heading">
                    <span className="section-kicker">Objectives</span>
                    <h2>
                        What this system
                        <br />
                        <span>aims to achieve</span>
                    </h2>
                    <p>Four goals that guide the design of the application.</p>
                </div>

                <div className="objectives-grid">
                    <article className="objective-card objective-card-dark">
                        <span className="objective-number">01</span>
                        <div className="objective-icon">
                            <ClipboardCheck size={27} />
                        </div>
                        <h3>Easy reporting</h3>
                        <p>Let any registered user report waste problems quickly with the details that matter.</p>
                        <span className="objective-bottom">For citizens</span>
                    </article>

                    <article className="objective-card objective-card-lime">
                        <span className="objective-number">02</span>
                        <div className="objective-icon">
                            <MapPin size={27} />
                        </div>
                        <h3>Location details</h3>
                        <p>Capture the area and nearby landmark so the waste can be found easily.</p>
                        <span className="objective-bottom">Area and landmark</span>
                    </article>

                    <article className="objective-card objective-card-paper">
                        <span className="objective-number">03</span>
                        <div className="objective-icon">
                            <Truck size={27} />
                        </div>
                        <h3>Faster collection</h3>
                        <p>Help administrators prioritise and update collection work in a clear order.</p>
                        <span className="objective-bottom">For administrators</span>
                    </article>

                    <article className="objective-card objective-card-olive">
                        <span className="objective-number">04</span>
                        <div className="objective-icon">
                            <Leaf size={27} />
                        </div>
                        <h3>Cleaner community</h3>
                        <p>Encourage responsible waste disposal and a healthier neighbourhood.</p>
                        <span className="objective-bottom">For everyone</span>
                    </article>
                </div>
            </section>

            <section className="process-section" id="how-it-works">
                <div className="process-heading">
                    <div>
                        <span className="section-kicker">How it works</span>
                        <h2>
                            From report to
                            <br />
                            <span>collection in four steps</span>
                        </h2>
                    </div>

                    <p>A simple flow that keeps users and administrators on the same page.</p>
                </div>

                <div className="process-grid">
                    <article className="process-step">
                        <span className="process-step-number">01</span>
                        <div className="process-step-icon">
                            <ClipboardCheck size={28} />
                        </div>
                        <h3>Register and log in</h3>
                        <p>Create an account and log in securely.</p>
                    </article>

                    <article className="process-step">
                        <span className="process-step-number">02</span>
                        <div className="process-step-icon">
                            <MapPin size={28} />
                        </div>
                        <h3>Report the waste</h3>
                        <p>Enter the area, landmark, waste type and description.</p>
                    </article>

                    <article className="process-step">
                        <span className="process-step-number">03</span>
                        <div className="process-step-icon">
                            <ClipboardCheck size={28} />
                        </div>
                        <h3>Admin reviews</h3>
                        <p>The administrator reviews it and moves it to In Progress.</p>
                    </article>

                    <article className="process-step">
                        <span className="process-step-number">04</span>
                        <div className="process-step-icon">
                            <Recycle size={28} />
                        </div>
                        <h3>Waste collected</h3>
                        <p>Once cleared, the report is marked Collected.</p>
                    </article>
                </div>
            </section>

            <section className="cta-section">
                <div className="cta-decoration">
                    <Recycle size={180} strokeWidth={0.7} />
                </div>

                <div className="cta-content">
                    <span className="section-kicker">Join us</span>
                    <h2>
                        Ready to make a difference?
                        <br />
                        Report your first issue today.
                    </h2>
                    <p>Create a free account and help keep your area clean.</p>

                    <Link
                        to={isAuthenticated ? dashboardLink : "/register"}
                        className="button-light"
                    >
                        {isAuthenticated ? "Open dashboard" : "Join now"}
                        <ArrowUpRight size={18} />
                    </Link>
                </div>
            </section>

            <section className="contact-section" id="contact">
                <div className="contact-intro">
                    <span className="section-kicker">Contact</span>
                    <h2>
                        Questions or
                        <br />
                        <span>suggestions?</span>
                    </h2>
                    <p>We would love to hear from you.</p>
                </div>

                <div className="contact-details">
                    <div className="contact-item">
                        <span className="contact-item-icon">
                            <Mail size={21} />
                        </span>
                        <span>
                            <small>Email</small>
                            <strong>Coming Soon</strong>
                        </span>
                    </div>

                    <div className="contact-item">
                        <span className="contact-item-icon">
                            <Phone size={21} />
                        </span>
                        <span>
                            <small>Phone</small>
                            <strong>Coming Soon</strong>
                        </span>
                    </div>

                    <div className="contact-note">Contact details will be added soon.</div>
                </div>
            </section>

            <footer className="home-footer">
                <Link to="/" className="home-logo footer-logo">
                    <span className="logo-symbol">
                        <Recycle size={23} />
                    </span>
                    <span>
                        <strong>ReCircle</strong>
                        <small>SMART WASTE MANAGEMENT</small>
                    </span>
                </Link>

                <p>Making waste reporting simple, transparent and effective.</p>

                <div className="footer-links">
                    <a href="#home">Home</a>
                    <a href="#about">About</a>
                    <a href="#contact">Contact</a>
                </div>

                <span className="copyright">
                    © {new Date().getFullYear()} ReCircle. All rights reserved.
                </span>
            </footer>
        </main>
    );
}

export default Home;