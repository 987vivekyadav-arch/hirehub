import React from "react";
import { Link } from "react-router-dom";
import "./ViewProfile.css";

import { Document, Page, pdfjs } from "react-pdf";

import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";

import {
    FaUser,
    FaEnvelope,
    FaPhone,
    FaLocationDot,
    FaBriefcase,
    FaGraduationCap,
    FaLinkedin,
    FaGithub,
    FaInstagram,
    FaFacebook,
    FaTelegram,
    FaXTwitter,
    FaYoutube,
    FaGlobe,
    FaFilePdf,
    FaPen,
    FaEye,
    FaCode,
    FaFolderOpen,
    FaBuilding
} from "react-icons/fa6";

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
    "pdfjs-dist/build/pdf.worker.min.mjs",
    import.meta.url
).toString();

function ViewProfile() {

    const [profile, setProfile] = React.useState({});
    const [company, setCompany] = React.useState({});
    const [portfolio, setPortfolio] = React.useState({});

    const isEmployer = localStorage.getItem("status") === "employer";

    React.useEffect(function() {

        fetch("https://hirehub-wvfe.onrender.com/viewprofile", {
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
            setPortfolio(data.portfolio || {});

        })
        .catch(function(error) {
            console.log(error);
        });

    }, []);

    function fileUrl(filename) {

        if(!filename) {
            return "";
        }

        if(filename.startsWith("http")) {
            return filename;
        }

        return "https://hirehub-wvfe.onrender.com/uploads/" + filename;

    }

    function previewImage(url) {
        return "https://image.thum.io/get/width/900/crop/600/noanimate/" + url;
    }

    function projectPreview(item, index) {

        return (

            <div className="vp-project-card" key={index}>

                <div className="vp-project-heading">

                    <div className="vp-project-icon">
                        <FaCode />
                    </div>

                    <div>
                        <h3>{item.name || "My Project " + (index + 1)}</h3>
                        <p>Project Preview</p>
                    </div>

                </div>

                {item.live && (

                    <div className="vp-preview-image">

                        <img
                            src={previewImage(item.live)}
                            alt={item.name || "Project website preview"}
                            loading="lazy"
                            onError={function(e) {
                                e.target.style.display = "none";
                            }}
                        />

                        <div className="vp-preview-overlay">
                            <FaEye />
                            <span>Website Preview</span>
                        </div>

                    </div>

                )}

                {!item.live && (

                    <div className="vp-preview-empty">
                        <FaGlobe />
                        <p>No live demo added</p>
                    </div>

                )}

                <div className="vp-project-links">

                    {item.github && (

                        <a
                            href={item.github}
                            target="_blank"
                            rel="noreferrer"
                            className="vp-github-link"
                        >
                            <FaGithub />
                            GitHub Repository
                        </a>

                    )}

                    {item.live && (

                        <a
                            href={item.live}
                            target="_blank"
                            rel="noreferrer"
                            className="vp-live-link"
                        >
                            <FaGlobe />
                            Live Demo
                        </a>

                    )}

                </div>

            </div>

        );

    }

    function samplePreview(item, index) {

        return (

            <div className="vp-sample-card" key={index}>

                <div className="vp-sample-heading">

                    <div className="vp-project-icon">
                        <FaFolderOpen />
                    </div>

                    <div>
                        <h3>Work Sample {index + 1}</h3>
                        <p>Work Sample Preview</p>
                    </div>

                </div>

                <div className="vp-preview-image">

                    <img
                        src={previewImage(item)}
                        alt={"Work sample " + (index + 1)}
                        loading="lazy"
                        onError={function(e) {
                            e.target.style.display = "none";
                        }}
                    />

                    <div className="vp-preview-overlay">
                        <FaEye />
                        <span>Website Preview</span>
                    </div>

                </div>

                <a
                    href={item}
                    target="_blank"
                    rel="noreferrer"
                    className="vp-live-link"
                >
                    Open Work Sample
                </a>

            </div>

        );

    }

    if(isEmployer) {

        return (

            <div className="view-profile-page">

                <div className="vp-cover">

                    {company.cover && (
                        <img
                            src={fileUrl(company.cover)}
                            alt="Company cover"
                        />
                    )}

                </div>

                <div className="vp-header">

                    {company.logo ? (

                        <img
                            className="vp-photo"
                            src={fileUrl(company.logo)}
                            alt="Company logo"
                        />

                    ) : (

                        <div className="vp-photo vp-placeholder">
                            <FaBuilding />
                        </div>

                    )}

                    <div className="vp-name">

                        <h1>{company.company || "Company Name"}</h1>

                        <p>{company.industry || "Industry not added"}</p>

                        <p>
                            <FaLocationDot />
                            {company.location || "Location not added"}
                        </p>

                    </div>

                    <Link to="/companyprofile" className="vp-edit">
                        <FaPen /> Edit Company
                    </Link>

                </div>

                <div className="vp-card">

                    <h2>Company Information</h2>

                    <div className="vp-grid">

                        <div>
                            <FaBuilding />
                            <p>Company Name</p>
                            <h4>{company.company || "Not added"}</h4>
                        </div>

                        <div>
                            <FaBriefcase />
                            <p>Industry</p>
                            <h4>{company.industry || "Not added"}</h4>
                        </div>

                        <div>
                            <FaUser />
                            <p>Company Size</p>
                            <h4>{company.size || "Not added"}</h4>
                        </div>

                        <div>
                            <FaGraduationCap />
                            <p>Founded</p>
                            <h4>{company.year || "Not added"}</h4>
                        </div>

                        <div>
                            <FaLocationDot />
                            <p>Location</p>
                            <h4>{company.location || "Not added"}</h4>
                        </div>

                        <div>
                            <FaGlobe />
                            <p>Website</p>
                            <h4>{company.website || "Not added"}</h4>
                        </div>

                    </div>

                </div>

                <div className="vp-card">

                    <h2>Company Highlights</h2>

                    <div className="vp-skills">

                        {company.highligts && company.highligts.map(function(item, index) {
                            return <span key={index}>{item}</span>;
                        })}

                        {(!company.highligts || company.highligts.length === 0) && (
                            <p>No highlights added</p>
                        )}

                    </div>

                </div>

                <div className="vp-card">

                    <h2>Our Team</h2>

                    {company.team && company.team.length > 0 ? (

                        company.team.map(function(item, index) {

                            return (

                                <div className="vp-work" key={index}>

                                    <h3>{item.name}</h3>
                                    <h4>{item.position}</h4>
                                    <p>{item.email}</p>

                                </div>

                            );

                        })

                    ) : (

                        <p>No team members added</p>

                    )}

                </div>

                <div className="vp-card">

                    <h2>Company Gallery</h2>

                    <div className="vp-project-grid">

                        {company.gall && company.gall.map(function(item, index) {

                            return (

                                <div className="vp-project-card" key={index}>

                                    <img
                                        src={fileUrl(item)}
                                        alt="Company gallery"
                                    />

                                </div>

                            );

                        })}

                        {(!company.gall || company.gall.length === 0) && (
                            <p>No gallery images added</p>
                        )}

                    </div>

                </div>

                <div className="vp-card">

                    <h2>Social Accounts</h2>

                    <div className="vp-social">

                        {company.linkedin && <a href={company.linkedin} target="_blank" rel="noreferrer"><FaLinkedin /> LinkedIn</a>}

                        {company.github && <a href={company.github} target="_blank" rel="noreferrer"><FaGithub /> GitHub</a>}

                        {company.instagram && <a href={company.instagram} target="_blank" rel="noreferrer"><FaInstagram /> Instagram</a>}

                        {company.facebook && <a href={company.facebook} target="_blank" rel="noreferrer"><FaFacebook /> Facebook</a>}

                        {company.telegram && <a href={company.telegram} target="_blank" rel="noreferrer"><FaTelegram /> Telegram</a>}

                        {company.twitter && <a href={company.twitter} target="_blank" rel="noreferrer"><FaXTwitter /> X / Twitter</a>}

                        {company.youtube && <a href={company.youtube} target="_blank" rel="noreferrer"><FaYoutube /> YouTube</a>}

                        {company.website && <a href={company.website} target="_blank" rel="noreferrer"><FaGlobe /> Website</a>}

                    </div>

                </div>

                <div className="vp-bottom">

                    <Link to="/companyprofile">
                        <FaPen /> Update Company Profile
                    </Link>

                </div>

            </div>

        );

    }


    return (

        <div className="view-profile-page">

            <div className="vp-cover">

                {profile.cover && (
                    <img
                        src={fileUrl(profile.cover)}
                        alt="Profile cover"
                    />
                )}

            </div>

            <div className="vp-header">

                {profile.photo ? (

                    <img
                        className="vp-photo"
                        src={fileUrl(profile.photo)}
                        alt="Profile"
                    />

                ) : (

                    <div className="vp-photo vp-placeholder">
                        <FaUser />
                    </div>

                )}

                <div className="vp-name">

                    <h1>{profile.name || "Your Name"}</h1>

                    <p>{profile.job || "Your Job Title"}</p>

                    <p>
                        <FaLocationDot />
                        {profile.location || "Location not added"}
                    </p>

                </div>

                <Link to="/profile" className="vp-edit">
                    <FaPen /> Edit Profile
                </Link>

            </div>


            <div className="vp-card">

                <h2>Personal Information</h2>

                <div className="vp-grid">

                    <div>
                        <FaEnvelope />
                        <p>Email</p>
                        <h4>{profile.email || "Not added"}</h4>
                    </div>

                    <div>
                        <FaPhone />
                        <p>Phone</p>
                        <h4>{profile.phone || "Not added"}</h4>
                    </div>

                    <div>
                        <FaUser />
                        <p>Gender</p>
                        <h4>{profile.gender || "Not added"}</h4>
                    </div>

                    <div>
                        <FaLocationDot />
                        <p>Location</p>
                        <h4>{profile.location || "Not added"}</h4>
                    </div>

                    <div>
                        <FaUser />
                        <p>Date of Birth</p>
                        <h4>{profile.date || "Not added"}</h4>
                    </div>

                </div>

            </div>


            <div className="vp-card">

                <h2>Professional Information</h2>

                <div className="vp-grid">

                    <div>
                        <FaBriefcase />
                        <p>Job Title</p>
                        <h4>{profile.job || "Not added"}</h4>
                    </div>

                    <div>
                        <FaBriefcase />
                        <p>Experience</p>
                        <h4>{profile.exper || "Not added"}</h4>
                    </div>

                    <div>
                        <FaBriefcase />
                        <p>Current Company</p>
                        <h4>{profile.current || "Not added"}</h4>
                    </div>

                    <div>
                        <FaBriefcase />
                        <p>Job Type</p>
                        <h4>{profile.type || "Not added"}</h4>
                    </div>

                    <div>
                        <FaBriefcase />
                        <p>Work Mode</p>
                        <h4>{profile.mode || "Not added"}</h4>
                    </div>

                    <div>
                        <FaBriefcase />
                        <p>Notice Period</p>
                        <h4>{profile.notice || "Not added"}</h4>
                    </div>

                    <div>
                        <FaBriefcase />
                        <p>Current Salary</p>
                        <h4>{profile.salary || "Not added"}</h4>
                    </div>

                    <div>
                        <FaBriefcase />
                        <p>Expected Salary</p>
                        <h4>{profile.expected || "Not added"}</h4>
                    </div>

                </div>

            </div>


            <div className="vp-card">

                <h2>Skills</h2>

                <div className="vp-skills">

                    {profile.skills && profile.skills.map(function(item, index) {
                        return <span key={index}>{item}</span>;
                    })}

                    {(!profile.skills || profile.skills.length === 0) && (
                        <p>No skills added</p>
                    )}

                </div>

            </div>


            <div className="vp-card">

                <h2>
                    <FaGraduationCap /> Education
                </h2>

                <h3>{profile.degree || "Degree not added"}</h3>
                <p>{profile.field || "Field not added"}</p>
                <p>{profile.college || "College not added"}</p>
                <p>Passing Year: {profile.passingYear || "Not added"}</p>
                <p>Grade: {profile.grade || "Not added"}</p>

            </div>


            <div className="vp-card">

                <h2>Work Experience</h2>

                {profile.workexperiences && profile.workexperiences.map(function(item, index) {

                    return (

                        <div className="vp-work" key={index}>

                            <h3>{item.job}</h3>
                            <h4>{item.company}</h4>
                            <p>{item.location}</p>
                            <p>{item.from} - {item.to}</p>
                            <p>{item.description}</p>

                        </div>

                    );

                })}

                {(!profile.workexperiences || profile.workexperiences.length === 0) && (
                    <p>No work experience added</p>
                )}

            </div>


            <div className="vp-card">

                <h2>My Portfolio</h2>

                {portfolio.resume && (

                    <div className="vp-resume-card">

                        <div className="vp-resume-preview">

                            {portfolio.resume.toLowerCase().endsWith(".pdf") ? (

                                <Document
                                    file={fileUrl(portfolio.resume)}
                                    loading="Loading resume..."
                                    error="Preview unavailable"
                                >

                                    <Page
                                        pageNumber={1}
                                        width={180}
                                        renderTextLayer={false}
                                        renderAnnotationLayer={false}
                                    />

                                </Document>

                            ) : (

                                <FaFilePdf />

                            )}

                        </div>

                        <div className="vp-resume-info">

                            <h3>{portfolio.resume}</h3>
                            <p>Professional Resume</p>

                            <a
                                href={fileUrl(portfolio.resume)}
                                target="_blank"
                                rel="noreferrer"
                            >
                                <FaFilePdf /> View Full Resume
                            </a>

                        </div>

                    </div>

                )}


                <div className="vp-portfolio-section">

                    <h3>
                        <FaGithub /> GitHub Projects & Live Websites
                    </h3>

                    {portfolio.projectLinks && portfolio.projectLinks.length > 0 ? (

                        <div className="vp-project-grid">

                            {portfolio.projectLinks.map(function(item, index) {
                                return projectPreview(item, index);
                            })}

                        </div>

                    ) : (

                        <p className="vp-empty">No project links added.</p>

                    )}

                </div>


                <div className="vp-portfolio-section">

                    <h3>
                        <FaFolderOpen /> Work Sample Links
                    </h3>

                    {portfolio.sampleLinks && portfolio.sampleLinks.length > 0 ? (

                        <div className="vp-sample-grid">

                            {portfolio.sampleLinks.map(function(item, index) {
                                return samplePreview(item, index);
                            })}

                        </div>

                    ) : (

                        <p className="vp-empty">No work sample links added.</p>

                    )}

                </div>


                <div className="vp-portfolio-section">

                    <h3>Uploaded Project Files</h3>

                    {portfolio.projects && portfolio.projects.map(function(item, index) {

                        return (
                            <div className="vp-file" key={index}>
                                <a href={fileUrl(item)} target="_blank" rel="noreferrer">
                                    {item}
                                </a>
                            </div>
                        );

                    })}

                </div>


                <div className="vp-portfolio-section">

                    <h3>Certificates</h3>

                    {portfolio.certificates && portfolio.certificates.map(function(item, index) {

                        return (
                            <div className="vp-file" key={index}>
                                <a href={fileUrl(item)} target="_blank" rel="noreferrer">
                                    {item}
                                </a>
                            </div>
                        );

                    })}

                </div>


                <div className="vp-portfolio-section">

                    <h3>Uploaded Work Samples</h3>

                    {portfolio.samples && portfolio.samples.map(function(item, index) {

                        return (
                            <div className="vp-file" key={index}>
                                <a href={fileUrl(item)} target="_blank" rel="noreferrer">
                                    {item}
                                </a>
                            </div>
                        );

                    })}

                </div>

            </div>


            <div className="vp-card">

                <h2>Social Accounts</h2>

                <div className="vp-social">

                    {portfolio.linkedin && <a href={portfolio.linkedin} target="_blank" rel="noreferrer"><FaLinkedin /> LinkedIn</a>}

                    {portfolio.github && <a href={portfolio.github} target="_blank" rel="noreferrer"><FaGithub /> GitHub</a>}

                    {portfolio.instagram && <a href={portfolio.instagram} target="_blank" rel="noreferrer"><FaInstagram /> Instagram</a>}

                    {portfolio.facebook && <a href={portfolio.facebook} target="_blank" rel="noreferrer"><FaFacebook /> Facebook</a>}

                    {portfolio.telegram && <a href={portfolio.telegram} target="_blank" rel="noreferrer"><FaTelegram /> Telegram</a>}

                    {portfolio.twitter && <a href={portfolio.twitter} target="_blank" rel="noreferrer"><FaXTwitter /> X / Twitter</a>}

                    {portfolio.youtube && <a href={portfolio.youtube} target="_blank" rel="noreferrer"><FaYoutube /> YouTube</a>}

                    {portfolio.website && <a href={portfolio.website} target="_blank" rel="noreferrer"><FaGlobe /> Website</a>}

                </div>

            </div>


            <div className="vp-bottom">

                <Link to="/profile">
                    <FaPen /> Update Profile
                </Link>

            </div>

        </div>

    );

}

export default ViewProfile;