import React, { useEffect } from "react"
import { useNavigate, useParams } from "react-router-dom"
import "./PostDetails.css"

function PostDetails() {

    const navigate = useNavigate()
    const { id } = useParams()

    const [profile, setProfile] = React.useState({})
    const [company, setCompany] = React.useState({})
    const [social, setSocial] = React.useState([])

    const [status, setStatus] = React.useState("")

    const [followers, setFollowers] = React.useState(0)
    const [following, setFollowing] = React.useState(0)
    const [isFollowing, setIsFollowing] = React.useState(false)

    const [loading, setLoading] = React.useState(true)
    const [followLoading, setFollowLoading] = React.useState(false)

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


    // LOAD PROFILE AND POSTS

    useEffect(function() {

        setLoading(true)

        fetch("https://hirehub-wvfe.onrender.com/postdetails/" + id, {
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

            console.log("POST DETAILS:", data)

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

    }, [id])


    // LOAD FOLLOWING STATUS, LIKES AND COMMENTS

    useEffect(function() {

        if(!id) {
            return
        }


        // CHECK WHETHER I FOLLOW THIS USER

        fetch("https://hirehub-wvfe.onrender.com/getfollows", {
            method: "GET",
            headers: {
                "Authorization": "Bearer " + token
            }
        })
        .then(function(response) {
            return response.json()
        })
        .then(function(data) {

            const followArray = Array.isArray(data)
                ? data
                : data.follows || []

            const alreadyFollowing = followArray.some(function(item) {

                return String(item.followingid) === String(id) ||
                    String(item.followingid && item.followingid._id) === String(id)

            })

            setIsFollowing(alreadyFollowing)

        })
        .catch(function(error) {
            console.log(error)
        })


        // GET MY LIKES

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


    }, [id])


    // LOAD POST LIKES AND COMMENTS

    useEffect(function() {

        if(social.length === 0) {
            return
        }

        social.forEach(function(post) {

            // GET LIKES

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


            // GET COMMENTS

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


    // CHECK LIKE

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


    // FOLLOW / UNFOLLOW

    function handleFollow() {

        if(followLoading) {
            return
        }

        const account = status === "employer" ? company : profile

        if(!account || !account.userid) {
            console.log("Profile userid not found")
            return
        }

        setFollowLoading(true)

        fetch("https://hirehub-wvfe.onrender.com/follow", {
            method: "POST",
            headers: headers,
            body: JSON.stringify({
                followingid: account.userid
            })
        })
        .then(function(response) {

            if(!response.ok) {
                throw new Error("Follow action failed")
            }

            return response.json()

        })
        .then(function(data) {

            if(data.following === true) {

                setIsFollowing(true)

                setFollowers(function(oldFollowers) {
                    return oldFollowers + 1
                })

            }
            else if(data.following === false) {

                setIsFollowing(false)

                setFollowers(function(oldFollowers) {
                    return Math.max(0, oldFollowers - 1)
                })

            }

            setFollowLoading(false)

        })
        .catch(function(error) {

            console.log(error)
            setFollowLoading(false)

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

        const shareUrl = window.location.origin + "/postdetails/" + id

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
            <div className="postdetails-loading">
                Loading profile...
            </div>
        )

    }


    const account = status === "employer" ? company : profile

    if(!account || !account.userid) {

        return (
            <div className="postdetails-loading">
                Profile not found.
            </div>
        )

    }


    const displayName = status === "employer"
        ? account.company || "Company"
        : account.name || account.fullname || account.username || "User"

    const displayBio = status === "employer"
        ? account.description || account.industry || "Welcome to this HireHub company profile."
        : account.bio || account.description || account.job || "Welcome to this HireHub profile."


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

        <div className="postdetails-page">

            {/* PROFILE HEADER */}

            <div className="postdetails-header">

                <div
                    className="postdetails-cover"
                    style={displayCover ? {
                        backgroundImage: "url(" + displayCover + ")",
                        backgroundSize: "cover",
                        backgroundPosition: "center"
                    } : {}}
                ></div>


                <div className="postdetails-user">

                    {displayPhoto ?

                        <img
                            className="postdetails-avatar"
                            src={displayPhoto}
                            alt="Profile"
                            onError={function(e) {
                                e.target.style.display = "none"
                            }}
                        />

                        :

                        <div className="postdetails-avatar postdetails-avatar-default">
                            {displayName.charAt(0).toUpperCase()}
                        </div>

                    }


                    <div className="postdetails-user-info">

                        <h2>{displayName}</h2>

                        <p>{displayBio}</p>

                        <span className="postdetails-account-type">
                            {status === "employer"
                                ? "Employer Account"
                                : "Employee Account"
                            }
                        </span>

                    </div>


                    <button
                        className={
                            isFollowing
                                ? "postdetails-follow-button postdetails-following-button"
                                : "postdetails-follow-button"
                        }
                        onClick={handleFollow}
                        disabled={followLoading}
                    >
                        {followLoading
                            ? "Please wait..."
                            : isFollowing
                                ? "Following"
                                : "Follow"
                        }
                    </button>

                </div>


                <div className="postdetails-stats">

                    <div>
                        <h3>{social.length}</h3>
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


            {/* USER POSTS */}

            <div className="postdetails-post-section">

                <div className="postdetails-heading">
                    <h2>{displayName}'s Posts</h2>
                </div>


                {social.length === 0 &&

                    <div className="postdetails-empty">
                        <h3>No posts yet</h3>
                        <p>This user has not shared any posts yet.</p>
                    </div>

                }


                {social.map(function(post, index) {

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
                            className="postdetails-post"
                            key={post._id || index}
                        >

                            <div className="postdetails-post-top">

                                {displayPhoto ?

                                    <img
                                        className="postdetails-post-avatar"
                                        src={displayPhoto}
                                        alt="Profile"
                                    />

                                    :

                                    <div className="postdetails-post-avatar">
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

                                <span className="postdetails-post-type">
                                    {post.type}
                                </span>

                            }


                            {post.title &&

                                <h3 className="postdetails-post-title">
                                    {post.title}
                                </h3>

                            }


                            <p className="postdetails-post-text">
                                {post.content || post.description || post.question || ""}
                            </p>


                            {postPhoto &&

                                <img
                                    className="postdetails-post-image"
                                    src={postPhoto}
                                    alt="Post"
                                />

                            }


                            {/* LIKE COMMENT SHARE */}

                            <div className="postdetails-actions">

                                <button
                                    className={
                                        postLiked
                                            ? "postdetails-action-button postdetails-liked"
                                            : "postdetails-action-button"
                                    }
                                    onClick={function() {
                                        handleLike(post._id)
                                    }}
                                >
                                    <span>{postLiked ? "♥" : "♡"}</span>
                                    Like
                                    <span className="postdetails-action-count">
                                        {likes[post._id] || 0}
                                    </span>
                                </button>


                                <button
                                    className="postdetails-action-button"
                                    onClick={function() {
                                        toggleComments(post._id)
                                    }}
                                >
                                    <span>💬</span>
                                    Comments
                                    <span className="postdetails-action-count">
                                        {postComments.length}
                                    </span>
                                </button>


                                <button
                                    className="postdetails-action-button"
                                    onClick={function() {
                                        handleShare(post)
                                    }}
                                >
                                    <span>↗</span>
                                    Share
                                </button>

                            </div>


                            {/* COMMENTS */}

                            {postCommentsOpen &&

                                <div className="postdetails-comments-section">

                                    <h4>Comments</h4>


                                    {postComments.length === 0 &&

                                        <p className="postdetails-no-comments">
                                            No comments yet. Be the first to comment.
                                        </p>

                                    }


                                    {postComments.map(function(comment, commentIndex) {

                                        return (

                                            <div
                                                className="postdetails-comment"
                                                key={comment._id || commentIndex}
                                            >

                                                <div className="postdetails-comment-avatar">
                                                    U
                                                </div>

                                                <div className="postdetails-comment-content">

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


                                    <div className="postdetails-comment-form">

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

export default PostDetails