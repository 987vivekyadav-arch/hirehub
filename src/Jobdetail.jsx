import React,{useEffect} from "react"
import { useNavigate } from "react-router-dom"
import { useParams } from "react-router-dom"
import "./Jobdetail.css"

function Jobdetail(){

    const navigate=useNavigate()
    const {id}=useParams()

    const[company,setCompany]=React.useState("")
    const[job,setJob]=React.useState("")

    useEffect(function(){

        fetch("https://hirehub-wvfe.onrender.com/jobdetail/"+id,{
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
            setJob(data.job)
            setCompany(data.company)
        })
        .catch(function(error){
            console.log(error)
        })

    },[id])


    function imageUrl(photo){

        if(!photo){
            return ""
        }

        if(photo.startsWith("http")){
            return photo
        }

        if(photo.startsWith("/uploads/")){
            return "https://hirehub-wvfe.onrender.com"+photo
        }

        return "https://hirehub-wvfe.onrender.com/uploads/"+photo

    }


    if(!job){
        return(
            <div className="jobdetail-loading">
                Loading job details...
            </div>
        )
    }


    return(
        <div className="jobdetail-page">

            <button
                className="jobdetail-back"
                onClick={function(){
                    navigate(-1)
                }}
            >
                ← Back to Jobs
            </button>


            {/* COMPANY COVER */}

            <div className="jobdetail-company-cover">

                {company && company.cover &&
                    <img
                        src={imageUrl(company.cover)}
                        alt="Company Cover"
                    />
                }

            </div>


            {/* COMPANY INFORMATION */}

            <div className="jobdetail-company">

                <div className="jobdetail-company-logo">

                    {company && company.logo ?
                        <img
                            src={imageUrl(company.logo)}
                            alt="Company Logo"
                        />
                        :
                        <span>
                            {job.company ? job.company.charAt(0).toUpperCase() : "C"}
                        </span>
                    }

                </div>

                <div className="jobdetail-company-info">

                    <h2>{company ? company.company : job.company}</h2>

                    <p>{company && company.industry}</p>

                    <span>{company && company.location}</span>

                </div>

            </div>


            {/* JOB INFORMATION */}

            <div className="jobdetail-main">

                <div className="jobdetail-heading">

                    <div>
                        <h1>{job.job}</h1>
                        <p>{job.company}</p>
                    </div>

                    <span className="jobdetail-salary">
                        ₹{job.salary}
                    </span>

                </div>


                <div className="jobdetail-tags">

                    <span>📍 {job.location}</span>

                    <span>💼 {job.experience}</span>

                    <span>⏱ {job.type}</span>

                    <span>🏠 {job.mode}</span>

                    <span>▣ {job.category}</span>

                </div>


                <div className="jobdetail-description">

                    <h2>Job Description</h2>

                    <p>{job.description || "No job description provided."}</p>

                </div>


                {/* COMPANY DETAILS */}

                {company &&
                    <div className="jobdetail-about-company">

                        <h2>About Company</h2>

                        <div className="jobdetail-company-details">

                            <p>
                                <strong>Industry:</strong> {company.industry}
                            </p>

                            <p>
                                <strong>Company Size:</strong> {company.size}
                            </p>

                            <p>
                                <strong>Founded:</strong> {company.year}
                            </p>

                            <p>
                                <strong>Location:</strong> {company.location}
                            </p>

                            <p>
                                <strong>Website:</strong> {company.website}
                            </p>

                        </div>


                        {company.highligts && company.highligts.length > 0 &&
                            <div className="jobdetail-highlights">

                                <h3>Company Highlights</h3>

                                {company.highligts.map(function(item,index){
                                    return(
                                        <span key={index}>{item}</span>
                                    )
                                })}

                            </div>
                        }

                    </div>
                }


                {/* COMPANY TEAM */}

                {company && company.team && company.team.length > 0 &&
                    <div className="jobdetail-team">

                        <h2>Our Team</h2>

                        {company.team.map(function(member,index){

                            return(
                                <div className="jobdetail-team-member" key={index}>

                                    <h3>{member.name}</h3>

                                    <p>{member.position}</p>

                                    <span>{member.email}</span>

                                </div>
                            )

                        })}

                    </div>
                }


                {/* COMPANY GALLERY */}

                {company && company.gall && company.gall.length > 0 &&
                    <div className="jobdetail-gallery">

                        <h2>Company Gallery</h2>

                        <div className="jobdetail-gallery-images">

                            {company.gall.map(function(photo,index){

                                return(
                                    <img
                                        key={index}
                                        src={imageUrl(photo)}
                                        alt="Company Gallery"
                                    />
                                )

                            })}

                        </div>

                    </div>
                }


                {/* APPLY BUTTON */}

                <button
                    className="jobdetail-apply"
                    onClick={function(){

                        fetch("https://hirehub-wvfe.onrender.com/apply",{
                            method:"POST",
                            headers:{
                                "Content-Type":"application/json",
                                "Authorization":"Bearer "+localStorage.getItem("token")
                            },
                            body:JSON.stringify({
                                jobid:job._id
                            })
                        })
                        .then(function(response){
                            return response.json()
                        })
                        .then(function(data){
                            alert(data.message || "Application submitted")
                        })
                        .catch(function(error){
                            console.log(error)
                        })

                    }}
                >
                    Apply for this Job →
                </button>

            </div>

        </div>
    )
}

export default Jobdetail