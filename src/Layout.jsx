import React from "react";
import { Outlet, Link, NavLink, useNavigate } from "react-router-dom";
import "./Layout.css";

function Layout() {

    const [sidebar, setSidebar] = React.useState(true);
    const status = localStorage.getItem("status");
    const navigate = useNavigate();

    function logout() {
        localStorage.removeItem("token");
        localStorage.removeItem("status");
        setSidebar(false);
        navigate("/login");
    }

    return (
        <div className="layout-page">

            <button
                className="layout-menu-button"
                onClick={function() {
                    setSidebar(!sidebar);
                }}
            >
                {sidebar ? "✕" : "☰"}
            </button>

            {sidebar &&
                <div
                    className="layout-overlay"
                    onClick={function() {
                        setSidebar(false);
                    }}
                ></div>
            }

            <div className={sidebar ? "layout-sidebar open" : "layout-sidebar"}>

                <Link className="layout-logo" to="/">
                    <span className="layout-logo-icon">H</span>
                    <span>HireHub</span>
                </Link>

                <p className="layout-sidebar-title">
                    Jobs • Talent • Opportunities
                </p>

                <div className="layout-nav">

                   

                  

                    {status === "employee" &&
                        <>
 <NavLink
                        className="layout-link"
                        to="/home"
                        end
                        onClick={function() {
                            setSidebar(false);
                        }}
                    >
                        <span>⌂</span>
                        Home
                    </NavLink>

  <NavLink
                        className="layout-link"
                        to="/findjobs"
                        onClick={function() {
                            setSidebar(false);
                        }}
                    >
                        <span>⌕</span>
                        Find Jobs
                    </NavLink>




                            <NavLink
                                className="layout-link"
                                to="/profile"
                                onClick={function() {
                                    setSidebar(false);
                                }}
                            >
                                <span>▣</span>
                                My Profile
                            </NavLink>

                            <NavLink
                                className="layout-link"
                                to="/appliedjob"
                                onClick={function() {
                                    setSidebar(false);
                                }}
                            >
                                <span>▤</span>
                                Applied Jobs
                            </NavLink>

                            <NavLink
                                className="layout-link"
                                to="/savedjob"
                                onClick={function() {
                                    setSidebar(false);
                                }}
                            >
                                <span>♡</span>
                                Saved Jobs
                            </NavLink>






                        </>
                    }

                    {status === "employer" &&
                        <>

 <NavLink
                        className="layout-link"
                        to="/homeemployer"
                        end
                        onClick={function() {
                            setSidebar(false);
                        }}
                    >
                        <span>⌂</span>
                        Home
                    </NavLink>


                      <NavLink
                        className="layout-link"
                        to="/findjobs"
                        onClick={function() {
                            setSidebar(false);
                        }}
                    >
                        <span>⌕</span>
                        Find Jobs
                    </NavLink>




                            <NavLink
                                className="layout-link"
                                to="/companyprofile"
                                onClick={function() {
                                    setSidebar(false);
                                }}
                            >
                                <span>♙</span>
                                Company Profile
                            </NavLink>

                            <NavLink
                                className="layout-link"
                                to="/postjob"
                                onClick={function() {
                                    setSidebar(false);
                                }}
                            >
                                <span>＋</span>
                                Post a Job
                            </NavLink>

                            <NavLink
                                className="layout-link"
                                to="/managejobs"
                                onClick={function() {
                                    setSidebar(false);
                                }}
                            >
                                <span>▤</span>
                                Manage Jobs
                            </NavLink>

 






                        </>
                    }

                   
                </div>


                <NavLink
                                className="layout-link"
                                to="/socialmedia"
                                onClick={function() {
                                    setSidebar(false);
                                }}
                            >
                                <span>▤</span>
                                SocialMedia
                            </NavLink>

                <div className="layout-sidebar-bottom">

                    {!status &&
                        <>
                            <Link
                                className="layout-login"
                                to="/login"
                                onClick={function() {
                                    setSidebar(false);
                                }}
                            >
                                Log In
                            </Link>

                            <Link
                                className="layout-register"
                                to="/register"
                                onClick={function() {
                                    setSidebar(false);
                                }}
                            >
                                Register
                            </Link>
                        </>
                    }

                    {status &&
                        <button
                            className="layout-logout"
                            onClick={logout}
                        >
                            Log Out
                        </button>
                    }

                </div>

            </div>

            <div className={sidebar ? "layout-content shifted" : "layout-content"}>
                <Outlet />
            </div>

        </div>
    );
}

export default Layout;