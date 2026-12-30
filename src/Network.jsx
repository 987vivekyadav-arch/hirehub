import React, { useEffect } from "react"
import { useNavigate } from "react-router-dom"
import "./Network.css"

function Network() {

    const navigate = useNavigate()

    const [profile, setProfile] = React.useState([])
    const [company, setCompany] = React.useState([])

    const [active, setActive] = React.useState("discover")
    const [search, setSearch] = React.useState("")

    const [loading, setLoading] = React.useState(true)
    const [message, setMessage] = React.useState("")

    const [requests, setRequests] = React.useState([])
    const [requestProfiles, setRequestProfiles] = React.useState([])

    const [connections, setConnections] = React.useState([])
    const [connectionProfiles, setConnectionProfiles] = React.useState([])

    const [sentRequests, setSentRequests] = React.useState([])
    const [requestLoading, setRequestLoading] = React.useState([])

    const [follows, setFollows] = React.useState([])
    const [followLoading, setFollowLoading] = React.useState([])

    const token = localStorage.getItem("token")
    const myUserid = localStorage.getItem("userid")

    const headers = {
        "Authorization": "Bearer " + token
    }

    const jsonHeaders = {
        "Content-Type": "application/json",
        "Authorization": "Bearer " + token
    }


    // NAVIGATE TO PUBLIC PROFILE

    function openProfile(userId) {

        if(!userId) {
            return
        }

        navigate("/postdetails/" + userId)

    }


    // GET ALL PROFILES AND COMPANIES

    function getNetwork() {

        fetch("https://hirehub-wvfe.onrender.com/network", {
            method: "GET",
            headers: headers
        })
        .then(function(response) {

            if(!response.ok) {
                throw new Error("Network loading failed")
            }

            return response.json()

        })
        .then(function(data) {

            console.log("PROFILES:", data.profile)
            console.log("COMPANIES:", data.company)

            setProfile(data.profile || [])
            setCompany(data.company || [])

        })
        .catch(function(error) {

            console.log(error)
            setMessage(error.message)

        })
        .finally(function() {

            setLoading(false)

        })

    }


    useEffect(function() {

        getNetwork()

    }, [])


    // GET CONNECTION REQUESTS

    function getRequests() {

        fetch("https://hirehub-wvfe.onrender.com/getconnect", {
            method: "GET",
            headers: headers
        })
        .then(function(response) {

            if(!response.ok) {
                throw new Error("Request loading failed")
            }

            return response.json()

        })
        .then(function(data) {

            console.log("REQUESTS:", data)

            setRequests(data.connect || [])
            setRequestProfiles(data.profile || [])

        })
        .catch(function(error) {

            console.log(error)

        })

    }


    useEffect(function() {

        getRequests()

    }, [])


    // GET MY ACCEPTED CONNECTIONS

    function getConnections() {

        fetch("https://hirehub-wvfe.onrender.com/myconnection", {
            method: "GET",
            headers: headers
        })
        .then(function(response) {

            if(!response.ok) {
                throw new Error("Connections loading failed")
            }

            return response.json()

        })
        .then(function(data) {

            console.log("MY CONNECTIONS:", data)

            setConnections(data.connect || [])
            setConnectionProfiles(data.profile || [])

        })
        .catch(function(error) {

            console.log(error)

        })

    }


    useEffect(function() {

        getConnections()

    }, [])


    // GET FOLLOWING

    function getFollowing() {

        fetch("https://hirehub-wvfe.onrender.com/getfollows", {
            method: "GET",
            headers: headers
        })
        .then(function(response) {

            if(!response.ok) {
                throw new Error("Following loading failed")
            }

            return response.json()

        })
        .then(function(data) {

            const followArray = Array.isArray(data)
                ? data
                : data.follows || []

            setFollows(followArray)

        })
        .catch(function(error) {

            console.log(error)

        })

    }


    useEffect(function() {

        getFollowing()

    }, [])


    // FIND REQUEST SENDER PROFILE

    function findRequestPerson(userId) {

        return requestProfiles.find(function(item) {

            return String(item.userid) === String(userId)

        })

    }


    // FIND CONNECTION PROFILE

    function getOtherConnectionId(item) {

        if(String(item.userid) === String(myUserid)) {
            return item.connect
        }

        return item.userid

    }


    function findConnectionPerson(item) {

        const otherUserId = getOtherConnectionId(item)

        return connectionProfiles.find(function(person) {

            return String(person.userid) === String(otherUserId)

        })

    }


    // GET PROFILE NAME

    function getProfileName(item) {

        return item.name || item.fullname || item.username || "HireHub Member"

    }


    // GET PROFILE PHOTO

    function getProfilePhoto(item) {

        if(!item || !item.photo) {
            return ""
        }

        if(item.photo.startsWith("http")) {
            return item.photo
        }

        return "https://hirehub-wvfe.onrender.com/uploads/" +
            item.photo.replace(/^\/?uploads\//, "")

    }


    // GET COMPANY LOGO

    function getCompanyLogo(item) {

        if(!item || !item.logo) {
            return ""
        }

        if(item.logo.startsWith("http")) {
            return item.logo
        }

        return "https://hirehub-wvfe.onrender.com/uploads/" +
            item.logo.replace(/^\/?uploads\//, "")

    }


    // CHECK CONNECTION REQUEST SENT

    function hasSentRequest(userId) {

        return sentRequests.some(function(id) {

            return String(id) === String(userId)

        })

    }


    // CHECK FOLLOWING

    function isFollowing(userId) {

        return follows.some(function(item) {

            return String(item.followingid) === String(userId) ||
                String(item.followingid && item.followingid._id) === String(userId)

        })

    }


    // SEND CONNECTION REQUEST

    function sendConnect(userId) {

        if(!userId || String(userId) === String(myUserid)) {
            return
        }

        if(hasSentRequest(userId) || requestLoading.includes(userId)) {
            return
        }

        setRequestLoading(function(oldLoading) {
            return oldLoading.concat([userId])
        })

        fetch("https://hirehub-wvfe.onrender.com/connect", {
            method: "POST",
            headers: jsonHeaders,
            body: JSON.stringify({
                connect: userId
            })
        })
        .then(function(response) {

            if(!response.ok) {
                throw new Error("Could not send connection request")
            }

            return response.json()

        })
        .then(function(data) {

            console.log("CONNECT:", data)

            setSentRequests(function(oldRequests) {

                if(oldRequests.some(function(id) {
                    return String(id) === String(userId)
                })) {
                    return oldRequests
                }

                return oldRequests.concat([userId])

            })

        })
        .catch(function(error) {

            console.log(error)
            alert(error.message)

        })
        .finally(function() {

            setRequestLoading(function(oldLoading) {

                return oldLoading.filter(function(id) {
                    return String(id) !== String(userId)
                })

            })

        })

    }


    // ACCEPT REQUEST

    function acceptRequest(requestId) {

        fetch("https://hirehub-wvfe.onrender.com/acceptconnect", {
            method: "POST",
            headers: jsonHeaders,
            body: JSON.stringify({
                requestid: requestId
            })
        })
        .then(function(response) {

            if(!response.ok) {
                throw new Error("Could not accept request")
            }

            return response.json()

        })
        .then(function(data) {

            console.log("ACCEPTED:", data)

            setRequests(function(oldRequests) {

                return oldRequests.filter(function(item) {
                    return String(item._id) !== String(requestId)
                })

            })

            getRequests()
            getConnections()

        })
        .catch(function(error) {

            console.log(error)
            alert(error.message)

        })

    }


    // IGNORE REQUEST

    function ignoreRequest(requestId) {

        fetch("https://hirehub-wvfe.onrender.com/ignorerequest", {
            method: "POST",
            headers: jsonHeaders,
            body: JSON.stringify({
                requestid: requestId
            })
        })
        .then(function(response) {

            if(!response.ok) {
                throw new Error("Could not ignore request")
            }

            return response.json()

        })
        .then(function(data) {

            console.log("IGNORED:", data)

            setRequests(function(oldRequests) {

                return oldRequests.filter(function(item) {
                    return String(item._id) !== String(requestId)
                })

            })

            getRequests()

        })
        .catch(function(error) {

            console.log(error)
            alert(error.message)

        })

    }


    // FOLLOW / UNFOLLOW PERSON OR COMPANY

    function handleFollow(userId) {

        if(!userId || String(userId) === String(myUserid)) {
            return
        }

        if(followLoading.includes(userId)) {
            return
        }

        setFollowLoading(function(oldLoading) {
            return oldLoading.concat([userId])
        })

        fetch("https://hirehub-wvfe.onrender.com/follow", {
            method: "POST",
            headers: jsonHeaders,
            body: JSON.stringify({
                followingid: userId
            })
        })
        .then(function(response) {

            if(!response.ok) {
                throw new Error("Follow action failed")
            }

            return response.json()

        })
        .then(function(data) {

            console.log("FOLLOW:", data)

            if(data.following === true) {

                setFollows(function(oldFollows) {

                    return oldFollows.concat([{
                        followingid: userId
                    }])

                })

            }
            else if(data.following === false) {

                setFollows(function(oldFollows) {

                    return oldFollows.filter(function(item) {

                        return String(item.followingid) !== String(userId) &&
                            String(item.followingid && item.followingid._id) !== String(userId)

                    })

                })

            }

        })
        .catch(function(error) {

            console.log(error)
            alert(error.message)

        })
        .finally(function() {

            setFollowLoading(function(oldLoading) {

                return oldLoading.filter(function(id) {
                    return String(id) !== String(userId)
                })

            })

        })

    }


    // FIND FOLLOWED PERSON

    function findFollowedPerson(item) {

        const userId = item.followingid && item.followingid._id
            ? item.followingid._id
            : item.followingid

        return profile.find(function(person) {
            return String(person.userid) === String(userId)
        })

    }


    // FIND FOLLOWED COMPANY

    function findFollowedCompany(item) {

        const userId = item.followingid && item.followingid._id
            ? item.followingid._id
            : item.followingid

        return company.find(function(person) {
            return String(person.userid) === String(userId)
        })

    }


    // SEARCH PEOPLE

    const filteredProfiles = profile.filter(function(item) {

        const name = getProfileName(item).toLowerCase()
        const job = (item.job || item.headline || "").toLowerCase()
        const location = (item.location || "").toLowerCase()

        return (
            name.includes(search.toLowerCase()) ||
            job.includes(search.toLowerCase()) ||
            location.includes(search.toLowerCase())
        )

    })


    // SEARCH COMPANIES

    const filteredCompanies = company.filter(function(item) {

        const name = (item.company || "").toLowerCase()
        const industry = (item.industry || "").toLowerCase()
        const location = (item.location || "").toLowerCase()

        return (
            name.includes(search.toLowerCase()) ||
            industry.includes(search.toLowerCase()) ||
            location.includes(search.toLowerCase())
        )

    })


    return (

        <div className="network-page">


            {/* TOP HEADING */}

            <div className="network-heading">

                <h2>Social Media · Network</h2>

                <p>
                    Grow your professional network on HireHub.
                </p>

            </div>


            {/* TABS */}

            <div className="network-tabs">

                <button
                    className={active === "discover" ? "network-tab-active" : ""}
                    onClick={function() {
                        setActive("discover")
                    }}
                >
                    Discover
                </button>


                <button
                    className={active === "connection" ? "network-tab-active" : ""}
                    onClick={function() {
                        setActive("connection")
                    }}
                >
                    My Connections
                </button>


                <button
                    className={active === "requests" ? "network-tab-active" : ""}
                    onClick={function() {
                        setActive("requests")
                    }}
                >
                    Requests

                    {requests.length > 0 &&
                        <span className="network-request-count">
                            {requests.length}
                        </span>
                    }

                </button>


                <button
                    className={active === "following" ? "network-tab-active" : ""}
                    onClick={function() {
                        setActive("following")
                    }}
                >
                    Following
                </button>

            </div>


            {/* DISCOVER */}

            {active === "discover" &&

                <div className="network-discover">

                    <div className="network-search">

                        <span>⌕</span>

                        <input
                            type="text"
                            placeholder="Search people or companies..."
                            value={search}
                            onChange={function(e) {
                                setSearch(e.target.value)
                            }}
                        />

                    </div>


                    {loading &&
                        <div className="network-empty">
                            Loading network...
                        </div>
                    }


                    {!loading && message &&
                        <div className="network-empty">
                            {message}
                        </div>
                    }


                    {!loading && !message &&

                        <div>

                            {/* PEOPLE */}

                            <div className="network-section">

                                <div className="network-section-heading">
                                    <h3>People</h3>
                                    <span>{filteredProfiles.length} profiles</span>
                                </div>


                                <div className="network-grid">

                                    {filteredProfiles.map(function(item) {

                                        const personFollowing = isFollowing(item.userid)
                                        const requestSent = hasSentRequest(item.userid)
                                        const isLoading = requestLoading.includes(item.userid)

                                        return (

                                            <div className="network-card" key={item._id}>

                                                <button
                                                    className="network-card-more"
                                                    onClick={function() {
                                                        openProfile(item.userid)
                                                    }}
                                                >
                                                    ⋯
                                                </button>


                                                <div
                                                    className="network-avatar network-clickable"
                                                    onClick={function() {
                                                        openProfile(item.userid)
                                                    }}
                                                >

                                                    {getProfilePhoto(item) ?

                                                        <img
                                                            src={getProfilePhoto(item)}
                                                            alt="Profile"
                                                        />

                                                        :

                                                        <span>
                                                            {getProfileName(item).charAt(0).toUpperCase()}
                                                        </span>

                                                    }

                                                </div>


                                                <h3
                                                    className="network-clickable"
                                                    onClick={function() {
                                                        openProfile(item.userid)
                                                    }}
                                                >
                                                    {getProfileName(item)}
                                                </h3>


                                                <p>
                                                    {item.job || item.headline || "Professional"}
                                                </p>


                                                <small>
                                                    {item.location || "Location not added"}
                                                </small>


                                                <button
                                                    className={
                                                        requestSent
                                                            ? "network-connect-button network-request-sent"
                                                            : "network-connect-button"
                                                    }
                                                    disabled={requestSent || isLoading}
                                                    onClick={function() {
                                                        sendConnect(item.userid)
                                                    }}
                                                >
                                                    {isLoading
                                                        ? "Sending..."
                                                        : requestSent
                                                            ? "✓ Request Sent"
                                                            : "Connect"
                                                    }
                                                </button>


                                               

                                            </div>

                                        )

                                    })}

                                </div>


                                {filteredProfiles.length === 0 &&
                                    <p className="network-empty">
                                        No people found.
                                    </p>
                                }

                            </div>


                            {/* COMPANIES */}

                            <div className="network-section">

                                <div className="network-section-heading">
                                    <h3>Companies</h3>
                                    <span>{filteredCompanies.length} companies</span>
                                </div>


                                <div className="network-grid">

                                    {filteredCompanies.map(function(item) {

                                        const companyFollowing = isFollowing(item.userid)

                                        return (

                                            <div className="network-card" key={item._id}>

                                                <button
                                                    className="network-card-more"
                                                    onClick={function() {
                                                        openProfile(item.userid)
                                                    }}
                                                >
                                                    ⋯
                                                </button>


                                                <div
                                                    className="network-company-avatar network-clickable"
                                                    onClick={function() {
                                                        openProfile(item.userid)
                                                    }}
                                                >

                                                    {getCompanyLogo(item) ?

                                                        <img
                                                            src={getCompanyLogo(item)}
                                                            alt="Company Logo"
                                                        />

                                                        :

                                                        <span>▦</span>

                                                    }

                                                </div>


                                                <h3
                                                    className="network-clickable"
                                                    onClick={function() {
                                                        openProfile(item.userid)
                                                    }}
                                                >
                                                    {item.company || "Company"}
                                                </h3>


                                                <p>
                                                    {item.industry || "Industry not added"}
                                                </p>


                                                <small>
                                                    {item.location || "Location not added"}
                                                </small>


                                                <button
                                                    className={
                                                        companyFollowing
                                                            ? "network-follow-button network-is-following"
                                                            : "network-follow-button"
                                                    }
                                                    disabled={followLoading.includes(item.userid)}
                                                    onClick={function() {
                                                        handleFollow(item.userid)
                                                    }}
                                                >
                                                    {followLoading.includes(item.userid)
                                                        ? "Please wait..."
                                                        : companyFollowing
                                                            ? "Following"
                                                            : "Follow"
                                                    }
                                                </button>

                                            </div>

                                        )

                                    })}

                                </div>


                                {filteredCompanies.length === 0 &&
                                    <p className="network-empty">
                                        No companies found.
                                    </p>
                                }

                            </div>

                        </div>

                    }

                </div>

            }


            {/* MY CONNECTIONS */}

            {active === "connection" &&

                <div className="network-connections">

                    <div className="network-connections-heading">

                        <h2>My Connections</h2>

                        <p>
                            People you're connected with on HireHub.
                        </p>

                        <span>
                            {connections.length} Connections
                        </span>

                    </div>


                    {connections.length === 0 &&
                        <div className="network-empty">
                            No connections yet.
                        </div>
                    }


                    <div className="network-connection-list">

                        {connections.map(function(item) {

                            const person = findConnectionPerson(item)
                            const otherUserId = getOtherConnectionId(item)

                            return (

                                <div className="network-connection-card" key={item._id}>

                                    <div className="network-connection-person">

                                        <div
                                            className="network-connection-avatar network-clickable"
                                            onClick={function() {
                                                openProfile(otherUserId)
                                            }}
                                        >

                                            {person && getProfilePhoto(person) ?

                                                <img
                                                    src={getProfilePhoto(person)}
                                                    alt="Profile"
                                                />

                                                :

                                                <span>
                                                    {person
                                                        ? getProfileName(person).charAt(0).toUpperCase()
                                                        : "?"
                                                    }
                                                </span>

                                            }

                                        </div>


                                        <div className="network-connection-details">

                                            <h3
                                                className="network-clickable"
                                                onClick={function() {
                                                    openProfile(otherUserId)
                                                }}
                                            >
                                                {person
                                                    ? getProfileName(person)
                                                    : "Profile unavailable"
                                                }
                                            </h3>


                                            <p>
                                                {person
                                                    ? person.job || person.headline || "Professional"
                                                    : "Profile details unavailable"
                                                }
                                            </p>


                                            <small>
                                                <span className="connection-dot"></span>
                                                Connected
                                            </small>

                                        </div>

                                    </div>


                                    <button
                                        className={
                                            isFollowing(otherUserId)
                                                ? "network-follow-button network-is-following"
                                                : "network-follow-button"
                                        }
                                        disabled={followLoading.includes(otherUserId)}
                                        onClick={function() {
                                            handleFollow(otherUserId)
                                        }}
                                    >
                                        {followLoading.includes(otherUserId)
                                            ? "Please wait..."
                                            : isFollowing(otherUserId)
                                                ? "Following"
                                                : "Follow"
                                        }
                                    </button>

                                </div>

                            )

                        })}

                    </div>

                </div>

            }


            {/* REQUESTS */}

            {active === "requests" &&

                <div className="network-requests">

                    <div className="network-requests-heading">

                        <h2>Connection Requests</h2>

                        <p>
                            People who want to connect with you.
                        </p>

                    </div>


                    {requests.length === 0 &&
                        <div className="network-empty">
                            No connection requests yet.
                        </div>
                    }


                    <div className="network-request-list">

                        {requests.map(function(item) {

                            const person = findRequestPerson(item.userid)

                            return (

                                <div className="network-request-card" key={item._id}>

                                    <div className="network-request-person">

                                        <div
                                            className="network-request-avatar network-clickable"
                                            onClick={function() {
                                                openProfile(item.userid)
                                            }}
                                        >

                                            {person && getProfilePhoto(person) ?

                                                <img
                                                    src={getProfilePhoto(person)}
                                                    alt="Profile"
                                                />

                                                :

                                                <span>
                                                    {person
                                                        ? getProfileName(person).charAt(0).toUpperCase()
                                                        : "?"
                                                    }
                                                </span>

                                            }

                                        </div>


                                        <div className="network-request-details">

                                            <h3
                                                className="network-clickable"
                                                onClick={function() {
                                                    openProfile(item.userid)
                                                }}
                                            >
                                                {person
                                                    ? getProfileName(person)
                                                    : "Profile unavailable"
                                                }
                                            </h3>


                                            <p>
                                                {person
                                                    ? person.job || person.headline || "Professional"
                                                    : "Profile details unavailable"
                                                }
                                            </p>


                                            <small>
                                                Sent you a connection request
                                            </small>

                                        </div>

                                    </div>


                                    <div className="network-request-actions">

                                        <button
                                            className="network-accept-button"
                                            onClick={function() {
                                                acceptRequest(item._id)
                                            }}
                                        >
                                            Accept
                                        </button>


                                        <button
                                            className="network-ignore-button"
                                            onClick={function() {
                                                ignoreRequest(item._id)
                                            }}
                                        >
                                            Ignore
                                        </button>

                                    </div>

                                </div>

                            )

                        })}

                    </div>

                </div>

            }


            {/* FOLLOWING */}

            {active === "following" &&

                <div className="network-following">

                    <div className="network-following-heading">

                        <h2>Following</h2>

                        <p>
                            People and companies you follow on HireHub.
                        </p>

                        <span>{follows.length} Following</span>

                    </div>


                    {follows.length === 0 &&

                        <div className="network-empty">
                            You are not following anyone yet.
                        </div>

                    }


                    <div className="network-grid">

                        {follows.map(function(item, index) {

                            const person = findFollowedPerson(item)
                            const followedCompany = findFollowedCompany(item)

                            const userId = item.followingid && item.followingid._id
                                ? item.followingid._id
                                : item.followingid

                            if(person) {

                                return (

                                    <div className="network-card" key={item._id || index}>

                                        <div
                                            className="network-avatar network-clickable"
                                            onClick={function() {
                                                openProfile(userId)
                                            }}
                                        >

                                            {getProfilePhoto(person) ?

                                                <img
                                                    src={getProfilePhoto(person)}
                                                    alt="Profile"
                                                />

                                                :

                                                <span>
                                                    {getProfileName(person).charAt(0).toUpperCase()}
                                                </span>

                                            }

                                        </div>


                                        <h3
                                            className="network-clickable"
                                            onClick={function() {
                                                openProfile(userId)
                                            }}
                                        >
                                            {getProfileName(person)}
                                        </h3>


                                        <p>
                                            {person.job || person.headline || "Professional"}
                                        </p>


                                        <button
                                            className="network-follow-button network-is-following"
                                            disabled={followLoading.includes(userId)}
                                            onClick={function() {
                                                handleFollow(userId)
                                            }}
                                        >
                                            {followLoading.includes(userId)
                                                ? "Please wait..."
                                                : "Following · Unfollow"
                                            }
                                        </button>

                                    </div>

                                )

                            }


                            if(followedCompany) {

                                return (

                                    <div className="network-card" key={item._id || index}>

                                        <div
                                            className="network-company-avatar network-clickable"
                                            onClick={function() {
                                                openProfile(userId)
                                            }}
                                        >

                                            {getCompanyLogo(followedCompany) ?

                                                <img
                                                    src={getCompanyLogo(followedCompany)}
                                                    alt="Company"
                                                />

                                                :

                                                <span>▦</span>

                                            }

                                        </div>


                                        <h3
                                            className="network-clickable"
                                            onClick={function() {
                                                openProfile(userId)
                                            }}
                                        >
                                            {followedCompany.company || "Company"}
                                        </h3>


                                        <p>
                                            {followedCompany.industry || "Company"}
                                        </p>


                                        <button
                                            className="network-follow-button network-is-following"
                                            disabled={followLoading.includes(userId)}
                                            onClick={function() {
                                                handleFollow(userId)
                                            }}
                                        >
                                            {followLoading.includes(userId)
                                                ? "Please wait..."
                                                : "Following · Unfollow"
                                            }
                                        </button>

                                    </div>

                                )

                            }


                            return (

                                <div className="network-card" key={item._id || index}>
                                    <h3>Profile unavailable</h3>
                                    <p>Could not find this account in your network list.</p>
                                </div>

                            )

                        })}

                    </div>

                </div>

            }


        </div>

    )

}

export default Network