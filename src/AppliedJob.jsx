import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./AppliedJob.css";

function AppliedJob() {

    const navigate=useNavigate()
    const [jobs, setJobs] = React.useState([]);
    const [companies, setCompanies] = React.useState([]);

    useEffect(function() {

        fetch("https://hirehub-wvfe.onrender.com/appliedjob", {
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
            setCompanies(data.company || []);
        });

    }, []);

    return (
        <div className="applied-page">

            <div className="applied-header">
                <h1>Applied Jobs</h1>
                <p>Track your job applications in one place.</p>
            </div>

            <div className="applied-summary">
                <h3>Total Applications: {jobs.length}</h3>
            </div>

            <div className="applied-list">

                {jobs.map(function(item) {

                    const companydata = companies.find(function(companyitem) {
                        return companyitem.company === item.company;
                    });

                    return (
                        <div className="applied-card" key={item._id}
                        onClick={function() {
                                    navigate("/jobdetail/" + item._id);
                                }}
                        >

                            <div className="applied-cover">
                                {companydata && companydata.cover ? (
                                    <img
                                        src={"https://hirehub-wvfe.onrender.com/uploads/" + companydata.cover}
                                        alt="Company cover"
                                    />
                                ) : (
                                    <div className="applied-cover-placeholder"></div>
                                )}
                            </div>

                            <div className="applied-company-row">

                                <div className="applied-company-logo">
                                    {companydata && companydata.logo ? (
                                        <img
                                            src={"https://hirehub-wvfe.onrender.com/uploads/" + companydata.logo}
                                            alt="Company logo"
                                        />
                                    ) : (
                                        (item.company || "C").charAt(0).toUpperCase()
                                    )}
                                </div>

                                <div className="applied-top">
                                    <div>
                                        <h2>{item.job}</h2>
                                        <p>{item.company}</p>
                                    </div>

                                    <span className="applied-status">
                                        {item.status}
                                    </span>
                                </div>

                            </div>

                            <div className="applied-industry">
                                {item.industry}
                            </div>

                            <div className="applied-details">
                                <span>📍 {item.location}</span>
                                <span>💼 {item.experience}</span>
                                <span>⏰ {item.type}</span>
                                <span>🏠 {item.mode}</span>
                                <span>📂 {item.category}</span>
                            </div>

                            

                            <div className="applied-bottom">
                                <h3>₹{item.salary}</h3>
                                <span>Application Submitted</span>
                            </div>

                        </div>
                    );

                })}

                {jobs.length === 0 && (
                    <div className="applied-empty">
                        <h2>No Applications Yet</h2>
                        <p>Find jobs and apply to see them here.</p>
                    </div>
                )}

            </div>

        </div>
    );
}

export default AppliedJob;