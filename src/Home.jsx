import React, {useEffect} from "react";
import {useNavigate} from "react-router-dom";
import "./Home.css";

function Home(){

    const navigate = useNavigate();

    const [jobs,setJobs] = React.useState([]);
    const [search,setSearch] = React.useState("");
    const [profile,setProfile] = React.useState({});


    // IMAGE URL HELPER

    function imageUrl(photo){

        if(!photo){
            return "";
        }

        if(photo.startsWith("http")){
            return photo;
        }

        if(photo.startsWith("/uploads/")){
            return "https://hirehub-wvfe.onrender.com" + photo;
        }

        return "https://hirehub-wvfe.onrender.com/uploads/" + photo;
    }


    useEffect(function(){

        fetch("https://hirehub-wvfe.onrender.com/home",{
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

        })
        .catch(function(error){
            console.log(error);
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


    const quickActions = [
        {
            number:"01",
            icon:"⌕",
            title:"Find Your Next Job",
            description:"Explore exciting career opportunities and discover jobs that match your skills.",
            label:"EXPLORE JOBS",
            path:"/findjobs",
            className:"home-action-find"
        },
        {
            number:"02",
            icon:"♡",
            title:"Saved Opportunities",
            description:"Keep your favourite jobs together and return to them whenever you want.",
            label:"VIEW SAVED JOBS",
            path:"/savedjobs",
            className:"home-action-saved"
        },
        {
            number:"03",
            icon:"▤",
            title:"My Applications",
            description:"Track your applications and stay updated on your job search journey.",
            label:"TRACK APPLICATIONS",
            path:"/appliedjob",
            className:"home-action-applied"
        },
        {
            number:"04",
            icon:"♙",
            title:"Build Your Profile",
            description:"Show employers your experience, skills and professional strengths.",
            label:"UPDATE PROFILE",
            path:"/profile",
            className:"home-action-profile"
        }
    ];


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
                            onClick={function(){
                                navigate("/mysocial")
                            }}
                            src={imageUrl(profile.photo)}
                            alt="Profile"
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
                            src={imageUrl(profile.cover)}
                            alt="Profile cover"
                        />

                    )}

                    <div className="home-hero-content">

                        <span className="home-hero-label">
                            YOUR CAREER STARTS HERE
                        </span>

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
                            Find Jobs <span>→</span>
                        </button>

                    </div>

                    <div className="home-hero-decoration"></div>

                </div>


                {/* PROFILE CARD */}

                <div
                    className="home-profile-card"
                    onClick={function(){
                        navigate("/viewprofile");
                    }}
                >

                    <div className="home-profile-heading">
                        <span>YOUR ACCOUNT</span>
                        <b>✦</b>
                    </div>

                    {profile.photo ? (

                        <img
                            className="home-profile-photo"
                            src={imageUrl(profile.photo)}
                            alt="Profile"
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

                    <button
                        onClick={function(e){
                            e.stopPropagation();
                            navigate("/profile");
                        }}
                    >
                        ✎ View Profile
                    </button>

                </div>

            </div>


            {/* LARGE QUICK ACTION ADVERTISEMENT CARDS */}

            <div className="home-action-section">

                <div className="home-action-heading">

                    <div>
                        <span>YOUR CAREER TOOLKIT</span>
                        <h2>Everything You Need, <b>In One Place.</b></h2>
                        <p>Take the next step towards your professional goals.</p>
                    </div>

                    <div className="home-action-heading-icon">
                        ✧
                    </div>

                </div>


                <div className="home-action-grid">

                    {quickActions.map(function(item){

                        return(

                            <div
                                className={"home-action-card "+item.className}
                                key={item.number}
                                onClick={function(){
                                    navigate(item.path);
                                }}
                            >

                                <div className="home-action-card-top">

                                    <span className="home-action-number">
                                        {item.number}
                                    </span>

                                    <span className="home-action-icon">
                                        {item.icon}
                                    </span>

                                </div>

                                <div className="home-action-card-content">

                                    <h3>{item.title}</h3>

                                    <p>{item.description}</p>

                                </div>

                                <div className="home-action-card-bottom">

                                    <span>{item.label}</span>

                                    <b>↗</b>

                                </div>

                                <div className="home-action-card-glow"></div>

                            </div>

                        );

                    })}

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



            {/* RECOMMENDED JOBS */}

            <div className="home-content-grid">

                <div className="home-recommended">

                    <div className="home-section-title">

                        <div>
                            <span>CAREER OPPORTUNITIES</span>
                            <h2>Recommended Jobs</h2>
                        </div>

                        <button onClick={function(){
                            navigate("/findjobs");
                        }}>
                            View All →
                        </button>

                    </div>


                    {filteredJobs.map(function(item){

                        return(

                            <div
                                className="home-job-card"
                                key={item._id}
                                onClick={function(){
                                    navigate("/jobdetail/"+item._id);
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
                                    onClick={function(e){

                                        e.stopPropagation();

                                        fetch("https://hirehub-wvfe.onrender.com/apply",{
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
                                        })
                                        .catch(function(error){
                                            console.log(error);
                                            alert("Something went wrong");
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

                            <div>✧</div>

                            <h3>No Recommended Jobs</h3>

                            <p>
                                Try searching or explore all available jobs.
                            </p>

                            <button onClick={function(){
                                navigate("/findjobs");
                            }}>
                                Explore Jobs →
                            </button>

                        </div>

                    )}

                </div>


                {/* BOOST CARD */}

                <div className="home-boost-card">

                    <div className="home-boost-icon">
                        🚀
                    </div>

                    <span>YOUR NEXT STEP</span>

                    <h3>Make Your Profile Stand Out</h3>

                    <p>
                        Complete your profile, highlight your skills
                        and upload your resume to help employers
                        discover your potential.
                    </p>

                    <button onClick={function(){
                        navigate("/profile");
                    }}>
                        Improve My Profile <b>→</b>
                    </button>

                    <div className="home-boost-decoration">✦</div>

                </div>

            </div>

        </div>

    );

}

export default Home;