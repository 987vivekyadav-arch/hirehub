import React, { useEffect } from "react";
import "./FindJob.css";
import saveJobs from "./savedjob.js";
import { useNavigate } from "react-router-dom";

function FindJob() {

const navigate=useNavigate()

    const [jobs, setJobs] = React.useState([]);
    const [companies, setCompanies] = React.useState([]);
    const [search, setSearch] = React.useState("");

    useEffect(function() {

        fetch("https://hirehub-wvfe.onrender.com/findjobs", {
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

        })
        .catch(function(error) {
            console.log(error);
        });

    }, []);


    const filteredJobs = jobs.filter(function(item) {

        return (
            (item.job || "").toLowerCase().includes(search.toLowerCase()) ||
            (item.category || "").toLowerCase().includes(search.toLowerCase()) ||
            (item.location || "").toLowerCase().includes(search.toLowerCase()) ||
            (item.company || "").toLowerCase().includes(search.toLowerCase())
        );

    });


    return (

        <div className="findjob-page">

            <div className="findjob-header">
                <div>
                  
                    <h1>Find Jobs</h1>
                    <p>Discover opportunities and find your next career.</p>
                </div>
            </div>


            <div className="findjob-search">
                <input
                    placeholder="Search job title, company, category or location..."
                    value={search}
                    onChange={function(e) {
                        setSearch(e.target.value);
                    }}
                />
            </div>


            <div className="findjob-heading">
                <h2>Latest Jobs</h2>
                <span>{filteredJobs.length} Jobs Found</span>
            </div>


            <div className="findjob-list">

                {filteredJobs.map(function(item) {


                    const companydata = companies.find(function(company) {
                        return company.company === item.company;
                    });

                    return (

                        <div className="findjob-card" key={item._id}
                        onClick={function(){
                            navigate("/jobdetail/"+item._id)
                        }}
                        >

                            {/* COMPANY COVER */}

                            <div className="findjob-company-cover">

                                {companydata && companydata.cover && (
                                    <img
                                        src={"https://hirehub-wvfe.onrender.com/uploads/" + companydata.cover}
                                        alt="Company Cover"
                                    />
                                )}

                            </div>


                            {/* SAVE BUTTON */}

                           


                            {/* COMPANY LOGO AND JOB TITLE */}

                            <div className="findjob-card-top">

                                <div className="findjob-company-logo">

                                    {companydata && companydata.logo ? (

                                        <img
                                            src={"https://hirehub-wvfe.onrender.com/uploads/" + companydata.logo}
                                            alt="Company Logo"
                                        />

                                    ) : (

                                        (item.company || item.job || "J")
                                            .charAt(0)
                                            .toUpperCase()

                                    )}

                                </div>


                                <div className="findjob-title">

                                    <h3>{item.job}</h3>

                                    <p>{item.company || item.category}</p>

                                </div>
 <button
                                className="findjob-save"
                                onClick={function(e) {
                                    e.stopPropagation()
                                    saveJobs(item._id.toString())
                                    .then(function(data) {
                                        console.log(data);
                                        alert("Job saved successfully");
                                    })
                                    .catch(function(error) {
                                        console.log(error);
                                    });

                                }}
                            >
                                
                            </button>
                            </div>


                            {/* JOB DETAILS */}

                            <div className="findjob-details">

                                <span>📍 {item.location}</span>
                                <span>💼 {item.experience}</span>
                                <span>⏱ {item.type}</span>
                                <span>🏠 {item.mode}</span>

                            </div>


                            {/* DESCRIPTION */}

                            


                            {/* SALARY AND APPLY */}

                            <div className="findjob-card-bottom">

                                <div className="findjob-salary">
                                    ₹{item.salary}
                                </div>

                                <button
                                    className="findjob-apply"
                                    onClick={function() {

                                        fetch("https://hirehub-wvfe.onrender.com/apply", {
                                            method: "POST",
                                            headers: {
                                                "Content-Type": "application/json",
                                                "Authorization": "Bearer " + localStorage.getItem("token")
                                            },
                                            body: JSON.stringify({
                                                jobid: item._id
                                            })
                                        })
                                        .then(function(response) {
                                            return response.json();
                                        })
                                        .then(function(data) {
                                            console.log(data);
                                            alert(data.message || "Application submitted");
                                        })
                                        .catch(function(error) {
                                            console.log(error);
                                        });

                                    }}
                                >
                                    Apply Now
                                </button>

                            </div>

                        </div>

                    );

                })}


                {filteredJobs.length === 0 && (

                    <div className="findjob-empty">
                        <h3>No Jobs Found</h3>
                        <p>Try searching with another job title or location.</p>
                    </div>

                )}

            </div>

        </div>

    );

}

export default FindJob;