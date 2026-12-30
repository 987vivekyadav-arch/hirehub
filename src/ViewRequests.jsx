import React, { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "./ViewRequests.css";

function ViewRequests() {

    const navigate = useNavigate();
    const { id } = useParams();

    const [profiles, setProfiles] = React.useState([]);

    useEffect(function() {

        fetch("https://hirehub-wvfe.onrender.com/viewrequests/" + id, {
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
            setProfiles(data);
        })
        .catch(function(error) {
            console.log(error);
        });

    }, [id]);

    return (
        <div className="viewrequests-page">

            <div className="viewrequests-heading">
                <h1>Job Applicants</h1>
                <p>People who have applied for this job.</p>
            </div>

            <div className="viewrequests-count">
                <h2>{profiles.length}</h2>
                <p>Total Applicants</p>
            </div>

            <div className="viewrequests-list">

                {profiles.length > 0 ? (

                    profiles.map(function(item) {

                        return (

                            <div className="viewrequests-card" key={item._id}>


                                <div className="viewrequests-top">

                                    {item.photo ? (

                                        <img
                                            className="viewrequests-photo"
                                            src={"https://hirehub-wvfe.onrender.com/uploads/" + item.photo}
                                            alt={item.name}
                                        />

                                    ) : (

                                        <div className="viewrequests-placeholder">
                                            {item.name ? item.name.charAt(0).toUpperCase() : "?"}
                                        </div>

                                    )}

                                    <div className="viewrequests-info">
                                        <h2>{item.name}</h2>
                                        <p>{item.job || "Job title not added"}</p>
                                        <span>{item.location || "Location not added"}</span>
                                    </div>

                                </div>

                                <div className="viewrequests-details">

                                    <div>
                                        <span>Email</span>
                                        <p>{item.email || "Not provided"}</p>
                                    </div>

                                    <div>
                                        <span>Phone</span>
                                        <p>{item.phone || "Not provided"}</p>
                                    </div>

                                    <div>
                                        <span>Experience</span>
                                        <p>{item.exper || "Not provided"}</p>
                                    </div>

                                    <div>
                                        <span>Expected Salary</span>
                                        <p>{item.expected || "Not provided"}</p>
                                    </div>

                                </div>

                                <div className="viewrequests-skills">

                                    <h3>Skills</h3>

                                    {item.skills && item.skills.length > 0 ? (

                                        item.skills.map(function(skill, index) {
                                            return (
                                                <span key={index}>{skill}</span>
                                            );
                                        })

                                    ) : (

                                        <p>No skills added</p>

                                    )}

                                </div>

                                <div className="viewrequests-bottom">

                                    <button onClick={function() {
                                        navigate("/lookprofile/" + item.userid);
                                    }}>
                                        View Profile
                                    </button>

                                </div>

                            </div>

                        );

                    })

                ) : (

                    <div className="viewrequests-empty">
                        <h2>No Applicants Yet</h2>
                        <p>Applicants will appear here when someone applies for this job.</p>
                    </div>

                )}

            </div>

        </div>
    );
}

export default ViewRequests;