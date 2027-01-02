import React,{useEffect} from "react"
import { useNavigate } from "react-router-dom"
import "./HomeEmployer.css"

function HomeEmployer(){

    const navigate = useNavigate()

    const [jobs,setJobs] = React.useState([])
    const [company,setCompany] = React.useState({})
    const [activejobs,setActivejobs] = React.useState(0)
    const [applications,setApplications] = React.useState(0)


    // IMAGE URL HELPER

    function imageUrl(photo){

        if(!photo){
            return ""
        }

        if(photo.startsWith("http")){
            return photo
        }

        if(photo.startsWith("/uploads/")){
            return "https://hirehub-wvfe.onrender.com" + photo
        }

        return "https://hirehub-wvfe.onrender.com/uploads/" + photo
    }


    useEffect(function(){

        fetch("https://hirehub-wvfe.onrender.com/homeemployer",{
            method:"GET",
            headers:{
                "Authorization":"Bearer "+localStorage.getItem("token")
            }
        })
        .then(function(response){
            return response.json()
        })
        .then(function(data){

            console.log(data)
            console.log(data.company)

            setJobs(data.jobs || [])
            setCompany(data.company || {})
            setActivejobs(data.activejobs || 0)
            setApplications(data.applications || 0)

        })
        .catch(function(error){
            console.log(error)
        })

    },[])


    const fields=[
        company.company,
        company.industry,
        company.size,
        company.year,
        company.website,
        company.location,
        company.cover,
        company.logo
    ]

    const progress=Math.round(
        fields.filter(function(item){
            return item && String(item).trim()
        }).length / fields.length * 100
    )


    return(
        <div className="employer-home">

            {/* WELCOME AND COMPANY PROFILE */}

            <div className="employer-welcome-row">

                <div className="employer-hero">

                    <div className="employer-hero-glow"></div>

                    <div className="employer-hero-text">

                        <span className="employer-hero-label">
                            HIREHUB BUSINESS
                        </span>

                        <h1>Welcome back,</h1>

                        <h2>
                            {company.company || "Your Company"} <span>👋</span>
                        </h2>

                        <p>
                            Find exceptional talent, manage your job postings,
                            and build your next great team with HireHub.
                        </p>

                        <button onClick={function(){
                            navigate("/postjob")
                        }}>
                            <span>＋</span> Post a Job
                            <b>→</b>
                        </button>

                    </div>

                    {company.cover && (
                        <img
                            className="employer-hero-image"
                            src={imageUrl(company.cover)}
                            alt="Company cover"
                        />
                    )}

                    <div className="employer-hero-bottom-glow"></div>

                </div>


                {/* COMPANY PROFILE */}

                <div className="employer-profile-card">

                    <div className="employer-profile-top">
                        <div>
                            <span className="employer-card-label">YOUR BUSINESS</span>
                            <h3>Company Profile</h3>
                        </div>

                        <span className="employer-profile-symbol">✦</span>
                    </div>


                    <div className="employer-company-info">

                        {company.logo ? (

                            <img
                                className="employer-logo"
                                src={imageUrl(company.logo)}
                                alt="Company logo"
                            />

                        ) : (

                            <div className="employer-logo-placeholder">
                                🏢
                            </div>

                        )}

                        <div>
                            <h4>{company.company || "Company Name"}</h4>
                            <p>{company.industry || "Company Industry"}</p>
                        </div>

                    </div>


                    <div className="employer-progress-heading">
                        <span>Profile Completion</span>
                        <b>{progress}%</b>
                    </div>

                    <div className="employer-progress">
                        <div style={{width:progress+"%"}}></div>
                    </div>

                    <button onClick={function(){
                        navigate("/companyprofile")
                    }}>
                        <span>✎</span> Edit Company Profile
                        <b>→</b>
                    </button>

                </div>

            </div>


            {/* STATISTICS */}

            <div className="employer-stats">

                <div className="employer-stat-card">

                    <div className="employer-stat-icon">
                        💼
                    </div>

                    <div>
                        <span className="employer-stat-label">TOTAL POSTINGS</span>
                        <h2>{jobs.length}</h2>
                        <p>Jobs posted by you</p>
                    </div>

                    <div className="employer-stat-decoration">01</div>

                </div>


                <div className="employer-stat-card">

                    <div className="employer-stat-icon">
                        ◈
                    </div>

                    <div>
                        <span className="employer-stat-label">CURRENTLY ACTIVE</span>
                        <h2>{activejobs}</h2>
                        <p>Active job opportunities</p>
                    </div>

                    <div className="employer-stat-decoration">02</div>

                </div>


                <div className="employer-stat-card">

                    <div className="employer-stat-icon">
                        👥
                    </div>

                    <div>
                        <span className="employer-stat-label">CANDIDATES</span>
                        <h2>{applications}</h2>
                        <p>Total applications received</p>
                    </div>

                    <div className="employer-stat-decoration">03</div>

                </div>

            </div>


            {/* RECENT JOBS AND QUICK ACTIONS */}

            <div className="employer-bottom-grid">


                {/* RECENT JOBS */}

                <div className="employer-recent">

                    <div className="employer-section-heading">

                        <div>
                            <span className="employer-card-label">YOUR ACTIVITY</span>
                            <h3>Recent Job Postings</h3>
                            <p>Keep track of your latest opportunities.</p>
                        </div>

                        <button onClick={function(){
                            navigate("/managejobs")
                        }}>
                            View All <span>→</span>
                        </button>

                    </div>


                    {jobs.length===0 ? (

                        <div className="employer-empty">

                            <div className="employer-empty-icon">
                                📋
                            </div>

                            <h3>No jobs posted yet</h3>

                            <p>
                                Your next great hire starts with your first job posting.
                            </p>

                            <button onClick={function(){
                                navigate("/postjob")
                            }}>
                                ＋ Post Your First Job
                            </button>

                        </div>

                    ) : (

                        <div className="employer-job-list">

                            {jobs.slice(0,5).map(function(item){

                                return(

                                    <div className="employer-job-row" key={item._id}>

                                        <div className="employer-job-icon">
                                            💼
                                        </div>

                                        <div className="employer-job-info">
                                            <h4>{item.job}</h4>
                                            <p>⌖ {item.location || "Location not specified"}</p>
                                        </div>

                                        <span className="employer-job-type">
                                            {item.type}
                                        </span>

                                        <span className="employer-job-status">
                                            <span></span> Posted
                                        </span>

                                    </div>

                                )

                            })}

                        </div>

                    )}

                </div>


                {/* QUICK ACTIONS */}

                <div className="employer-quick">

                    <div className="employer-section-heading">
                        <div>
                            <span className="employer-card-label">GET THINGS DONE</span>
                            <h3>Quick Actions</h3>
                            <p>Manage your business faster.</p>
                        </div>
                    </div>


                    <div onClick={function(){
                        navigate("/postjob")
                    }}>
                        <span className="employer-quick-icon">＋</span>

                        <div>
                            <h4>Post a New Job</h4>
                            <p>Find your next employee</p>
                        </div>

                        <b>→</b>
                    </div>


                    <div onClick={function(){
                        navigate("/managejobs")
                    }}>
                        <span className="employer-quick-icon">▤</span>

                        <div>
                            <h4>Manage Jobs</h4>
                            <p>View and update postings</p>
                        </div>

                        <b>→</b>
                    </div>


                    <div onClick={function(){
                        navigate("/companyprofile")
                    }}>
                        <span className="employer-quick-icon">🏢</span>

                        <div>
                            <h4>Company Profile</h4>
                            <p>Update your business details</p>
                        </div>

                        <b>→</b>
                    </div>

                </div>

            </div>

        </div>
    )

}

export default HomeEmployer