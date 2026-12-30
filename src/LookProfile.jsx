import React, { useEffect } from "react";
import { useParams } from "react-router-dom";
import "./LookProfile.css";

import {
    FaUser,
    FaBriefcase,
    FaLocationDot,
    FaEnvelope,
    FaPhone,
    FaGraduationCap,
    FaCalendar,
    FaMoneyBill,
    FaFilePdf,
    FaFolderOpen,
    FaCertificate,
    FaGlobe,
    FaLinkedin,
    FaGithub,
    FaInstagram,
    FaFacebook,
    FaTelegram,
    FaXTwitter,
    FaYoutube,
    FaBuilding
} from "react-icons/fa6";

function LookProfile() {

    const { id } = useParams();

    const [profile, setProfile] = React.useState({});
    const [company, setCompany] = React.useState({});
    const [portfolio, setPortfolio] = React.useState({});

    useEffect(function() {

        fetch("https://hirehub-wvfe.onrender.com/lookprofile/" + id, {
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

            setProfile(data.profile || {});
            setCompany(data.company || {});
            setPortfolio(data.data || {});

        })
        .catch(function(error) {
            console.log(error);
        });

    }, [id]);

    function fileUrl(filename) {

        if(!filename) {
            return "";
        }

        if(filename.startsWith("http")) {
            return filename;
        }

        return "https://hirehub-wvfe.onrender.com/uploads/" + filename;

    }

    function socialLink(icon, title, url) {

        if(!url) {
            return null;
        }

        return (
            <a
                href={url}
                target="_blank"
                rel="noreferrer"
                className="lookprofile-social-link"
            >
                {icon}
                <span>{title}</span>
            </a>
        );

    }


    // EMPLOYER PROFILE

    if(company && company.userid) {

        return (

            <div className="lookprofile-page">

                <div className="lookprofile-cover">

                    {company.cover && (
                        <img
                            src={fileUrl(company.cover)}
                            alt="Company cover"
                        />
                    )}

                </div>


                <div className="lookprofile-header">

                    {company.logo ? (

                        <img
                            className="lookprofile-photo"
                            src={fileUrl(company.logo)}
                            alt="Company logo"
                        />

                    ) : (

                        <div className="lookprofile-placeholder">
                            <FaBuilding />
                        </div>

                    )}

                    <div className="lookprofile-identity">

                        <h1>{company.company || "Company"}</h1>

                        <p>{company.industry || "Industry not added"}</p>

                        <span>
                            <FaLocationDot /> {company.location || "Location not added"}
                        </span>

                    </div>

                    <div className="lookprofile-status">
                        Employer Account
                    </div>

                </div>


                <div className="lookprofile-card">

                    <h2>
                        <FaBuilding /> Company Information
                    </h2>

                    <div className="lookprofile-grid">

                        <div>
                            <FaBuilding />
                            <p>Company Name</p>
                            <h4>{company.company || "Not provided"}</h4>
                        </div>

                        <div>
                            <FaBriefcase />
                            <p>Industry</p>
                            <h4>{company.industry || "Not provided"}</h4>
                        </div>

                        <div>
                            <FaUser />
                            <p>Company Size</p>
                            <h4>{company.size || "Not provided"}</h4>
                        </div>

                        <div>
                            <FaCalendar />
                            <p>Founded</p>
                            <h4>{company.year || "Not provided"}</h4>
                        </div>

                        <div>
                            <FaLocationDot />
                            <p>Location</p>
                            <h4>{company.location || "Not provided"}</h4>
                        </div>

                        <div>
                            <FaGlobe />
                            <p>Website</p>
                            <h4>{company.website || "Not provided"}</h4>
                        </div>

                    </div>

                </div>


                <div className="lookprofile-card">

                    <h2>Company Highlights</h2>

                    <div className="lookprofile-skills">

                        {company.highligts && company.highligts.length > 0 ? (

                            company.highligts.map(function(item, index) {
                                return <span key={index}>{item}</span>;
                            })

                        ) : (

                            <p>No highlights added.</p>

                        )}

                    </div>

                </div>


                <div className="lookprofile-card">

                    <h2>Our Team</h2>

                    {company.team && company.team.length > 0 ? (

                        company.team.map(function(item, index) {

                            return (

                                <div className="lookprofile-work" key={index}>

                                    <h3>{item.name}</h3>
                                    <h4>{item.position}</h4>
                                    <p>{item.email}</p>

                                </div>

                            );

                        })

                    ) : (

                        <p className="lookprofile-empty-text">
                            No team members added.
                        </p>

                    )}

                </div>


                <div className="lookprofile-card">

                    <h2>Company Gallery</h2>

                    <div className="lookprofile-grid">

                        {company.gall && company.gall.map(function(item, index) {

                            return (
                                <div key={index}>
                                    <img
                                        src={fileUrl(item)}
                                        alt="Company gallery"
                                    />
                                </div>
                            );

                        })}

                        {(!company.gall || company.gall.length === 0) && (
                            <p>No gallery images added.</p>
                        )}

                    </div>

                </div>


                <div className="lookprofile-card">

                    <h2>
                        <FaGlobe /> Social Media & Links
                    </h2>

                    <div className="lookprofile-social-grid">

                        {socialLink(<FaLinkedin />, "LinkedIn", company.linkedin)}
                        {socialLink(<FaGithub />, "GitHub", company.github)}
                        {socialLink(<FaInstagram />, "Instagram", company.instagram)}
                        {socialLink(<FaFacebook />, "Facebook", company.facebook)}
                        {socialLink(<FaTelegram />, "Telegram", company.telegram)}
                        {socialLink(<FaXTwitter />, "X / Twitter", company.twitter)}
                        {socialLink(<FaYoutube />, "YouTube", company.youtube)}
                        {socialLink(<FaGlobe />, "Website", company.website)}

                    </div>

                </div>

            </div>

        );

    }


    // EMPLOYEE PROFILE

    return (

        <div className="lookprofile-page">

            <div className="lookprofile-cover">

                {profile.cover && (
                    <img
                        src={fileUrl(profile.cover)}
                        alt="Candidate cover"
                    />
                )}

            </div>


            <div className="lookprofile-header">

                {profile.photo ? (

                    <img
                        className="lookprofile-photo"
                        src={fileUrl(profile.photo)}
                        alt={profile.name}
                    />

                ) : (

                    <div className="lookprofile-placeholder">
                        <FaUser />
                    </div>

                )}

                <div className="lookprofile-identity">

                    <h1>{profile.name || "Candidate"}</h1>

                    <p>{profile.job || "Professional Profile"}</p>

                    <span>
                        <FaLocationDot /> {profile.location || "Location not added"}
                    </span>

                </div>

                <div className="lookprofile-status">
                    Applicant Profile
                </div>

            </div>


            <div className="lookprofile-card">

                <h2>
                    <FaUser /> Personal Information
                </h2>

                <div className="lookprofile-grid">

                    <div>
                        <FaEnvelope />
                        <p>Email</p>
                        <h4>{profile.email || "Not provided"}</h4>
                    </div>

                    <div>
                        <FaPhone />
                        <p>Phone</p>
                        <h4>{profile.phone || "Not provided"}</h4>
                    </div>

                    <div>
                        <FaCalendar />
                        <p>Date of Birth</p>
                        <h4>{profile.date || "Not provided"}</h4>
                    </div>

                    <div>
                        <FaUser />
                        <p>Gender</p>
                        <h4>{profile.gender || "Not provided"}</h4>
                    </div>

                    <div>
                        <FaLocationDot />
                        <p>Location</p>
                        <h4>{profile.location || "Not provided"}</h4>
                    </div>

                </div>

            </div>


            <div className="lookprofile-card">

                <h2>
                    <FaBriefcase /> Professional Information
                </h2>

                <div className="lookprofile-grid">

                    <div>
                        <FaBriefcase />
                        <p>Current Job</p>
                        <h4>{profile.current || "Not provided"}</h4>
                    </div>

                    <div>
                        <FaCalendar />
                        <p>Experience</p>
                        <h4>{profile.exper || "Not provided"}</h4>
                    </div>

                    <div>
                        <FaMoneyBill />
                        <p>Current Salary</p>
                        <h4>{profile.salary || "Not provided"}</h4>
                    </div>

                    <div>
                        <FaMoneyBill />
                        <p>Expected Salary</p>
                        <h4>{profile.expected || "Not provided"}</h4>
                    </div>

                    <div>
                        <FaBriefcase />
                        <p>Job Type</p>
                        <h4>{profile.type || "Not provided"}</h4>
                    </div>

                    <div>
                        <FaLocationDot />
                        <p>Work Mode</p>
                        <h4>{profile.mode || "Not provided"}</h4>
                    </div>

                    <div>
                        <FaCalendar />
                        <p>Notice Period</p>
                        <h4>{profile.notice || "Not provided"}</h4>
                    </div>

                </div>

            </div>


            <div className="lookprofile-card">

                <h2>
                    <FaBriefcase /> Skills
                </h2>

                <div className="lookprofile-skills">

                    {profile.skills && profile.skills.length > 0 ? (

                        profile.skills.map(function(item, index) {

                            return (
                                <span key={index}>
                                    {typeof item === "string" ? item : item.name}
                                </span>
                            );

                        })

                    ) : (

                        <p>No skills added.</p>

                    )}

                </div>

            </div>


            <div className="lookprofile-card">

                <h2>
                    <FaGraduationCap /> Education
                </h2>

                <div className="lookprofile-grid">

                    <div>
                        <FaGraduationCap />
                        <p>Degree</p>
                        <h4>{profile.degree || "Not provided"}</h4>
                    </div>

                    <div>
                        <FaGraduationCap />
                        <p>Field of Study</p>
                        <h4>{profile.field || "Not provided"}</h4>
                    </div>

                    <div>
                        <FaGraduationCap />
                        <p>College</p>
                        <h4>{profile.college || "Not provided"}</h4>
                    </div>

                    <div>
                        <FaCalendar />
                        <p>Passing Year</p>
                        <h4>{profile.passingYear || "Not provided"}</h4>
                    </div>

                    <div>
                        <FaGraduationCap />
                        <p>Grade</p>
                        <h4>{profile.grade || "Not provided"}</h4>
                    </div>

                </div>

            </div>


            <div className="lookprofile-card">

                <h2>
                    <FaBriefcase /> Work Experience
                </h2>

                {profile.workexperiences && profile.workexperiences.length > 0 ? (

                    profile.workexperiences.map(function(item, index) {

                        return (

                            <div className="lookprofile-work" key={index}>

                                <h3>{item.workjob || item.job || "Job title not added"}</h3>

                                <h4>{item.workcompany || item.company || "Company not added"}</h4>

                                <p>{item.worklocation || item.location || "Location not added"}</p>

                                <p>
                                    {item.workfrom || item.from || ""} - {item.workto || item.to || "Present"}
                                </p>

                                <p>{item.workdescription || item.description || ""}</p>

                            </div>

                        );

                    })

                ) : (

                    <p className="lookprofile-empty-text">
                        No work experience added.
                    </p>

                )}

            </div>


            <div className="lookprofile-card">

                <h2>
                    <FaFilePdf /> Resume
                </h2>

                {portfolio.resume ? (

                    <div className="lookprofile-file">

                        <FaFilePdf />

                        <a
                            href={fileUrl(portfolio.resume)}
                            target="_blank"
                            rel="noreferrer"
                        >
                            View / Download Resume
                        </a>

                    </div>

                ) : (

                    <p className="lookprofile-empty-text">
                        No resume uploaded.
                    </p>

                )}

            </div>


            <div className="lookprofile-card">

                <h2>
                    <FaFolderOpen /> Projects
                </h2>

                {portfolio.projectLinks && portfolio.projectLinks.length > 0 && (

                    portfolio.projectLinks.map(function(item, index) {

                        return (

                            <div className="lookprofile-file" key={index}>

                                <FaFolderOpen />

                                <span>{item.name || "Project " + (index + 1)}</span>

                                {item.github && (
                                    <a href={item.github} target="_blank" rel="noreferrer">
                                        GitHub
                                    </a>
                                )}

                                {item.live && (
                                    <a href={item.live} target="_blank" rel="noreferrer">
                                        Live Demo
                                    </a>
                                )}

                            </div>

                        );

                    })

                )}

                {portfolio.projects && portfolio.projects.map(function(item, index) {

                    return (

                        <div className="lookprofile-file" key={index}>

                            <FaFolderOpen />

                            <a href={fileUrl(item)} target="_blank" rel="noreferrer">
                                View Uploaded Project {index + 1}
                            </a>

                        </div>

                    );

                })}

                {(!portfolio.projectLinks || portfolio.projectLinks.length === 0) &&
                 (!portfolio.projects || portfolio.projects.length === 0) && (

                    <p className="lookprofile-empty-text">
                        No projects added.
                    </p>

                )}

            </div>


            <div className="lookprofile-card">

                <h2>
                    <FaCertificate /> Certificates
                </h2>

                {portfolio.certificates && portfolio.certificates.length > 0 ? (

                    portfolio.certificates.map(function(item, index) {

                        return (

                            <div className="lookprofile-file" key={index}>

                                <FaCertificate />

                                <a href={fileUrl(item)} target="_blank" rel="noreferrer">
                                    View Certificate {index + 1}
                                </a>

                            </div>

                        );

                    })

                ) : (

                    <p className="lookprofile-empty-text">
                        No certificates uploaded.
                    </p>

                )}

            </div>


            <div className="lookprofile-card">

                <h2>
                    <FaFolderOpen /> Work Samples
                </h2>

                {portfolio.sampleLinks && portfolio.sampleLinks.map(function(item, index) {

                    return (

                        <div className="lookprofile-file" key={index}>

                            <FaFolderOpen />

                            <a href={item} target="_blank" rel="noreferrer">
                                Open Work Sample {index + 1}
                            </a>

                        </div>

                    );

                })}

                {portfolio.samples && portfolio.samples.map(function(item, index) {

                    return (

                        <div className="lookprofile-file" key={index}>

                            <FaFolderOpen />

                            <a href={fileUrl(item)} target="_blank" rel="noreferrer">
                                View Uploaded Work Sample {index + 1}
                            </a>

                        </div>

                    );

                })}

                {(!portfolio.sampleLinks || portfolio.sampleLinks.length === 0) &&
                 (!portfolio.samples || portfolio.samples.length === 0) && (

                    <p className="lookprofile-empty-text">
                        No work samples added.
                    </p>

                )}

            </div>


            <div className="lookprofile-card">

                <h2>
                    <FaGlobe /> Social Media & Links
                </h2>

                <div className="lookprofile-social-grid">

                    {socialLink(<FaLinkedin />, "LinkedIn", portfolio.linkedin)}
                    {socialLink(<FaGithub />, "GitHub", portfolio.github)}
                    {socialLink(<FaInstagram />, "Instagram", portfolio.instagram)}
                    {socialLink(<FaFacebook />, "Facebook", portfolio.facebook)}
                    {socialLink(<FaTelegram />, "Telegram", portfolio.telegram)}
                    {socialLink(<FaXTwitter />, "X / Twitter", portfolio.twitter)}
                    {socialLink(<FaYoutube />, "YouTube", portfolio.youtube)}
                    {socialLink(<FaGlobe />, "Website", portfolio.website)}

                </div>

            </div>

        </div>

    );

}

export default LookProfile;