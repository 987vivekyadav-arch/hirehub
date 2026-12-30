import React from "react";
import "./ManageJobs.css";
import { useNavigate } from "react-router-dom";

function ManageJobs(){

    const navigate = useNavigate();

    const [jobs,setJobs] = React.useState([]);
    const [editJob,setEditJob] = React.useState(null);
    const [editData,setEditData] = React.useState({
        job:"",
        category:"",
        location:"",
        salary:"",
        experience:"",
        type:"",
        mode:"",
        description:""
    });

    React.useEffect(function(){

        fetch("https://hirehub-wvfe.onrender.com/managejobs",{
            method:"GET",
            headers:{
                "Authorization":"Bearer "+localStorage.getItem("token")
            }
        })
        .then(function(response){
            return response.json();
        })
        .then(function(data){
            setJobs(data);
            console.log(data);
        })
        .catch(function(error){
            console.log(error);
        });

    },[]);


    // DELETE JOB

    function DeleteJob(id){

        if(!window.confirm("Are you sure you want to delete this job?")){
            return;
        }

        fetch("https://hirehub-wvfe.onrender.com/deletemanagejob",{
            method:"POST",
            headers:{
                "Content-Type":"application/json",
                "Authorization":"Bearer "+localStorage.getItem("token")
            },
            body:JSON.stringify({
                deleteid:id
            })
        })
        .then(function(response){
            return response.json();
        })
        .then(function(data){

            console.log(data);

            // Remove deleted job immediately from the screen
            setJobs(function(previousJobs){
                return previousJobs.filter(function(item){
                    return item._id !== id;
                });
            });

            if(editJob && editJob._id === id){
                setEditJob(null);
            }

        })
        .catch(function(error){
            console.log(error);
            alert("Could not delete job");
        });

    }


    // OPEN EDIT FORM

    function EditJob(item){

        setEditJob(item);

        setEditData({
            job:item.job || "",
            category:item.category || "",
            location:item.location || "",
            salary:item.salary || "",
            experience:item.experience || "",
            type:item.type || "",
            mode:item.mode || "",
            description:item.description || ""
        });

    }


    // UPDATE EDIT FORM VALUES

    function handleEditChange(e){

        const name = e.target.name;
        const value = e.target.value;

        setEditData(function(previous){
            return {
                ...previous,
                [name]:value
            };
        });

    }


    // SAVE UPDATED JOB

    function SaveEdit(){

        fetch("https://hirehub-wvfe.onrender.com/editmanagejob",{
            method:"POST",
            headers:{
                "Content-Type":"application/json",
                "Authorization":"Bearer "+localStorage.getItem("token")
            },
            body:JSON.stringify({
                editid:editJob._id,
                ...editData
            })
        })
        .then(function(response){
            return response.json();
        })
        .then(function(data){

            console.log(data);

            if(data.message){
                alert(data.message);
                return;
            }

            // Update the changed job immediately
            setJobs(function(previousJobs){

                return previousJobs.map(function(item){

                    if(item._id === editJob._id){
                        return data;
                    }

                    return item;

                });

            });

            setEditJob(null);
            alert("Job updated successfully");

        })
        .catch(function(error){
            console.log(error);
            alert("Could not update job");
        });

    }


    return(

        <div className="managejob-page">

            <div className="managejob-header">

                <div>
                    <span className="managejob-eyebrow">EMPLOYER DASHBOARD</span>
                    <h1>Manage Jobs</h1>
                    <p>Manage and track all the jobs you have posted.</p>
                </div>

                <button
                    className="managejob-post-btn"
                    onClick={function(){
                        navigate("/postjob");
                    }}
                >
                    ＋ Post a Job
                </button>

            </div>


            <div className="managejob-summary">

                <div className="managejob-summary-card">
                    <span className="managejob-summary-icon">💼</span>

                    <div>
                        <h2>{jobs.length}</h2>
                        <p>Total Jobs Posted</p>
                    </div>
                </div>

            </div>


            <div className="managejob-heading">

                <div>
                    <h2>Your Posted Jobs</h2>
                    <p>All your job opportunities in one place.</p>
                </div>

                <span>{jobs.length} Jobs</span>

            </div>


            {/* EDIT FORM */}

            {editJob && (

                <div className="managejob-edit-panel">

                    <div className="managejob-edit-heading">
                        <div>
                            <span className="managejob-eyebrow">UPDATE LISTING</span>
                            <h2>Edit Job</h2>
                        </div>

                        <button
                            className="managejob-close"
                            onClick={function(){
                                setEditJob(null);
                            }}
                        >
                            ×
                        </button>
                    </div>


                    <div className="managejob-edit-grid">

                        <div>
                            <label>Job Title</label>
                            <input
                                name="job"
                                value={editData.job}
                                onChange={handleEditChange}
                            />
                        </div>

                        <div>
                            <label>Category</label>
                            <input
                                name="category"
                                value={editData.category}
                                onChange={handleEditChange}
                            />
                        </div>

                        <div>
                            <label>Location</label>
                            <input
                                name="location"
                                value={editData.location}
                                onChange={handleEditChange}
                            />
                        </div>

                        <div>
                            <label>Salary</label>
                            <input
                                name="salary"
                                value={editData.salary}
                                onChange={handleEditChange}
                            />
                        </div>

                        <div>
                            <label>Experience</label>
                            <input
                                name="experience"
                                value={editData.experience}
                                onChange={handleEditChange}
                            />
                        </div>

                        <div>
                            <label>Job Type</label>
                            <input
                                name="type"
                                value={editData.type}
                                onChange={handleEditChange}
                            />
                        </div>

                        <div>
                            <label>Work Mode</label>
                            <input
                                name="mode"
                                value={editData.mode}
                                onChange={handleEditChange}
                            />
                        </div>

                    </div>

                    <div className="managejob-edit-description">
                        <label>Job Description</label>
                        <textarea
                            name="description"
                            value={editData.description}
                            onChange={handleEditChange}
                        />
                    </div>

                    <div className="managejob-edit-actions">

                        <button
                            className="managejob-cancel-btn"
                            onClick={function(){
                                setEditJob(null);
                            }}
                        >
                            Cancel
                        </button>

                        <button
                            className="managejob-save-btn"
                            onClick={SaveEdit}
                        >
                            Save Changes
                        </button>

                    </div>

                </div>

            )}


            {/* JOB LIST */}

            <div className="managejob-list">

                {jobs.map(function(item){

                    return(

                        <div className="managejob-card" key={item._id}>

                            <div className="managejob-card-top">

                                <div className="managejob-logo">
                                    {item.job ? item.job.charAt(0).toUpperCase() : "J"}
                                </div>

                                <div className="managejob-title">

                                    <h3>{item.job}</h3>
                                    <p>{item.category}</p>

                                </div>

                                <span className="managejob-status">
                                    <span></span> Posted
                                </span>

                            </div>


                            <div className="managejob-details">

                                <span>📍 {item.location}</span>
                                <span>💼 {item.experience}</span>
                                <span>⏱ {item.type}</span>
                                <span>🏠 {item.mode}</span>

                            </div>


                            <div className="managejob-description">

                                <h4>Job Description</h4>
                                <p>{item.description}</p>

                            </div>


                            <div className="managejob-bottom">

                                <div className="managejob-salary">
                                    ₹{item.salary}
                                </div>

                            </div>


                            <div className="managejob-card-actions">

                                <button
                                    className="managejob-requests-btn"
                                    onClick={function(){
                                        navigate("/viewrequests/"+item._id);
                                    }}
                                >
                                    View Requests →
                                </button>

                                <button
                                    className="managejob-edit-btn"
                                    onClick={function(){
                                        EditJob(item);
                                    }}
                                >
                                    ✎ Edit
                                </button>

                                <button
                                    className="managejob-delete-btn"
                                    onClick={function(){
                                        DeleteJob(item._id);
                                    }}
                                >
                                    Delete
                                </button>

                            </div>

                        </div>

                    );

                })}


                {jobs.length === 0 && (

                    <div className="managejob-empty">

                        <div className="managejob-empty-icon">💼</div>

                        <h3>No Jobs Posted Yet</h3>

                        <p>Your posted jobs will appear here.</p>

                        <button
                            onClick={function(){
                                navigate("/postjob");
                            }}
                        >
                            ＋ Post Your First Job
                        </button>

                    </div>

                )}

            </div>

        </div>

    );

}

export default ManageJobs;