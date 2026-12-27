import React, {useEffect} from "react";
import {useNavigate} from "react-router-dom";
import "./Home.css";

function Home(){

    const navigate = useNavigate();

    const [jobs,setJobs] = React.useState([]);
    const [search,setSearch] = React.useState("");
    const [profile,setProfile] = React.useState({});

    const[active,setActive]=React.useState(false)

    useEffect(function(){

        fetch("http://localhost:5000/home",{
            method:"GET",
            headers:{
                "Authorization":"Bearer "+localStorage.getItem("token")
            }
        })
        .then(function(response){
            return response.json();
        })
        .then(function(data){

            console.log(data);

            setJobs(data.data || []);
            setProfile(data.profile || {});

        });

    },[]);


    const filteredJobs = jobs.filter(function(item){

        return (
            (item.job || "").toLowerCase().includes(search.toLowerCase()) ||
            (item.company || "").toLowerCase().includes(search.toLowerCase())
        );

    });


    const categories = [
        "IT / Software",
        "Marketing",
        "Engineering",
        "Customer Support",
        "Finance",
        "Healthcare",
        "Education",
        "More"
    ];


    const completionFields = [
        profile.name,
        profile.date,
        profile.email,
        profile.phone,
        profile.location,
        profile.job,
        profile.exper,
        profile.photo
    ];

    const completedFields = completionFields.filter(function(item){
        return item && item.toString().trim() !== "";
    }).length;

    const profileCompletion = Math.round(
        (completedFields / completionFields.length) * 100
    );


    return(

        <div className="home-page">

            {/* TOP BAR */}

            <div className="home-topbar">

                <input
                    type="text"
                    placeholder="Search jobs, companies, or skills..."
                    value={search}
                    onChange={function(e){
                        setSearch(e.target.value);
                    }}
                />

                <div className="home-user">

                    <span>🔔</span>

                    {profile.photo ? (

                        <img
                            className="home-avatar"
                            src={"http://localhost:5000/uploads/"+profile.photo}
                        />

                    ) : (

                        <span className="home-avatar">
                            {profile.name ? profile.name.charAt(0).toUpperCase() : "U"}
                        </span>

                    )}

                    <span>{profile.name || "User"}</span>

                </div>

            </div>


            {/* HERO AND PROFILE */}

            <div className="home-main-grid">

                <div className="home-hero">

                    {profile.cover && (

                        <img
                            className="home-cover-photo"
                            src={"http://localhost:5000/uploads/"+profile.cover}
                        />

                    )}

                    <div className="home-hero-content">

                        <h1>
                            Find Your<br/>
                            Next Job
                        </h1>

                        <p>
                            Explore opportunities from top
                            companies and grow your career.
                        </p>

                        <button onClick={function(){
                            navigate("/findjobs");
                        }}>
                            Find Jobs →
                        </button>

                    </div>

                </div>


                {/* PROFILE CARD */}

                <div className="home-profile-card"
                onClick={function(){
                  navigate("/viewprofile")
                }}
                >

                    <h3>My Profile</h3>

                    {profile.photo ? (

                        <img
                            className="home-profile-photo"
                            src={"http://localhost:5000/uploads/"+profile.photo}
                        />

                    ) : (

                        <div className="home-profile-placeholder">
                            {profile.name ? profile.name.charAt(0).toUpperCase() : "U"}
                        </div>

                    )}

                    <h4>{profile.name || "Your Name"}</h4>

                    <p>{profile.job || "Add your job title"}</p>

                    <p>{profile.location || "Add your location"}</p>


                    <div className="home-profile-progress">

                        <div className="home-progress-text">
                            <span>Profile Completion</span>
                            <b>{profileCompletion}%</b>
                        </div>

                        <div className="home-progress-bar">
                            <div
                                className="home-progress-fill"
                                style={{width:profileCompletion+"%"}}
                            ></div>
                        </div>

                    </div>

                    <p className="home-profile-message">
                        Complete your profile to improve your chances.
                    </p>

                    <button onClick={function(){
                        navigate("/profile");
                    }}>
                        ✎ View Profile
                    </button>

                </div>

            </div>


            {/* CATEGORIES */}

            <div className="home-categories">

                {categories.map(function(item,index){

                    return(

                        <div
                            className="home-category"
                            key={index}
                            onClick={function(){
                                navigate("/findjobs");
                            }}
                        >

                            <span>
                                {["⌘","✦","⚙","☏","▥","♡","▤","⊞"][index]}
                            </span>

                            <p>{item}</p>

                        </div>

                    );

                })}

            </div>


            {/* CONTENT */}

            <div className="home-content-grid">

                <div className="home-recommended">

                    <div className="home-section-title">

                        <h2>Recommended Jobs</h2>

                        <button onClick={function(){
                            navigate("/findjobs");
                        }}>
                            View All →
                        </button>

                    </div>


                    {filteredJobs.map(function(item){

                        return(

                            <div className="home-job-card" key={item._id}
                             onClick={function(){
                            navigate("/jobdetail/"+item._id)
                        }}
                            >

                                <div className="home-company-icon">
                                    {item.company ? item.company.charAt(0).toUpperCase() : "H"}
                                </div>

                                <div className="home-job-info">

                                    <h3>{item.job}</h3>

                                    <p>{item.company || "Company"}</p>

                                    <div className="home-job-tags">

                                        <span>₹{item.salary}</span>
                                        <span>{item.experience}</span>
                                        <span>{item.mode}</span>

                                    </div>

                                </div>


                                <button
                                    className="home-apply"
                                    onClick={function(){

                                        fetch("http://localhost:5000/apply",{
                                            method:"POST",
                                            headers:{
                                                "Content-Type":"application/json",
                                                "Authorization":"Bearer "+localStorage.getItem("token")
                                            },
                                            body:JSON.stringify({
                                                jobid:item._id
                                            })
                                        })
                                        .then(function(response){
                                            return response.json();
                                        })
                                        .then(function(data){
                                            alert(data.message || "Application submitted");
                                        });

                                    }}
                                >
                                    Apply Now
                                </button>

                            </div>

                        );

                    })}


                    {filteredJobs.length === 0 && (

                        <div className="home-empty">

                            <h3>No Recommended Jobs</h3>

                            <p>
                                Try searching or explore all available jobs.
                            </p>

                            <button onClick={function(){
                                navigate("/findjobs");
                            }}>
                                Explore Jobs
                            </button>

                        </div>

                    )}

                </div>


                {/* RIGHT SECTION */}

                <div className="home-right-section">

                    <div className="home-quick-card">

                        <h2>Quick Actions</h2>

                        <div onClick={function(){
                            navigate("/findjobs");
                        }}>
                            <span>⌕</span>
                            Find Jobs
                            <b>›</b>
                        </div>

                        <div onClick={function(){
                            navigate("/savedjobs");
                        }}>
                            <span>♡</span>
                            Saved Jobs
                            <b>›</b>
                        </div>

                        <div onClick={function(){
                            navigate("/appliedjob");
                        }}>
                            <span>▤</span>
                            Applied Jobs
                            <b>›</b>
                        </div>

                        <div onClick={function(){
                            navigate("/profile");
                        }}>
                            <span>♙</span>
                            Update Profile
                            <b>›</b>
                        </div>

                    </div>


                    <div className="home-boost-card">

                        <span>🚀</span>

                        <div>

                            <h3>Boost Your Chances</h3>

                            <p>
                                Complete your profile and upload your resume.
                            </p>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default Home;