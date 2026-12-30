import React from "react";
import { useNavigate } from "react-router-dom";
import "./FirstScreen.css";

function FirstScreen(){

    const navigate = useNavigate();

    return(

        <div className="first-screen">

            {/* BACKGROUND LIGHTS */}

            <div className="first-bg-glow first-glow-one"></div>
            <div className="first-bg-glow first-glow-two"></div>
            <div className="first-bg-glow first-glow-three"></div>

            {/* NAVIGATION */}

            <nav className="first-navbar">

                <div className="first-brand">
                    <div className="first-brand-icon">H</div>
                    <h2>Hire<span>Hub</span></h2>
                </div>

                <div className="first-nav-links">
                    <a href="#home">Home</a>
                    <a href="#features">Features</a>
                    <a href="#about">About</a>
                </div>

                <div className="first-nav-buttons">

                    <button
                        className="first-login-button"
                        onClick={function(){
                            navigate("/login");
                        }}
                    >
                        Login
                    </button>

                    <button
                        className="first-register-button"
                        onClick={function(){
                            navigate("/register");
                        }}
                    >
                        Get Started <span>→</span>
                    </button>

                </div>

            </nav>


            {/* HERO */}

            <main id="home" className="first-hero">

                <div className="first-hero-content">

                    <div className="first-eyebrow">
                        <span className="first-live-dot"></span>
                        YOUR FUTURE STARTS HERE
                    </div>

                    <h1>
                        Discover Your
                        <br/>
                        <span>Next Big</span>
                        <br/>
                        Opportunity.
                    </h1>

                    <p>
                        Connect with opportunities, discover talented people,
                        and build your career with HireHub.
                        Your next chapter starts with one click.
                    </p>

                    <div className="first-hero-buttons">

                        <button
                            className="first-primary-button"
                            onClick={function(){
                                navigate("/register");
                            }}
                        >
                            Create Your Account
                            <span>↗</span>
                        </button>

                        <button
                            className="first-secondary-button"
                            onClick={function(){
                                navigate("/login");
                            }}
                        >
                            Already a Member? Login
                        </button>

                    </div>

                    <div className="first-trust-line">
                        <span className="first-trust-icon">✦</span>
                        A smarter way to connect talent and opportunity.
                    </div>

                </div>


                {/* 3D VISUAL */}

                <div className="first-visual">

                    <div className="first-orbit first-orbit-one"></div>
                    <div className="first-orbit first-orbit-two"></div>

                    <div className="first-visual-glow"></div>

                    {/* MAIN GLASS CARD */}

                    <div className="first-main-card">

                        <div className="first-card-top">
                            <div>
                                <span>HIREHUB EXPERIENCE</span>
                                <h3>Your Career. Your Future.</h3>
                            </div>

                            <div className="first-card-star">✦</div>
                        </div>

                        <div className="first-card-illustration">

                            <div className="first-illustration-circle">
                                <div className="first-illustration-person">
                                    <div className="first-person-head"></div>
                                    <div className="first-person-body"></div>
                                </div>
                            </div>

                            <div className="first-floating-symbol first-symbol-one">
                                ✧
                            </div>

                            <div className="first-floating-symbol first-symbol-two">
                                ↗
                            </div>

                            <div className="first-floating-symbol first-symbol-three">
                                ✦
                            </div>

                        </div>

                        <div className="first-card-bottom">
                            <div>
                                <small>YOUR NEXT CHAPTER</small>
                                <h3>Starts Here.</h3>
                            </div>

                            <div className="first-card-arrow">↗</div>
                        </div>

                    </div>


                    {/* FLOATING JOB CARD */}

                    <div className="first-floating-card first-job-float">

                        <div className="first-float-icon">💼</div>

                        <div>
                            <small>CAREER OPPORTUNITY</small>
                            <h4>Find Your Dream Job</h4>
                            <span>Explore new possibilities</span>
                        </div>

                    </div>


                    {/* FLOATING CONNECTION CARD */}

                    <div className="first-floating-card first-people-float">

                        <div className="first-people-icons">
                            <span>👤</span>
                            <span>👥</span>
                        </div>

                        <div>
                            <small>BUILD CONNECTIONS</small>
                            <h4>Grow Your Network</h4>
                        </div>

                    </div>

                    <div className="first-decoration first-decoration-one"></div>
                    <div className="first-decoration first-decoration-two"></div>

                </div>

            </main>


            {/* FEATURES */}

            <section id="features" className="first-features">

                <div className="first-feature-heading">
                    <span>ONE PLATFORM. MORE POSSIBILITIES.</span>
                    <h2>Everything You Need to <span>Move Forward.</span></h2>
                </div>

                <div className="first-feature-grid">

                    <div className="first-feature-card">

                        <div className="first-feature-icon">⌕</div>

                        <h3>Find Opportunities</h3>

                        <p>
                            Discover job opportunities that match your
                            skills, interests and career goals.
                        </p>

                        <span className="first-feature-number">01</span>

                    </div>


                    <div className="first-feature-card">

                        <div className="first-feature-icon">✧</div>

                        <h3>Build Your Profile</h3>

                        <p>
                            Showcase your experience, skills and
                            professional achievements.
                        </p>

                        <span className="first-feature-number">02</span>

                    </div>


                    <div className="first-feature-card">

                        <div className="first-feature-icon">♧</div>

                        <h3>Connect with People</h3>

                        <p>
                            Meet professionals, grow your network
                            and create meaningful connections.
                        </p>

                        <span className="first-feature-number">03</span>

                    </div>


                    <div className="first-feature-card">

                        <div className="first-feature-icon">◈</div>

                        <h3>Hire Great Talent</h3>

                        <p>
                            Employers can discover candidates
                            and build their next great team.
                        </p>

                        <span className="first-feature-number">04</span>

                    </div>

                </div>

            </section>


            {/* BOTTOM CALL TO ACTION */}

            <section id="about" className="first-bottom-cta">

                <div>
                    <span>YOUR NEXT STEP BEGINS TODAY</span>

                    <h2>
                        Ready to make your
                        <br/>
                        <span>next move?</span>
                    </h2>

                    <p>
                        Join HireHub and take the next step in your
                        professional journey.
                    </p>
                </div>

                <button
                    onClick={function(){
                        navigate("/register");
                    }}
                >
                    Join HireHub <span>↗</span>
                </button>

            </section>


            {/* FOOTER */}

            <footer className="first-footer">

                <div className="first-brand">
                    <div className="first-brand-icon">H</div>
                    <h2>Hire<span>Hub</span></h2>
                </div>

                <p>Connecting talent with opportunity.</p>

                <span>© 2026 HireHub. All rights reserved.</span>

            </footer>

        </div>

    );

}

export default FirstScreen;