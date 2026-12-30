import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./SavedJob.css";

import {
    FaHeart,
    FaBriefcase,
    FaMapMarkerAlt,
    FaMoneyBillWave,
    FaBuilding,
    FaClock
} from "react-icons/fa";

function SavedJob() {

    const navigate = useNavigate();

    const [jobs, setJobs] = React.useState([]);
    const [company, setCompany] = React.useState([]);



function DeleteSavedJob(id){
    fetch("https://hirehub-wvfe.onrender.com/deletesavedjob",{
        method:"POST",
        headers:{"Content-Type":"application/json","Authorization":"Bearer "+localStorage.getItem("token")},
        body:JSON.stringify({
        deleteid:id
        })
    })
    .then(function(response){
return response.json()
    })
     .then(function(data){
    console.log(data)

    const save=jobs.filter(function(item){
       return item._id!==id
    })
    setJobs(save)
    })
}






    useEffect(function() {

        fetch("https://hirehub-wvfe.onrender.com/getsavedjob", {
            method: "GET",
            headers: {
                "Authorization": "Bearer " + localStorage.getItem("token")
            }
        })
        .then(function(response) {
            return response.json();
        })
        .then(function(data) {
            console.log(data);

            setJobs(data.jobs || []);
            setCompany(data.company || []);
        })
        .catch(function(error) {
            console.log(error);
        });

    }, []);

    return (
        <div className="savedjob-page">

            <div className="savedjob-header">

                <div>
                    <span className="savedjob-label">YOUR COLLECTION</span>
                    <h1>Saved Jobs</h1>
                    <p>All your favourite opportunities, in one place.</p>
                </div>

                <div className="savedjob-header-icon">
                    <FaHeart />
                </div>

            </div>

            <div className="savedjob-summary">

                <div className="savedjob-summary-icon"
                
                >
                    <FaHeart />
                </div>

                <div>
                    <h3>{jobs.length}</h3>
                    <p>Saved Opportunities</p>
                </div>

            </div>

            {jobs.length === 0 ? (

                <div className="savedjob-empty">

                    <div className="savedjob-empty-icon">
                        <FaHeart />
                    </div>

                    <h2>No saved jobs yet</h2>

                    <p>
                        Start exploring jobs and save the opportunities
                        that interest you.
                    </p>

                </div>

            ) : (

                <div className="savedjob-grid">

                    {jobs.map(function(item) {

                        const companydata = company.find(function(data) {
                            return data.company === item.company;
                        });

                        return (

                            <div
                                className="savedjob-card"
                                key={item._id}
                                onClick={function() {
                                    navigate("/jobdetail/" + item._id);
                                }}
                            >

                                <div className="savedjob-cover">

                                    {companydata && companydata.cover ? (

                                        <img
                                            src={"https://hirehub-wvfe.onrender.com/uploads/" + companydata.cover}
                                            alt="Company Cover"
                                        />

                                    ) : (

                                        <div className="savedjob-cover-placeholder"></div>

                                    )}

                                </div>

                                <div className="savedjob-card-top">

                                    <div className="savedjob-company-icon">

                                        {companydata && companydata.logo ? (

                                            <img
                                                src={"https://hirehub-wvfe.onrender.com/uploads/" + companydata.logo}
                                                alt="Company Logo"
                                            />

                                        ) : (

                                            <FaBuilding />

                                        )}

                                    </div>

                                    <div className="savedjob-title">

                                        <h2>{item.job}</h2>
                                        <p>{item.company}</p>

                                    </div>

                                    <div className="savedjob-card-heart"
                                    onClick={function(e){
                                        e.stopPropagation()
                                        DeleteSavedJob(item._id)
                                    }}
                                    >
                                        <FaHeart />
                                    </div>

                                </div>

                                <div className="savedjob-category">
                                    {item.category}
                                </div>

                                <div className="savedjob-details">

                                    <div>
                                        <FaBriefcase />
                                        <span>{item.type}</span>
                                    </div>

                                    <div>
                                        <FaMapMarkerAlt />
                                        <span>{item.location}</span>
                                    </div>

                                    <div>
                                        <FaClock />
                                        <span>{item.experience}</span>
                                    </div>

                                    <div>
                                        <FaMoneyBillWave />
                                        <span>₹{item.salary}</span>
                                    </div>

                                </div>

                                <div className="savedjob-card-footer">

                                    <span>
                                        <FaHeart /> Saved Job
                                    </span>

                                    <span>{item.mode}</span>

                                </div>

                            </div>

                        );

                    })}

                </div>

            )}

        </div>
    );
}

export default SavedJob;