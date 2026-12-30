import React from "react";
import "./PortFolio.css";

import {
    FaLinkedin,
    FaGithub,
    FaInstagram,
    FaFacebook,
    FaTelegram,
    FaXTwitter,
    FaYoutube,
    FaGlobe,
    FaFilePdf,
    FaCloudArrowUp,
    FaFolderOpen,
    FaCertificate,
    FaBriefcase,
    FaPlus,
    FaTrash
} from "react-icons/fa6";

function Portfolio() {

    const [resume, setResume] = React.useState(null);
    const [projects, setProjects] = React.useState([]);
    const [certificates, setCertificates] = React.useState([]);
    const [samples, setSamples] = React.useState([]);

    const [projectLinks, setProjectLinks] = React.useState([
        {name:"", github:"", live:""}
    ]);

    const [sampleLinks, setSampleLinks] = React.useState([""]);

    const [linkedin, setLinkedin] = React.useState("");
    const [github, setGithub] = React.useState("");
    const [instagram, setInstagram] = React.useState("");
    const [facebook, setFacebook] = React.useState("");
    const [telegram, setTelegram] = React.useState("");
    const [twitter, setTwitter] = React.useState("");
    const [youtube, setYoutube] = React.useState("");
    const [website, setWebsite] = React.useState("");

    const [message, setMessage] = React.useState("");

    React.useEffect(function() {

        fetch("https://hirehub-wvfe.onrender.com/viewprofile", {
            headers:{
                "Authorization":"Bearer " + localStorage.getItem("token")
            }
        })
        .then(function(response) {
            return response.json();
        })
        .then(function(data) {

            const portfolio = data.portfolio;

            if(portfolio) {

                setLinkedin(portfolio.linkedin || "");
                setGithub(portfolio.github || "");
                setInstagram(portfolio.instagram || "");
                setFacebook(portfolio.facebook || "");
                setTelegram(portfolio.telegram || "");
                setTwitter(portfolio.twitter || "");
                setYoutube(portfolio.youtube || "");
                setWebsite(portfolio.website || "");

                if(portfolio.projectLinks && portfolio.projectLinks.length > 0) {
                    setProjectLinks(portfolio.projectLinks);
                }

                if(portfolio.sampleLinks && portfolio.sampleLinks.length > 0) {
                    setSampleLinks(portfolio.sampleLinks);
                }

            }

        })
        .catch(function(error) {
            console.log(error);
        });

    }, []);

    function savePortfolio(e) {

        e.preventDefault();

        const formdata = new FormData();

        if(resume) {
            formdata.append("resume", resume);
        }

        projects.forEach(function(item) {
            formdata.append("projects", item);
        });

        certificates.forEach(function(item) {
            formdata.append("certificates", item);
        });

        samples.forEach(function(item) {
            formdata.append("samples", item);
        });

        const validProjects = projectLinks.filter(function(item) {

            return (
                item.name.trim() !== "" ||
                item.github.trim() !== "" ||
                item.live.trim() !== ""
            );

        });

        const validSampleLinks = sampleLinks.filter(function(item) {
            return item.trim() !== "";
        });

        formdata.append("projectLinks", JSON.stringify(validProjects));
        formdata.append("sampleLinks", JSON.stringify(validSampleLinks));

        formdata.append("linkedin", linkedin);
        formdata.append("github", github);
        formdata.append("instagram", instagram);
        formdata.append("facebook", facebook);
        formdata.append("telegram", telegram);
        formdata.append("twitter", twitter);
        formdata.append("youtube", youtube);
        formdata.append("website", website);

        fetch("https://hirehub-wvfe.onrender.com/portfolio", {
            method:"POST",
            headers:{
                "Authorization":"Bearer " + localStorage.getItem("token")
            },
            body:formdata
        })
        .then(function(response) {
            return response.json();
        })
        .then(function(data) {

            console.log(data);

            if(data.message === "Portfolio creation failed") {
                setMessage("Unable to save portfolio.");
            } else {
                setMessage("Portfolio saved successfully!");
            }

        })
        .catch(function(error) {
            console.log(error);
            setMessage("Unable to save portfolio.");
        });

    }

    function socialInput(icon, title, placeholder, value, change) {

        return (

            <div className="social-input-card">

                <div className="social-icon">
                    {icon}
                </div>

                <div className="social-input-content">

                    <label>{title}</label>

                    <input
                        type="url"
                        placeholder={placeholder}
                        value={value}
                        onChange={function(e) {
                            change(e.target.value);
                        }}
                    />

                </div>

            </div>

        );

    }

    function fileUpload(title, description, icon, files, change, accept, multiple) {

        return (

            <div className="portfolio-upload-card">

                <div className="upload-card-heading">

                    <div className="upload-card-icon">
                        {icon}
                    </div>

                    <div>
                        <h3>{title}</h3>
                        <p>{description}</p>
                    </div>

                </div>

                <label className="upload-area">

                    <FaCloudArrowUp className="upload-cloud-icon" />

                    <span className="upload-main-text">
                        Click to upload files
                    </span>

                    <span className="upload-sub-text">
                        or select from your device
                    </span>

                    <input
                        type="file"
                        accept={accept}
                        multiple={multiple}
                        onChange={function(e) {

                            change(
                                multiple
                                ? Array.from(e.target.files)
                                : e.target.files[0] || null
                            );

                        }}
                    />

                </label>

                {files && (

                    <div className="uploaded-files">

                        {(Array.isArray(files) ? files : [files]).map(function(item, index) {

                            return (

                                <div className="uploaded-file" key={index}>

                                    <FaFilePdf />

                                    <span>{item.name}</span>

                                </div>

                            );

                        })}

                    </div>

                )}

            </div>

        );

    }

    function addProject() {

        setProjectLinks(function(previous) {

            return [
                ...previous,
                {name:"", github:"", live:""}
            ];

        });

    }

    function updateProject(index, field, value) {

        setProjectLinks(function(previous) {

            const updated = [...previous];

            updated[index] = {
                ...updated[index],
                [field]:value
            };

            return updated;

        });

    }

    function removeProject(index) {

        setProjectLinks(function(previous) {

            return previous.filter(function(item, i) {
                return i !== index;
            });

        });

    }

    function addSampleLink() {

        setSampleLinks(function(previous) {
            return [...previous, ""];
        });

    }

    function updateSampleLink(index, value) {

        setSampleLinks(function(previous) {

            const updated = [...previous];

            updated[index] = value;

            return updated;

        });

    }

    function removeSampleLink(index) {

        setSampleLinks(function(previous) {

            return previous.filter(function(item, i) {
                return i !== index;
            });

        });

    }

    return (

        <div className="portfolio-page">

            <div className="portfolio-header">

                <div>
                    <h1>My Portfolio</h1>
                    <p>Showcase your professional journey, skills and achievements.</p>
                </div>

                <div className="portfolio-header-icon">
                    <FaBriefcase />
                </div>

            </div>

            <form onSubmit={savePortfolio}>

                {/* PROFESSIONAL DOCUMENTS */}

                <div className="portfolio-section">

                    <div className="portfolio-section-heading">

                        <div>
                            <h2>Professional Documents</h2>
                            <p>Share your resume and professional achievements.</p>
                        </div>

                    </div>

                    <div className="portfolio-upload-grid">

                        {fileUpload(
                            "Resume",
                            "Upload your latest resume",
                            <FaFilePdf />,
                            resume,
                            setResume,
                            ".pdf,.doc,.docx",
                            false
                        )}

                        {fileUpload(
                            "Certificates",
                            "Show your qualifications and certificates",
                            <FaCertificate />,
                            certificates,
                            setCertificates,
                            "image/*,.pdf",
                            true
                        )}

                    </div>

                </div>

                {/* PROJECTS AND WORK SAMPLES */}

                <div className="portfolio-section">

                    <div className="portfolio-section-heading">

                        <div>
                            <h2>Projects & Work Samples</h2>
                            <p>Show employers what you can create and accomplish.</p>
                        </div>

                    </div>

                    {/* FILE UPLOADS */}

                    <div className="portfolio-upload-grid">

                        {fileUpload(
                            "My Projects",
                            "Upload images or videos of your projects",
                            <FaFolderOpen />,
                            projects,
                            setProjects,
                            "image/*,video/*",
                            true
                        )}

                        {fileUpload(
                            "Work Samples",
                            "Upload examples of your previous work",
                            <FaBriefcase />,
                            samples,
                            setSamples,
                            "image/*,video/*,.pdf",
                            true
                        )}

                    </div>

                    {/* PROJECT AND WORK SAMPLE LINKS */}

                    <div className="portfolio-links-grid">

                        {/* PROJECT LINKS */}

                        <div className="portfolio-upload-card portfolio-links-card">

                            <div className="upload-card-heading">

                                <div className="upload-card-icon">
                                    <FaGithub />
                                </div>

                                <div>
                                    <h3>Project Links</h3>
                                    <p>Add GitHub repositories and live project websites.</p>
                                </div>

                            </div>

                            {projectLinks.map(function(item, index) {

                                return (

                                    <div className="portfolio-link-group" key={index}>

                                        <label>Project {index + 1} Name</label>

                                        <input
                                            type="text"
                                            placeholder="Enter project name"
                                            value={item.name}
                                            onChange={function(e) {
                                                updateProject(index, "name", e.target.value);
                                            }}
                                        />

                                        <label>GitHub Link</label>

                                        <input
                                            type="url"
                                            placeholder="https://github.com/username/project"
                                            value={item.github}
                                            onChange={function(e) {
                                                updateProject(index, "github", e.target.value);
                                            }}
                                        />

                                        <label>Live Demo Link</label>

                                        <input
                                            type="url"
                                            placeholder="https://yourproject.com"
                                            value={item.live}
                                            onChange={function(e) {
                                                updateProject(index, "live", e.target.value);
                                            }}
                                        />

                                        {projectLinks.length > 1 && (

                                            <button
                                                type="button"
                                                className="portfolio-remove-btn"
                                                onClick={function() {
                                                    removeProject(index);
                                                }}
                                            >
                                                <FaTrash /> Remove Project
                                            </button>

                                        )}

                                    </div>

                                );

                            })}

                            <button
                                type="button"
                                className="portfolio-add-btn"
                                onClick={addProject}
                            >
                                <FaPlus /> Add Another Project
                            </button>

                        </div>

                        {/* WORK SAMPLE LINKS */}

                        <div className="portfolio-upload-card portfolio-links-card">

                            <div className="upload-card-heading">

                                <div className="upload-card-icon">
                                    <FaBriefcase />
                                </div>

                                <div>
                                    <h3>Work Sample Links</h3>
                                    <p>Paste links to your work hosted online.</p>
                                </div>

                            </div>

                            {sampleLinks.map(function(item, index) {

                                return (

                                    <div className="portfolio-link-group" key={index}>

                                        <label>Work Sample {index + 1}</label>

                                        <input
                                            type="url"
                                            placeholder="https://yourwebsite.com/work-sample"
                                            value={item}
                                            onChange={function(e) {
                                                updateSampleLink(index, e.target.value);
                                            }}
                                        />

                                        {sampleLinks.length > 1 && (

                                            <button
                                                type="button"
                                                className="portfolio-remove-btn"
                                                onClick={function() {
                                                    removeSampleLink(index);
                                                }}
                                            >
                                                <FaTrash /> Remove Link
                                            </button>

                                        )}

                                    </div>

                                );

                            })}

                            <button
                                type="button"
                                className="portfolio-add-btn"
                                onClick={addSampleLink}
                            >
                                <FaPlus /> Add Another Work Sample
                            </button>

                        </div>

                    </div>

                </div>

                {/* SOCIAL MEDIA */}

                <div className="portfolio-section">

                    <div className="portfolio-section-heading">

                        <div>
                            <h2>Social Media & Links</h2>
                            <p>Connect your professional and social profiles.</p>
                        </div>

                    </div>

                    <div className="social-grid">

                        {socialInput(
                            <FaLinkedin />,
                            "LinkedIn",
                            "https://linkedin.com/in/username",
                            linkedin,
                            setLinkedin
                        )}

                        {socialInput(
                            <FaGithub />,
                            "GitHub",
                            "https://github.com/username",
                            github,
                            setGithub
                        )}

                        {socialInput(
                            <FaInstagram />,
                            "Instagram",
                            "https://instagram.com/username",
                            instagram,
                            setInstagram
                        )}

                        {socialInput(
                            <FaFacebook />,
                            "Facebook",
                            "https://facebook.com/username",
                            facebook,
                            setFacebook
                        )}

                        {socialInput(
                            <FaTelegram />,
                            "Telegram",
                            "https://t.me/username",
                            telegram,
                            setTelegram
                        )}

                        {socialInput(
                            <FaXTwitter />,
                            "X / Twitter",
                            "https://x.com/username",
                            twitter,
                            setTwitter
                        )}

                        {socialInput(
                            <FaYoutube />,
                            "YouTube",
                            "https://youtube.com/@username",
                            youtube,
                            setYoutube
                        )}

                        {socialInput(
                            <FaGlobe />,
                            "Personal Website",
                            "https://yourwebsite.com",
                            website,
                            setWebsite
                        )}

                    </div>

                </div>

                {/* SAVE PORTFOLIO */}

                <div className="portfolio-save-section">

                    <div>
                        <h3>Ready to showcase your work?</h3>
                        <p>Save your portfolio to make it available on your profile.</p>
                    </div>

                    <button type="submit" className="portfolio-save-btn">
                        Save Portfolio
                    </button>

                </div>

                {message && (
                    <p className="portfolio-message">{message}</p>
                )}

            </form>

        </div>

    );

}

export default Portfolio;