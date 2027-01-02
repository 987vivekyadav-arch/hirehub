import React, { useEffect } from "react";
import "./CompanyProfile.css";

function CompanyProfile() {

    const [company, setCompany] = React.useState("");
    const [industry, setIndustry] = React.useState("");
    const [size, setSize] = React.useState("");
    const [year, setYear] = React.useState("");
    const [website, setWebsite] = React.useState("");
    const [location, setLocation] = React.useState("");

    const [highligts, setHighLights] = React.useState([]);
    const [highlight, setHighLight] = React.useState("");
    const [overview, setOverview] = React.useState("");

    const [active, setActive] = React.useState("details");

    const [cover, setCover] = React.useState(null);
    const [logo, setLogo] = React.useState(null);
    const [gall, setGall] = React.useState([]);

    const [coverPreview, setCoverPreview] = React.useState("");
    const [logoPreview, setLogoPreview] = React.useState("");
    const [gallPreview, setGallPreview] = React.useState([]);

    const [showaddmems, setShowAddMems] = React.useState(false);

    const [name, setName] = React.useState("");
    const [position, setPosition] = React.useState("");
    const [email, setEmail] = React.useState("");
    const [team, setTeam] = React.useState([]);

    // SOCIAL LINKS

    const [linkedin, setLinkedin] = React.useState("");
    const [instagram, setInstagram] = React.useState("");
    const [facebook, setFacebook] = React.useState("");
    const [twitter, setTwitter] = React.useState("");
    const [youtube, setYoutube] = React.useState("");
    const [github, setGithub] = React.useState("");
    const [telegram, setTelegram] = React.useState("");

    const [message, setMessage] = React.useState("");

    // IMAGE URL HELPER

    function getImageUrl(image) {

        if (!image) {
            return "";
        }

        if (
            image.startsWith("http://") ||
            image.startsWith("https://")
        ) {
            return image;
        }

        return "https://hirehub-wvfe.onrender.com/uploads/" + image;

    }


    // ADD HIGHLIGHT

    function addHighlight() {

        if (highlight.trim() !== "") {
            setHighLights([...highligts, highlight]);
            setHighLight("");
        }

    }


    // ADD TEAM MEMBER

    function addTeam() {

        if (name.trim() !== "" && position.trim() !== "") {

            setTeam([...team, {
                name: name,
                position: position,
                email: email
            }]);

            setName("");
            setPosition("");
            setEmail("");
            setShowAddMems(false);

        }

    }


    // SAVE COMPANY PROFILE

    function saveCompany() {

        const companydetail = {
            company: company,
            industry: industry,
            size: size,
            year: year,
            website: website,
            location: location,
            highligts: highligts,
            overview: overview,
            team: team,

            linkedin: linkedin,
            instagram: instagram,
            facebook: facebook,
            twitter: twitter,
            youtube: youtube,
            github: github,
            telegram: telegram
        };

        const formData = new FormData();

        formData.append("companydetail", JSON.stringify(companydetail));

        if (cover) {
            formData.append("cover", cover);
        }

        if (logo) {
            formData.append("logo", logo);
        }

        gall.forEach(function(file) {
            formData.append("gall", file);
        });

        fetch("https://hirehub-wvfe.onrender.com/companyprofile", {
            method: "POST",
            headers: {
                "authorization": "Bearer " + localStorage.getItem("token")
            },
            body: formData
        })
        .then(function(response) {
            return response.json();
        })
        .then(function(data) {

            console.log(data);

            if (data.message) {
                setMessage(data.message);
            } else {
                setMessage("Company profile saved successfully!");
            }

        })
        .catch(function(error) {
            console.log(error);
            setMessage("Something went wrong.");
        });

    }


    // GET COMPANY PROFILE

    useEffect(function() {

        fetch("https://hirehub-wvfe.onrender.com/companyprofile", {
            method: "GET",
            headers: {
                "authorization": "Bearer " + localStorage.getItem("token")
            }
        })
        .then(function(response) {
            return response.json();
        })
        .then(function(data) {

            if (data) {

                setCompany(data.company || "");
                setIndustry(data.industry || "");
                setSize(data.size || "");
                setYear(data.year || "");
                setWebsite(data.website || "");
                setLocation(data.location || "");

                setHighLights(data.highligts || []);
                setOverview(data.overview || "");
                setTeam(data.team || []);

                setLinkedin(data.linkedin || "");
                setInstagram(data.instagram || "");
                setFacebook(data.facebook || "");
                setTwitter(data.twitter || "");
                setYoutube(data.youtube || "");
                setGithub(data.github || "");
                setTelegram(data.telegram || "");

                // CLOUDINARY OR OLD LOCAL COVER IMAGE

                if (data.cover) {
                    setCoverPreview(getImageUrl(data.cover));
                }

                // CLOUDINARY OR OLD LOCAL LOGO

                if (data.logo) {
                    setLogoPreview(getImageUrl(data.logo));
                }

                // CLOUDINARY OR OLD LOCAL GALLERY IMAGES

                if (data.gall && data.gall.length > 0) {

                    setGallPreview(data.gall.map(function(file) {
                        return getImageUrl(file);
                    }));

                }

            }

        })
        .catch(function(error) {
            console.log(error);
        });

    }, []);


    return (

        <div className="company-profile-page">

            {/* PAGE HEADING */}

            <div className="company-page-heading">

                <div>
                    <h2>Company Profile</h2>
                    <p>Manage your company information, branding and public profile.</p>
                </div>

                <button
                    className="save-company-button"
                    onClick={saveCompany}
                >
                    Save Changes
                </button>

            </div>


            {/* COVER IMAGE */}

            <div className="company-cover">

                {coverPreview !== "" &&
                    <img src={coverPreview} alt="Company Cover" />
                }

                <label className="change-cover-button">

                    Change Cover

                    <input
                        type="file"
                        accept="image/*"
                        onChange={function(e) {

                            if (e.target.files[0]) {

                                setCover(e.target.files[0]);

                                setCoverPreview(
                                    URL.createObjectURL(e.target.files[0])
                                );

                            }

                        }}
                    />

                </label>

            </div>


            {/* COMPANY IDENTITY */}

            <div className="company-identity">

                <div className="company-logo-box">

                    {logoPreview !== "" ?

                        <img src={logoPreview} alt="Company Logo" />

                        :

                        <div className="company-logo-empty">H</div>

                    }

                </div>

                <div className="company-identity-info">

                    <h2>{company || "Company Name"}</h2>

                    <p>
                        {industry || "Company Industry"}
                        &nbsp; • &nbsp;
                        {size || "Company Size"}
                        &nbsp; • &nbsp;
                        {location || "Company Location"}
                    </p>

                </div>

                <span className="company-active-status">Active</span>

            </div>


            {/* TABS */}

            <div className="company-tabs">

                <button
                    className={active === "details" ? "company-tab active" : "company-tab"}
                    onClick={function() {
                        setActive("details");
                    }}
                >
                    Company Details
                </button>

                <button
                    className={active === "media" ? "company-tab active" : "company-tab"}
                    onClick={function() {
                        setActive("media");
                    }}
                >
                    Media & Gallery
                </button>

                <button
                    className={active === "team" ? "company-tab active" : "company-tab"}
                    onClick={function() {
                        setActive("team");
                    }}
                >
                    Team
                </button>

                <button
                    className={active === "social" ? "company-tab active" : "company-tab"}
                    onClick={function() {
                        setActive("social");
                    }}
                >
                    Social Links
                </button>

                <button
                    className={active === "verification" ? "company-tab active" : "company-tab"}
                    onClick={function() {
                        setActive("verification");
                    }}
                >
                    Verification
                </button>

            </div>


            {/* COMPANY DETAILS */}

            {active === "details" &&

                <div className="company-details-grid">

                    <div className="company-card">

                        <h3>Basic Information</h3>

                        <div className="company-form-grid">

                            <div className="company-field">
                                <label>Company Name *</label>
                                <input
                                    placeholder="Company name"
                                    value={company}
                                    onChange={function(e) {
                                        setCompany(e.target.value);
                                    }}
                                />
                            </div>

                            <div className="company-field">
                                <label>Industry *</label>
                                <select
                                    value={industry}
                                    onChange={function(e) {
                                        setIndustry(e.target.value);
                                    }}
                                >
                                    <option value="">Select Industry</option>
                                    <option value="IT & Software">IT & Software</option>
                                    <option value="Healthcare">Healthcare</option>
                                    <option value="Finance">Finance</option>
                                    <option value="Education">Education</option>
                                    <option value="Marketing">Marketing</option>
                                    <option value="Manufacturing">Manufacturing</option>
                                    <option value="Retail">Retail</option>
                                    <option value="Other">Other</option>
                                </select>
                            </div>

                            <div className="company-field">
                                <label>Company Size *</label>
                                <select
                                    value={size}
                                    onChange={function(e) {
                                        setSize(e.target.value);
                                    }}
                                >
                                    <option value="">Select Company Size</option>
                                    <option value="0-100">0-100</option>
                                    <option value="100-200">100-200</option>
                                    <option value="200-300">200-300</option>
                                    <option value="300-400">300-400</option>
                                    <option value="400-500">400-500</option>
                                    <option value="500-1000">500-1000</option>
                                    <option value="1000-5000">1000-5000</option>
                                    <option value="5000+">5000+</option>
                                </select>
                            </div>

                            <div className="company-field">
                                <label>Established Year</label>
                                <input
                                    type="number"
                                    placeholder="2020"
                                    value={year}
                                    onChange={function(e) {
                                        setYear(e.target.value);
                                    }}
                                />
                            </div>

                            <div className="company-field full-field">
                                <label>Website</label>
                                <input
                                    type="url"
                                    placeholder="https://example.com"
                                    value={website}
                                    onChange={function(e) {
                                        setWebsite(e.target.value);
                                    }}
                                />
                            </div>

                            <div className="company-field full-field">
                                <label>Location</label>
                                <input
                                    type="text"
                                    placeholder="City, Country"
                                    value={location}
                                    onChange={function(e) {
                                        setLocation(e.target.value);
                                    }}
                                />
                            </div>

                        </div>

                    </div>


                    <div className="company-right-column">

                        <div className="company-card company-logo-card">

                            <h3>Company Logo</h3>

                            <div className="company-logo-upload">

                                {logoPreview !== "" ?

                                    <img src={logoPreview} alt="Logo" />

                                    :

                                    <div className="company-logo-empty">H</div>

                                }

                                <div>

                                    <label className="company-upload-button">

                                        Change Logo

                                        <input
                                            type="file"
                                            accept="image/*"
                                            onChange={function(e) {

                                                if (e.target.files[0]) {

                                                    setLogo(e.target.files[0]);

                                                    setLogoPreview(
                                                        URL.createObjectURL(e.target.files[0])
                                                    );

                                                }

                                            }}
                                        />

                                    </label>

                                    <p>Recommended: 400 × 400 px</p>

                                </div>

                            </div>

                        </div>


                        <div className="company-card">

                            <h3>Company Overview</h3>

                            <textarea
                                maxLength="500"
                                placeholder="Write about your company..."
                                value={overview}
                                onChange={function(e) {
                                    setOverview(e.target.value);
                                }}
                            />

                            <p className="character-count">
                                {overview.length}/500
                            </p>

                        </div>

                    </div>


                    <div className="company-card company-highlights-card">

                        <h3>Company Highlights</h3>

                        <div className="highlight-input-row">

                            <input
                                placeholder="Add company benefit..."
                                value={highlight}
                                onChange={function(e) {
                                    setHighLight(e.target.value);
                                }}
                            />

                            <button type="button" onClick={addHighlight}>
                                Add
                            </button>

                        </div>

                        <div className="highlight-list">

                            {highligts.map(function(item, index) {

                                return (

                                    <span className="highlight-item" key={index}>

                                        {item}

                                        <button
                                            type="button"
                                            onClick={function() {

                                                setHighLights(highligts.filter(function(value, i) {
                                                    return i !== index;
                                                }));

                                            }}
                                        >
                                            ×
                                        </button>

                                    </span>

                                );

                            })}

                        </div>

                    </div>

                </div>

            }


            {/* MEDIA AND GALLERY */}

            {active === "media" &&

                <div className="company-card media-card">

                    <h3>Media & Gallery</h3>

                    <div className="media-upload-grid">

                        <label className="media-upload-box">

                            <span className="media-upload-icon">▧</span>

                            <strong>Upload Images</strong>

                            <p>Click to browse images</p>

                            <small>JPG, PNG</small>

                            <input
                                type="file"
                                accept="image/*"
                                multiple
                                onChange={function(e) {

                                    const files = Array.from(e.target.files);

                                    setGall(files);

                                    setGallPreview(files.map(function(file) {
                                        return URL.createObjectURL(file);
                                    }));

                                }}
                            />

                        </label>

                    </div>

                    <div className="gallery-heading">
                        <h3>Gallery ({gallPreview.length})</h3>
                    </div>

                    <div className="company-gallery">

                        {gallPreview.map(function(image, index) {

                            return (

                                <div className="gallery-image" key={index}>

                                    <img src={image} alt="Gallery" />

                                    <button
                                        type="button"
                                        onClick={function() {

                                            setGallPreview(gallPreview.filter(function(file, i) {
                                                return i !== index;
                                            }));

                                            if (gall.length > 0) {
                                                setGall(gall.filter(function(file, i) {
                                                    return i !== index;
                                                }));
                                            }

                                        }}
                                    >
                                        ×
                                    </button>

                                </div>

                            );

                        })}

                    </div>

                    <p className="company-gallery-note">
                        Selecting new images replaces the current gallery when you save.
                    </p>

                </div>

            }


            {/* TEAM */}

            {active === "team" &&

                <div className="company-card team-card">

                    <div className="team-heading">

                        <h3>Team Members ({team.length})</h3>

                        <button
                            className="save-company-button"
                            onClick={function() {
                                setShowAddMems(!showaddmems);
                            }}
                        >
                            + Add Team Member
                        </button>

                    </div>

                    {showaddmems &&

                        <div className="team-add-form">

                            <input
                                placeholder="Full Name"
                                value={name}
                                onChange={function(e) {
                                    setName(e.target.value);
                                }}
                            />

                            <input
                                placeholder="Position"
                                value={position}
                                onChange={function(e) {
                                    setPosition(e.target.value);
                                }}
                            />

                            <input
                                placeholder="Email"
                                type="email"
                                value={email}
                                onChange={function(e) {
                                    setEmail(e.target.value);
                                }}
                            />

                            <button type="button" onClick={addTeam}>
                                Confirm
                            </button>

                        </div>

                    }

                    <div className="team-list">

                        {team.map(function(member, index) {

                            return (

                                <div className="team-member" key={index}>

                                    <div className="team-avatar">
                                        {member.name ? member.name.charAt(0).toUpperCase() : "T"}
                                    </div>

                                    <div className="team-member-info">
                                        <strong>{member.name}</strong>
                                        <p>{member.position}</p>
                                    </div>

                                    <span className="team-member-email">
                                        {member.email}
                                    </span>

                                    <button
                                        className="team-remove-button"
                                        onClick={function() {

                                            setTeam(team.filter(function(item, i) {
                                                return i !== index;
                                            }));

                                        }}
                                    >
                                        ×
                                    </button>

                                </div>

                            );

                        })}

                    </div>

                </div>

            }


            {/* SOCIAL LINKS */}

            {active === "social" &&

                <div className="company-card company-social-card">

                    <div className="company-social-heading">
                        <h3>Company Social Accounts</h3>
                        <p>Add your official company profile links.</p>
                    </div>

                    <div className="company-form-grid">

                        <div className="company-field">
                            <label>LinkedIn</label>
                            <input
                                type="url"
                                placeholder="https://linkedin.com/company/..."
                                value={linkedin}
                                onChange={function(e) {
                                    setLinkedin(e.target.value);
                                }}
                            />
                        </div>

                        <div className="company-field">
                            <label>Instagram</label>
                            <input
                                type="url"
                                placeholder="https://instagram.com/..."
                                value={instagram}
                                onChange={function(e) {
                                    setInstagram(e.target.value);
                                }}
                            />
                        </div>

                        <div className="company-field">
                            <label>Facebook</label>
                            <input
                                type="url"
                                placeholder="https://facebook.com/..."
                                value={facebook}
                                onChange={function(e) {
                                    setFacebook(e.target.value);
                                }}
                            />
                        </div>

                        <div className="company-field">
                            <label>X / Twitter</label>
                            <input
                                type="url"
                                placeholder="https://x.com/..."
                                value={twitter}
                                onChange={function(e) {
                                    setTwitter(e.target.value);
                                }}
                            />
                        </div>

                        <div className="company-field">
                            <label>YouTube</label>
                            <input
                                type="url"
                                placeholder="https://youtube.com/..."
                                value={youtube}
                                onChange={function(e) {
                                    setYoutube(e.target.value);
                                }}
                            />
                        </div>

                        <div className="company-field">
                            <label>GitHub</label>
                            <input
                                type="url"
                                placeholder="https://github.com/..."
                                value={github}
                                onChange={function(e) {
                                    setGithub(e.target.value);
                                }}
                            />
                        </div>

                        <div className="company-field">
                            <label>Telegram</label>
                            <input
                                type="url"
                                placeholder="https://t.me/..."
                                value={telegram}
                                onChange={function(e) {
                                    setTelegram(e.target.value);
                                }}
                            />
                        </div>

                    </div>

                    <div className="company-social-save">
                        <button
                            className="save-company-button"
                            onClick={saveCompany}
                        >
                            Save Social Links
                        </button>
                    </div>

                </div>

            }


            {/* VERIFICATION */}

            {active === "verification" &&

                <div className="company-card company-verification">

                    <h3>Company Verification</h3>

                    <p>
                        Company verification features can be added here later.
                    </p>

                </div>

            }


            {message !== "" &&
                <p className="company-save-message">
                    {message}
                </p>
            }

        </div>

    );

}

export default CompanyProfile;