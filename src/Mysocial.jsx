import React, { useEffect } from "react"
import { useNavigate } from "react-router-dom"
import "./Mysocial.css"

function Mysocial() {

    const navigate = useNavigate()

    const [profile, setProfile] = React.useState({})
    const [company, setCompany] = React.useState({})
    const [social, setSocial] = React.useState([])

    const [status, setStatus] = React.useState("")
    const [followers, setFollowers] = React.useState(0)
    const [following, setFollowing] = React.useState(0)

    const [loading, setLoading] = React.useState(true)

    const [likes, setLikes] = React.useState({})
    const [myLikes, setMyLikes] = React.useState([])
    const [comments, setComments] = React.useState({})
    const [commentsOpen, setCommentsOpen] = React.useState({})
    const [commentText, setCommentText] = React.useState({})
    const [commentLoading, setCommentLoading] = React.useState({})


    const token = localStorage.getItem("token")

    const headers = {
        "Authorization": "Bearer " + token,
        "Content-Type": "application/json"
    }


    // LOAD MY PROFILE

    useEffect(function() {

        setLoading(true)

        fetch("https://hirehub-wvfe.onrender.com/mysocial", {
            method: "GET",
            headers: {
                "Authorization": "Bearer " + token
            }
        })
        .then(function(response) {

            if(!response.ok) {
                throw new Error("Could not load profile")
            }

            return response.json()

        })
        .then(function(data) {

            console.log("MYSOCIAL DATA:", data)

            setProfile(data.profile || {})
            setCompany(data.company || {})
            setSocial(data.social || [])

            setStatus(data.status || "")
            setFollowers(data.followers || 0)
            setFollowing(data.following || 0)

            setLoading(false)

        })
        .catch(function(error) {

            console.log(error)
            setLoading(false)

        })

    }, [])


    // LOAD LIKES AND COMMENTS

    useEffect(function() {

        if(social.length === 0) {
            return
        }

        fetch("https://hirehub-wvfe.onrender.com/getmylikes", {
            method: "GET",
            headers: {
                "Authorization": "Bearer " + token
            }
        })
        .then(function(response) {
            return response.json()
        })
        .then(function(data) {

            const likeArray = Array.isArray(data)
                ? data
                : data.likes || []

            setMyLikes(likeArray)

        })
        .catch(function(error) {
            console.log(error)
        })


        social.forEach(function(post) {

            // GET POST LIKES

            fetch("https://hirehub-wvfe.onrender.com/getlikes/" + post._id, {
                method: "GET",
                headers: {
                    "Authorization": "Bearer " + token
                }
            })
            .then(function(response) {
                return response.json()
            })
            .then(function(data) {

                const likeArray = Array.isArray(data)
                    ? data
                    : data.likes || []

                setLikes(function(oldLikes) {

                    return {
                        ...oldLikes,
                        [post._id]: likeArray.length
                    }

                })

            })
            .catch(function(error) {
                console.log(error)
            })


            // GET POST COMMENTS

            fetch("https://hirehub-wvfe.onrender.com/getcomments/" + post._id, {
                method: "GET",
                headers: {
                    "Authorization": "Bearer " + token
                }
            })
            .then(function(response) {
                return response.json()
            })
            .then(function(data) {

                const commentArray = Array.isArray(data)
                    ? data
                    : data.comments || []

                setComments(function(oldComments) {

                    return {
                        ...oldComments,
                        [post._id]: commentArray
                    }

                })

            })
            .catch(function(error) {
                console.log(error)
            })

        })

    }, [social])


    // CHECK WHETHER I LIKED A POST

    function isLiked(postid) {

        return myLikes.some(function(item) {

            return String(item.postid) === String(postid) ||
                String(item.postid && item.postid._id) === String(postid)

        })

    }


    // LIKE / UNLIKE

    function handleLike(postid) {

        fetch("https://hirehub-wvfe.onrender.com/like", {
            method: "POST",
            headers: headers,
            body: JSON.stringify({
                postid: postid
            })
        })
        .then(function(response) {

            if(!response.ok) {
                throw new Error("Like action failed")
            }

            return response.json()

        })
        .then(function(data) {

            if(data.liked === true) {

                setMyLikes(function(oldLikes) {

                    return oldLikes.concat([{
                        postid: postid
                    }])

                })

                setLikes(function(oldLikes) {

                    return {
                        ...oldLikes,
                        [postid]: (oldLikes[postid] || 0) + 1
                    }

                })

            }
            else if(data.liked === false) {

                setMyLikes(function(oldLikes) {

                    return oldLikes.filter(function(item) {

                        return String(item.postid) !== String(postid) &&
                            String(item.postid && item.postid._id) !== String(postid)

                    })

                })

                setLikes(function(oldLikes) {

                    return {
                        ...oldLikes,
                        [postid]: Math.max(0, (oldLikes[postid] || 0) - 1)
                    }

                })

            }

        })
        .catch(function(error) {
            console.log(error)
        })

    }


    // OPEN / CLOSE COMMENTS

    function toggleComments(postid) {

        setCommentsOpen(function(oldComments) {

            return {
                ...oldComments,
                [postid]: !oldComments[postid]
            }

        })

    }


    // COMMENT INPUT

    function handleCommentChange(postid, value) {

        setCommentText(function(oldText) {

            return {
                ...oldText,
                [postid]: value
            }

        })

    }


    // ADD COMMENT

    function handleComment(postid) {

        const content = commentText[postid]

        if(!content || !content.trim()) {
            return
        }

        if(commentLoading[postid]) {
            return
        }

        setCommentLoading(function(oldLoading) {

            return {
                ...oldLoading,
                [postid]: true
            }

        })

        fetch("https://hirehub-wvfe.onrender.com/comment", {
            method: "POST",
            headers: headers,
            body: JSON.stringify({
                postid: postid,
                content: content.trim()
            })
        })
        .then(function(response) {

            if(!response.ok) {
                throw new Error("Could not add comment")
            }

            return response.json()

        })
        .then(function(data) {

            if(data.data) {

                setComments(function(oldComments) {

                    return {
                        ...oldComments,
                        [postid]: (oldComments[postid] || []).concat([data.data])
                    }

                })

            }

            setCommentText(function(oldText) {

                return {
                    ...oldText,
                    [postid]: ""
                }

            })

            setCommentLoading(function(oldLoading) {

                return {
                    ...oldLoading,
                    [postid]: false
                }

            })

        })
        .catch(function(error) {

            console.log(error)

            setCommentLoading(function(oldLoading) {

                return {
                    ...oldLoading,
                    [postid]: false
                }

            })

        })

    }


    // SHARE POST

    function handleShare(post) {

        const shareUrl = window.location.origin + "/mysocial"

        const shareData = {
            title: post.title || "HireHub Post",
            text: post.content || post.description || "Check out this post on HireHub",
            url: shareUrl
        }

        if(navigator.share) {

            navigator.share(shareData)
            .catch(function(error) {
                console.log(error)
            })

        }
        else if(navigator.clipboard) {

            navigator.clipboard.writeText(shareUrl)
            .then(function() {
                alert("Post link copied!")
            })
            .catch(function(error) {
                console.log(error)
            })

        }
        else {

            alert("Sharing is not supported on this browser.")

        }

    }


    if(loading) {

        return (
            <div className="mysocial-loading">
                Loading your profile...
            </div>
        )

    }


    const account = status === "employer" ? company : profile

    if(!account || !account.userid) {

        return (
            <div className="mysocial-loading">
                Profile not found.
            </div>
        )

    }


    const posts = social || []

    const displayName = status === "employer"
        ? account.company || "Company"
        : account.name || account.fullname || account.username || "User"

    const displayBio = status === "employer"
        ? account.description || account.industry || "Welcome to your HireHub company profile."
        : account.bio || account.description || account.job || "Welcome to your HireHub profile."


    const photoValue = status === "employer"
        ? account.logo
        : account.photo

    const displayPhoto = photoValue
        ? (
            photoValue.startsWith("http")
                ? photoValue
                : "https://hirehub-wvfe.onrender.com/uploads/" + photoValue.replace(/^\/?uploads\//, "")
        )
        : ""


    const displayCover = account.cover
        ? (
            account.cover.startsWith("http")
                ? account.cover
                : "https://hirehub-wvfe.onrender.com/uploads/" + account.cover.replace(/^\/?uploads\//, "")
        )
        : ""


    return (

        <div className="mysocial-page">

            <div className="mysocial-header">

                <div
                    className="mysocial-cover"
                    style={displayCover ? {
                        backgroundImage: "url(" + displayCover + ")",
                        backgroundSize: "cover",
                        backgroundPosition: "center"
                    } : {}}
                ></div>


                <div className="mysocial-user">

                    {displayPhoto ?

                        <img
                            className="mysocial-avatar"
                            src={displayPhoto}
                            alt="Profile"
                            onError={function(e) {
                                e.target.style.display = "none"
                            }}
                        />

                        :

                        <div className="mysocial-avatar mysocial-avatar-default">
                            {displayName.charAt(0).toUpperCase()}
                        </div>

                    }


                    <div className="mysocial-user-info">

                        <h2>{displayName}</h2>

                        <p>{displayBio}</p>

                        <span className="mysocial-account-type">
                            {status === "employer"
                                ? "Employer Account"
                                : "Employee Account"
                            }
                        </span>

                    </div>


                    <button
                        className="mysocial-profile-button"
                        onClick={function() {

                            if(status === "employer") {
                                navigate("/companyprofile")
                            }
                            else {
                                navigate("/viewprofile")
                            }

                        }}
                    >
                        Edit {status === "employer" ? "Company" : "Personal"} Profile →
                    </button>

                </div>


                <div className="mysocial-stats">

                    <div>
                        <h3>{posts.length}</h3>
                        <p>Posts</p>
                    </div>

                    <div>
                        <h3>{followers}</h3>
                        <p>Followers</p>
                    </div>

                    <div>
                        <h3>{following}</h3>
                        <p>Following</p>
                    </div>

                </div>

            </div>


            <div className="mysocial-post-section">

                <div className="mysocial-post-heading">

                    <h2>My Posts</h2>

                    <button
                        className="mysocial-create-button"
                        onClick={function() {
                            navigate("/socialmedia")
                        }}
                    >
                        + Create Post
                    </button>

                </div>


                {posts.length === 0 &&

                    <div className="mysocial-empty">

                        <h3>No posts yet</h3>

                        <p>
                            Your posts will appear here when you share something.
                        </p>

                        <button
                            onClick={function() {
                                navigate("/socialmedia")
                            }}
                        >
                            Create Your First Post
                        </button>

                    </div>

                }


                {posts.map(function(post, index) {

                    const postPhoto = post.photo
                        ? (
                            post.photo.startsWith("http")
                                ? post.photo
                                : "https://hirehub-wvfe.onrender.com/" + post.photo.replace(/^\/+/, "")
                        )
                        : ""

                    const postLiked = isLiked(post._id)

                    const postComments = comments[post._id] || []

                    const postCommentsOpen = commentsOpen[post._id]


                    return (

                        <div
                            className="mysocial-post"
                            key={post._id || index}
                        >

                            <div className="mysocial-post-top">

                                {displayPhoto ?

                                    <img
                                        className="mysocial-post-avatar"
                                        src={displayPhoto}
                                        alt="Profile"
                                    />

                                    :

                                    <div className="mysocial-post-avatar">
                                        {displayName.charAt(0).toUpperCase()}
                                    </div>

                                }


                                <div>

                                    <h3>{displayName}</h3>

                                    <p>
                                        {post.createdAt
                                            ? new Date(post.createdAt).toLocaleString()
                                            : "Recently"
                                        }
                                    </p>

                                </div>

                            </div>


                            {post.type &&

                                <span className="mysocial-post-type">
                                    {post.type}
                                </span>

                            }


                            {post.title &&

                                <h3 className="mysocial-post-title">
                                    {post.title}
                                </h3>

                            }


                            <p className="mysocial-post-text">
                                {post.content || post.description || post.question || ""}
                            </p>


                            {postPhoto &&

                                <img
                                    className="mysocial-post-image"
                                    src={postPhoto}
                                    alt="Post"
                                />

                            }


                            {/* POST INTERACTIONS */}

                            <div className="mysocial-post-actions">

                                <button
                                    className={
                                        postLiked
                                            ? "mysocial-action-button mysocial-liked"
                                            : "mysocial-action-button"
                                    }
                                    onClick={function() {
                                        handleLike(post._id)
                                    }}
                                >
                                    <span>{postLiked ? "♥" : "♡"}</span>
                                    Like
                                    <span className="mysocial-action-count">
                                        {likes[post._id] || 0}
                                    </span>
                                </button>


                                <button
                                    className="mysocial-action-button"
                                    onClick={function() {
                                        toggleComments(post._id)
                                    }}
                                >
                                    <span>💬</span>
                                    Comments
                                    <span className="mysocial-action-count">
                                        {postComments.length}
                                    </span>
                                </button>


                                <button
                                    className="mysocial-action-button"
                                    onClick={function() {
                                        handleShare(post)
                                    }}
                                >
                                    <span>↗</span>
                                    Share
                                </button>

                            </div>


                            {/* COMMENTS SECTION */}

                            {postCommentsOpen &&

                                <div className="mysocial-comments-section">

                                    <h4>Comments</h4>


                                    {postComments.length === 0 &&

                                        <p className="mysocial-no-comments">
                                            No comments yet. Be the first to comment.
                                        </p>

                                    }


                                    {postComments.map(function(comment, commentIndex) {

                                        return (

                                            <div
                                                className="mysocial-comment"
                                                key={comment._id || commentIndex}
                                            >

                                                <div className="mysocial-comment-avatar">
                                                    U
                                                </div>

                                                <div className="mysocial-comment-content">

                                                    <p>{comment.content}</p>

                                                    <span>
                                                        {comment.date
                                                            ? new Date(comment.date).toLocaleString()
                                                            : "Recently"
                                                        }
                                                    </span>

                                                </div>

                                            </div>

                                        )

                                    })}


                                    <div className="mysocial-comment-form">

                                        <input
                                            type="text"
                                            placeholder="Write a comment..."
                                            value={commentText[post._id] || ""}
                                            onChange={function(e) {
                                                handleCommentChange(post._id, e.target.value)
                                            }}
                                            onKeyDown={function(e) {

                                                if(e.key === "Enter") {
                                                    handleComment(post._id)
                                                }

                                            }}
                                        />


                                        <button
                                            onClick={function() {
                                                handleComment(post._id)
                                            }}
                                            disabled={commentLoading[post._id]}
                                        >
                                            {commentLoading[post._id]
                                                ? "Sending..."
                                                : "Send"
                                            }
                                        </button>

                                    </div>

                                </div>

                            }

                        </div>

                    )

                })}

            </div>

        </div>

    )

}

export default Mysocial