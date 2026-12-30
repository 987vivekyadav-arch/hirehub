import React from "react";
import "./PostJob.css";

function PostJob() {

    const [job,setJob] = React.useState("");
    const [category,setCategory] = React.useState("");
    const [type,setType] = React.useState("");
    const [mode,setMode] = React.useState("");
    const [experience,setExperience] = React.useState("");
    const [salary,setSalary] = React.useState("");
    const [location,setLocation] = React.useState("");
    const [description,setDescription] = React.useState("");

    return (
        <div className="postjob-page">

            <div className="postjob-heading">
                <h1>Post a Job</h1>
                <p>Home &nbsp; › &nbsp; Post a Job</p>
            </div>

            <div className="postjob-banner">
                <div>
                    <h2>Post a Job</h2>
                    <p>Hire the right talent for your company.</p>
                </div>
                <div className="postjob-banner-icon">▤</div>
            </div>

            <div className="postjob-card">

                <div className="postjob-card-title">
                    <span>▣</span>
                    Job Details
                </div>

                <div className="postjob-grid">

                    <div className="postjob-field">
                        <label>Job Title <span>*</span></label>
                        <input
                            placeholder="e.g. Frontend Developer"
                            value={job}
                            onChange={function(e){
                                setJob(e.target.value);
                            }}
                        />
                    </div>

                    <div className="postjob-field">
                        <label>Job Category <span>*</span></label>
                        <select
                            value={category}
                            onChange={function(e){
                                setCategory(e.target.value);
                            }}
                        >
                            <option value="">Select Category</option>
                            <option value="IT & Software">IT & Software</option>
                            <option value="Healthcare">Healthcare</option>
                            <option value="Finance">Finance</option>
                            <option value="Education">Education</option>
                            <option value="Marketing">Marketing</option>
                            <option value="Sales">Sales</option>
                            <option value="Design">Design</option>
                            <option value="Customer Support">Customer Support</option>
                            <option value="Other">Other</option>
                        </select>
                    </div>

                    <div className="postjob-field">
                        <label>Job Type <span>*</span></label>
                        <select
                            value={type}
                            onChange={function(e){
                                setType(e.target.value);
                            }}
                        >
                            <option value="">Select Job Type</option>
                            <option value="Full Time">Full Time</option>
                            <option value="Part Time">Part Time</option>
                            <option value="Internship">Internship</option>
                            <option value="Contract">Contract</option>
                            <option value="Freelance">Freelance</option>
                        </select>
                    </div>

                    <div className="postjob-field">
                        <label>Work Mode <span>*</span></label>
                        <select
                            value={mode}
                            onChange={function(e){
                                setMode(e.target.value);
                            }}
                        >
                            <option value="">Select Work Mode</option>
                            <option value="On-site">On-site</option>
                            <option value="Remote">Remote</option>
                            <option value="Hybrid">Hybrid</option>
                        </select>
                    </div>

                    <div className="postjob-field">
                        <label>Experience Required <span>*</span></label>
                        <select
                            value={experience}
                            onChange={function(e){
                                setExperience(e.target.value);
                            }}
                        >
                            <option value="">Select Experience</option>
                            <option value="Fresher">Fresher</option>
                            <option value="0-1 Year">0-1 Year</option>
                            <option value="1-2 Years">1-2 Years</option>
                            <option value="2-5 Years">2-5 Years</option>
                            <option value="5-10 Years">5-10 Years</option>
                            <option value="10+ Years">10+ Years</option>
                        </select>
                    </div>

                    <div className="postjob-field">
                        <label>Salary / Stipend <span>*</span></label>
                        <input
                            placeholder="e.g. ₹4,00,000 - ₹6,00,000 per year"
                            value={salary}
                            onChange={function(e){
                                setSalary(e.target.value);
                            }}
                        />
                    </div>

                    <div className="postjob-field postjob-full">
                        <label>Job Location <span>*</span></label>
                        <input
                            placeholder="e.g. Noida, Uttar Pradesh"
                            value={location}
                            onChange={function(e){
                                setLocation(e.target.value);
                            }}
                        />
                    </div>

                    <div className="postjob-field postjob-full">
                        <label>Job Description <span>*</span></label>
                        <textarea
                            placeholder="Describe the role, responsibilities, and requirements..."
                            value={description}
                            onChange={function(e){
                                setDescription(e.target.value);
                            }}
                        ></textarea>
                    </div>

                </div>

                <div className="postjob-buttons">

                    <button
                        className="postjob-cancel"
                        onClick={function(){
                            setJob("");
                            setCategory("");
                            setType("");
                            setMode("");
                            setExperience("");
                            setSalary("");
                            setLocation("");
                            setDescription("");
                        }}
                    >
                        Cancel
                    </button>

                    <button
                        className="postjob-submit"
                        onClick={function(){

                            const jobdetails = {
                                job:job,
                                category:category,
                                type:type,
                                mode:mode,
                                experience:experience,
                                salary:salary,
                                location:location,
                                description:description
                            };

                            fetch("https://hirehub-wvfe.onrender.com/postjob",{
                                method:"POST",
                                headers:{
                                    "Content-Type":"application/json",
                                    "authorization":"Bearer "+localStorage.getItem("token")
                                },
                                body:JSON.stringify(jobdetails)
                            })
                            .then(function(response){
                                return response.json();
                            })
                            .then(function(data){
                                console.log(data);
                            });

                        }}
                    >
                        ➤ &nbsp; Post Job
                    </button>

                </div>

            </div>

        </div>
    );
}

export default PostJob;