import React, {useEffect} from "react"
import "./SocialMedia.css"
import { useNavigate } from "react-router-dom"

function SocialMedia(){

    const navigate = useNavigate()

    const[active,setActive] = React.useState("feed")
    const[under,setUnder] = React.useState("")
    const[photo,setPhoto] = React.useState(null)

    const [updateType, setUpdateType] = React.useState("")
    const [jobTitle, setJobTitle] = React.useState("")
    const [company, setCompany] = React.useState("")
    const [location, setLocation] = React.useState("")
    const [date, setDate] = React.useState("")
    const [caption, setCaption] = React.useState("")

    const [articleTitle, setArticleTitle] = React.useState("")
    const [articleContent, setArticleContent] = React.useState("")

    const [pollQuestion, setPollQuestion] = React.useState("")
    const [option1, setOption1] = React.useState("")
    const [option2, setOption2] = React.useState("")
    const [duration, setDuration] = React.useState("1 day")

    const [postContent, setPostContent] = React.useState("")

    const [posts,setPosts] = React.useState([])
    const [profiles,setProfiles] = React.useState([])

    const [message,setMessage] = React.useState("")
    const [loading,setLoading] = React.useState(false)

    const [likedPosts,setLikedPosts] = React.useState([])
    const [followedUsers,setFollowedUsers] = React.useState([])
    const [commentInputs,setCommentInputs] = React.useState({})
    const [commentsByPost,setCommentsByPost] = React.useState({})
    const [likesByPost,setLikesByPost] = React.useState({})


    // IMAGE URL HELPER

    function getImageUrl(photo){

        if(!photo){
            return ""
        }

        if(photo.startsWith("http")){
            return photo
        }

        if(photo.startsWith("/uploads/")){
            return "https://hirehub-wvfe.onrender.com" + photo
        }

        return "https://hirehub-wvfe.onrender.com/uploads/" + photo
    }


    // LOAD POSTS

    function loadPosts(){

        fetch("https://hirehub-wvfe.onrender.com/createpost",{
            method:"GET",
            headers:{
                "authorization":"Bearer " + localStorage.getItem("token")
            }
        })
        .then(function(response){
            if(!response.ok){
                throw new Error("Could not load posts")
            }
            return response.json()
        })
        .then(function(data){
            setPosts(data.posts || [])
            setProfiles(data.profiles || [])
        })
        .catch(function(error){
            console.log(error)
            setMessage(error.message)
        })
    }


    // FIRST LOAD

    useEffect(function(){
        loadPosts()
    },[])


    // LOAD FOLLOWED USERS

    useEffect(function(){

        fetch("https://hirehub-wvfe.onrender.com/getfollows",{
            method:"GET",
            headers:{
                "authorization":"Bearer " + localStorage.getItem("token")
            }
        })
        .then(function(response){
            if(!response.ok){
                throw new Error("Could not load follows")
            }
            return response.json()
        })
        .then(function(data){

            setFollowedUsers(data.map(function(item){
                return String(item.followingid)
            }))

        })
        .catch(function(error){
            console.log(error)
        })

    },[])


    // LOAD MY LIKES

    useEffect(function(){

        fetch("https://hirehub-wvfe.onrender.com/getmylikes",{
            method:"GET",
            headers:{
                "authorization":"Bearer " + localStorage.getItem("token")
            }
        })
        .then(function(response){
            if(!response.ok){
                throw new Error("Could not load your likes")
            }
            return response.json()
        })
        .then(function(data){

            setLikedPosts(data.map(function(item){
                return String(item.postid)
            }))

        })
        .catch(function(error){
            console.log(error)
        })

    },[])


    // LOAD COMMENTS AND LIKE COUNTS FOR EVERY POST

    useEffect(function(){

        posts.forEach(function(item){

            // LOAD LIKES

            fetch("https://hirehub-wvfe.onrender.com/getlikes/" + item._id,{
                method:"GET",
                headers:{
                    "authorization":"Bearer " + localStorage.getItem("token")
                }
            })
            .then(function(response){
                return response.json()
            })
            .then(function(data){

                setLikesByPost(function(oldLikes){
                    return {
                        ...oldLikes,
                        [item._id]:data.length
                    }
                })

            })
            .catch(function(error){
                console.log(error)
            })


            // LOAD COMMENTS

            fetch("https://hirehub-wvfe.onrender.com/getcomments/" + item._id,{
                method:"GET",
                headers:{
                    "authorization":"Bearer " + localStorage.getItem("token")
                }
            })
            .then(function(response){
                return response.json()
            })
            .then(function(data){

                setCommentsByPost(function(oldComments){

                    return {
                        ...oldComments,
                        [item._id]:data.map(function(comment){

                            const profile = getProfile(comment.userid)

                            return {
                                id:comment._id,
                                name:getAuthorName(profile),
                                content:comment.content
                            }

                        })
                    }

                })

            })
            .catch(function(error){
                console.log(error)
            })

        })

    },[posts,profiles])


    // CREATE POST

    function handlePost(){

        var formdata = new FormData()

        formdata.append("type",under)

        if(under === "photo"){

            formdata.append("content",postContent)

            if(photo){
                formdata.append("photo",photo)
            }

            if(!photo){
                setMessage("Please select a photo")
                return
            }
        }

        else if(under === "jobupdate"){

            formdata.append("updateType",updateType)
            formdata.append("jobTitle",jobTitle)
            formdata.append("company",company)
            formdata.append("location",location)
            formdata.append("date",date)
            formdata.append("caption",caption)

            if(!updateType || !jobTitle || !company){
                setMessage("Please fill required job details")
                return
            }
        }

        else if(under === "article"){

            formdata.append("title",articleTitle)
            formdata.append("content",articleContent)

            if(!articleTitle.trim() || !articleContent.trim()){
                setMessage("Please enter article title and content")
                return
            }
        }

        else if(under === "poll"){

            formdata.append("question",pollQuestion)
            formdata.append("option1",option1)
            formdata.append("option2",option2)
            formdata.append("duration",duration)

            if(!pollQuestion.trim() || !option1.trim() || !option2.trim()){
                setMessage("Please complete your poll")
                return
            }
        }

        else if(under === "normal"){

            formdata.append("content",postContent)

            if(!postContent.trim()){
                setMessage("Please write something")
                return
            }
        }

        else{
            setMessage("Please select a post type")
            return
        }


        setLoading(true)
        setMessage("")

        fetch("https://hirehub-wvfe.onrender.com/createpost",{
            method:"POST",
            headers:{
                "authorization":"Bearer " + localStorage.getItem("token")
            },
            body:formdata
        })
        .then(function(response){
            return response.json().then(function(data){
                if(!response.ok){
                    throw new Error(data.message || "Post creation failed")
                }
                return data
            })
        })
        .then(function(data){

            setMessage("Post published successfully!")

            setPostContent("")
            setPhoto(null)

            setUpdateType("")
            setJobTitle("")
            setCompany("")
            setLocation("")
            setDate("")
            setCaption("")

            setArticleTitle("")
            setArticleContent("")

            setPollQuestion("")
            setOption1("")
            setOption2("")
            setDuration("1 day")

            setUnder("")

            loadPosts()
        })
        .catch(function(error){
            console.log(error)
            setMessage(error.message)
        })
        .finally(function(){
            setLoading(false)
        })
    }


    // PROFILE HELPERS

    function getProfile(userid){

        return profiles.find(function(user){
            return String(user.userid) === String(userid)
        })
    }


    function getAuthorName(profile){

        if(!profile){
            return "HireHub Member"
        }

        return profile.name || profile.fullname || profile.company || "HireHub Member"
    }


    function getAuthorPhoto(profile){

        if(!profile || !profile.photo){
            return ""
        }

        return getImageUrl(profile.photo)
    }


    return(

        <div className="social-feed-page">

            <div className="social-top-navigation">

                <button
                    className={active === "feed" ? "social-nav-active" : ""}
                    onClick={function(){
                        setActive("feed")
                    }}
                >
                    Feed
                </button>

                <button onClick={function(){
                    navigate("/network")
                }}>
                    Network
                </button>

                <button onClick={function(){
                    navigate("/messages")
                }}>
                    Messages
                </button>

                <button onClick={function(){
                    navigate("/notifications")
                }}>
                    Notifications
                </button>

            </div>


            {active === "feed" &&

                <div className="social-feed-layout">

                    <main className="feed-main">

                        <div className="feed-page-heading">
                            <h2>Social Media · Feed</h2>
                            <p>Share updates, ideas, job openings and more with the HireHub community.</p>
                        </div>


                        <div className="feed-create-card">

                            <div className="feed-create-top">

                                <div className="feed-my-avatar">V</div>

                                <button
                                    className="feed-create-input"
                                    onClick={function(){
                                        setUnder("normal")
                                        setMessage("")
                                    }}
                                >
                                    What's on your mind?
                                </button>

                            </div>


                            <div className="feed-create-options">

                                <button
                                    className={under === "photo" ? "feed-option-active" : ""}
                                    onClick={function(){
                                        setUnder("photo")
                                        setMessage("")
                                    }}
                                >
                                    <span>▣</span> Photo
                                </button>

                                <button
                                    className={under === "jobupdate" ? "feed-option-active" : ""}
                                    onClick={function(){
                                        setUnder("jobupdate")
                                        setMessage("")
                                    }}
                                >
                                    <span>💼</span> Job Update
                                </button>

                                <button
                                    className={under === "article" ? "feed-option-active" : ""}
                                    onClick={function(){
                                        setUnder("article")
                                        setMessage("")
                                    }}
                                >
                                    <span>▤</span> Article
                                </button>

                                <button
                                    className={under === "poll" ? "feed-option-active" : ""}
                                    onClick={function(){
                                        setUnder("poll")
                                        setMessage("")
                                    }}
                                >
                                    <span>◉</span> Poll
                                </button>

                            </div>


                            {under === "normal" &&
                                <div className="feed-post-form">
                                    <h3>Create Post</h3>
                                    <textarea
                                        placeholder="What's on your mind?"
                                        value={postContent}
                                        onChange={function(e){
                                            setPostContent(e.target.value)
                                        }}
                                    />
                                </div>
                            }


                            {under === "photo" &&
                                <div className="feed-post-form">
                                    <h3>Create Photo Post</h3>
                                    <textarea
                                        placeholder="Write a caption..."
                                        value={postContent}
                                        onChange={function(e){
                                            setPostContent(e.target.value)
                                        }}
                                    />
                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={function(e){
                                            setPhoto(e.target.files[0])
                                        }}
                                    />
                                    {photo &&
                                        <p className="feed-selected-photo">
                                            Selected: {photo.name}
                                        </p>
                                    }
                                </div>
                            }


                            {under === "jobupdate" &&
                                <div className="feed-post-form">
                                    <h3>Job Update</h3>

                                    <select
                                        value={updateType}
                                        onChange={function(e){
                                            setUpdateType(e.target.value)
                                        }}
                                    >
                                        <option value="">Select Update</option>
                                        <option value="New Job">Started a new job</option>
                                        <option value="Promotion">Got promoted</option>
                                        <option value="Anniversary">Work anniversary</option>
                                        <option value="Internship">Started an internship</option>
                                    </select>

                                    <input
                                        type="text"
                                        placeholder="Job Title"
                                        value={jobTitle}
                                        onChange={function(e){
                                            setJobTitle(e.target.value)
                                        }}
                                    />

                                    <input
                                        type="text"
                                        placeholder="Company Name"
                                        value={company}
                                        onChange={function(e){
                                            setCompany(e.target.value)
                                        }}
                                    />

                                    <input
                                        type="text"
                                        placeholder="Location"
                                        value={location}
                                        onChange={function(e){
                                            setLocation(e.target.value)
                                        }}
                                    />

                                    <input
                                        type="date"
                                        value={date}
                                        onChange={function(e){
                                            setDate(e.target.value)
                                        }}
                                    />

                                    <textarea
                                        placeholder="Write something about your career update..."
                                        value={caption}
                                        onChange={function(e){
                                            setCaption(e.target.value)
                                        }}
                                    />
                                </div>
                            }


                            {under === "article" &&
                                <div className="feed-post-form">
                                    <h3>Write Article</h3>
                                    <input
                                        type="text"
                                        placeholder="Article Title"
                                        value={articleTitle}
                                        onChange={function(e){
                                            setArticleTitle(e.target.value)
                                        }}
                                    />
                                    <textarea
                                        placeholder="Write your article..."
                                        value={articleContent}
                                        onChange={function(e){
                                            setArticleContent(e.target.value)
                                        }}
                                    />
                                </div>
                            }


                            {under === "poll" &&
                                <div className="feed-post-form">
                                    <h3>Create Poll</h3>
                                    <input
                                        type="text"
                                        placeholder="Ask a question..."
                                        value={pollQuestion}
                                        onChange={function(e){
                                            setPollQuestion(e.target.value)
                                        }}
                                    />
                                    <input
                                        type="text"
                                        placeholder="Option 1"
                                        value={option1}
                                        onChange={function(e){
                                            setOption1(e.target.value)
                                        }}
                                    />
                                    <input
                                        type="text"
                                        placeholder="Option 2"
                                        value={option2}
                                        onChange={function(e){
                                            setOption2(e.target.value)
                                        }}
                                    />
                                    <select
                                        value={duration}
                                        onChange={function(e){
                                            setDuration(e.target.value)
                                        }}
                                    >
                                        <option value="1 day">1 day</option>
                                        <option value="3 days">3 days</option>
                                        <option value="7 days">7 days</option>
                                        <option value="14 days">14 days</option>
                                    </select>
                                </div>
                            }


                            {under !== "" &&
                                <div className="feed-publish-area">
                                    <button
                                        className="feed-cancel-button"
                                        onClick={function(){
                                            setUnder("")
                                            setMessage("")
                                        }}
                                    >
                                        Cancel
                                    </button>

                                    <button
                                        className="feed-publish-button"
                                        onClick={handlePost}
                                        disabled={loading}
                                    >
                                        {loading ? "Publishing..." : "Publish"}
                                    </button>
                                </div>
                            }


                            {message &&
                                <p className="feed-message">{message}</p>
                            }

                        </div>


                        <div className="feed-post-list">

                            <h3 className="feed-latest-heading">Latest Posts</h3>


                            {posts.map(function(item){

                                const profile = getProfile(item.userid)

                                const isLiked = likedPosts.includes(String(item._id))
                                const isFollowed = followedUsers.includes(String(item.userid))
                                const postComments = commentsByPost[item._id] || []

                                return(

                                    <div className="feed-post-card" key={item._id}>

                                        <div className="feed-post-header">

                                            <div className="feed-avatar">
                                                {getAuthorPhoto(profile) ?
                                                    <img
                                                        src={getAuthorPhoto(profile)}
                                                        alt="Profile"
                                                        onClick={function(){
                                                            navigate("/postdetails/"+item.userid)
                                                        }}
                                                        onError={function(e){
                                                            e.target.style.display = "none"
                                                        }}
                                                    />
                                                    :
                                                    <span>
                                                        {getAuthorName(profile).charAt(0).toUpperCase()}
                                                    </span>
                                                }
                                            </div>

                                            <div className="feed-author-info">
                                                <h4>{getAuthorName(profile)}</h4>
                                                <p>{profile ? profile.job || profile.headline || "HireHub Member" : "HireHub Member"}</p>
                                                <small>{new Date(item.createdAt).toLocaleString()}</small>
                                            </div>


                                            {/* FOLLOW */}

                                            <button
                                                className="feed-follow-button"
                                                onClick={function(){

                                                    fetch("https://hirehub-wvfe.onrender.com/follow",{
                                                        method:"POST",
                                                        headers:{
                                                            "Content-Type":"application/json",
                                                            "authorization":"Bearer " + localStorage.getItem("token")
                                                        },
                                                        body:JSON.stringify({
                                                            followingid:item.userid
                                                        })
                                                    })
                                                    .then(function(response){
                                                        if(!response.ok){
                                                            throw new Error("Follow request failed")
                                                        }
                                                        return response.json()
                                                    })
                                                    .then(function(data){

                                                        if(data.following === false){
                                                            setFollowedUsers(function(oldUsers){
                                                                return oldUsers.filter(function(id){
                                                                    return id !== String(item.userid)
                                                                })
                                                            })
                                                        }
                                                        else{
                                                            setFollowedUsers(function(oldUsers){
                                                                if(oldUsers.includes(String(item.userid))){
                                                                    return oldUsers
                                                                }
                                                                return [...oldUsers,String(item.userid)]
                                                            })
                                                        }

                                                    })
                                                    .catch(function(error){
                                                        console.log(error)
                                                    })

                                                }}
                                            >
                                                {isFollowed ? "Following ✓" : "+ Follow"}
                                            </button>


                                            <button className="feed-more-button">⋯</button>

                                        </div>


                                        {item.type === "normal" &&
                                            <div className="feed-post-content">
                                                <p>{item.content}</p>
                                            </div>
                                        }


                                        {item.type === "photo" &&
                                            <div className="feed-post-content">
                                                <p>{item.content}</p>

                                                {item.photo &&
                                                    <img
                                                        className="feed-post-image"
                                                        src={getImageUrl(item.photo)}
                                                        alt="Post"
                                                        onError={function(e){
                                                            console.log("Post image failed:",item.photo)
                                                            e.target.style.display = "none"
                                                        }}
                                                    />
                                                }
                                            </div>
                                        }


                                        {item.type === "jobupdate" &&
                                            <div className="feed-post-content">
                                                <div className="feed-job-update">
                                                    <span>💼</span>
                                                    <div>
                                                        <h3>{item.updateType}</h3>
                                                        <p>{item.jobTitle}</p>
                                                        <p>{item.company}</p>
                                                        <small>{item.location} · {item.date}</small>
                                                    </div>
                                                </div>
                                                <p>{item.content || item.caption}</p>
                                            </div>
                                        }


                                        {item.type === "article" &&
                                            <div className="feed-post-content">
                                                <span className="feed-type-label">ARTICLE</span>
                                                <h3>{item.title}</h3>
                                                <p>{item.content}</p>
                                            </div>
                                        }


                                        {item.type === "poll" &&
                                            <div className="feed-post-content">
                                                <span className="feed-type-label">POLL</span>
                                                <h3>{item.question}</h3>
                                                <div className="feed-poll-option">{item.option1}</div>
                                                <div className="feed-poll-option">{item.option2}</div>
                                                <small className="feed-poll-duration">Duration: {item.duration}</small>
                                            </div>
                                        }


                                        <div className="feed-post-stats">
                                            <span>💜 {likesByPost[item._id] || 0} likes</span>
                                            <span>{postComments.length} comments</span>
                                        </div>


                                        <div className="feed-post-actions">

                                            {/* LIKE */}

                                            <button
                                                className={isLiked ? "feed-like-button feed-liked" : "feed-like-button"}
                                                onClick={function(){

                                                    fetch("https://hirehub-wvfe.onrender.com/like",{
                                                        method:"POST",
                                                        headers:{
                                                            "Content-Type":"application/json",
                                                            "authorization":"Bearer " + localStorage.getItem("token")
                                                        },
                                                        body:JSON.stringify({
                                                            postid:item._id
                                                        })
                                                    })
                                                    .then(function(response){
                                                        if(!response.ok){
                                                            throw new Error("Like request failed")
                                                        }
                                                        return response.json()
                                                    })
                                                    .then(function(data){

                                                        if(data.liked === true){
                                                            setLikedPosts(function(oldLikes){
                                                                if(oldLikes.includes(String(item._id))){
                                                                    return oldLikes
                                                                }
                                                                return [...oldLikes,String(item._id)]
                                                            })

                                                            setLikesByPost(function(oldLikes){
                                                                return {
                                                                    ...oldLikes,
                                                                    [item._id]:(oldLikes[item._id] || 0) + 1
                                                                }
                                                            })
                                                        }
                                                        else{
                                                            setLikedPosts(function(oldLikes){
                                                                return oldLikes.filter(function(id){
                                                                    return id !== String(item._id)
                                                                })
                                                            })

                                                            setLikesByPost(function(oldLikes){
                                                                return {
                                                                    ...oldLikes,
                                                                    [item._id]:Math.max(0,(oldLikes[item._id] || 0) - 1)
                                                                }
                                                            })
                                                        }

                                                    })
                                                    .catch(function(error){
                                                        console.log(error)
                                                    })

                                                }}
                                            >
                                                {isLiked ? "♥ Liked" : "♡ Like"}
                                            </button>


                                            <button
                                                className="feed-comment-button"
                                                onClick={function(){
                                                    var commentBox = document.getElementById("comment-" + item._id)
                                                    if(commentBox){
                                                        commentBox.focus()
                                                    }
                                                }}
                                            >
                                                ◯ Comment
                                            </button>


                                            {/* NATIVE SHARE WINDOW */}

                                            <button
                                                className="feed-share-button"
                                                onClick={function(){

                                                    var postUrl = window.location.origin + "/socialmedia"

                                                    if(navigator.share){

                                                        navigator.share({
                                                            title:"HireHub Post",
                                                            text:item.content || item.caption || item.title || item.question || "Check out this post on HireHub",
                                                            url:postUrl
                                                        })
                                                        .catch(function(error){
                                                            console.log(error)
                                                        })

                                                    }
                                                    else{

                                                        navigator.clipboard.writeText(postUrl)
                                                        .then(function(){
                                                            setMessage("Post link copied")
                                                        })
                                                        .catch(function(error){
                                                            console.log(error)
                                                        })

                                                    }

                                                }}
                                            >
                                                ↗ Share
                                            </button>

                                        </div>


                                        <div className="feed-comments-section">

                                            {postComments.map(function(comment){
                                                return(
                                                    <div className="feed-comment-item" key={comment.id}>
                                                        <div className="feed-comment-avatar">
                                                            {comment.name.charAt(0).toUpperCase()}
                                                        </div>
                                                        <div className="feed-comment-body">
                                                            <strong>{comment.name}</strong>
                                                            <p>{comment.content}</p>
                                                        </div>
                                                    </div>
                                                )
                                            })}


                                            <div className="feed-add-comment">

                                                <input
                                                    id={"comment-" + item._id}
                                                    type="text"
                                                    placeholder="Write a comment..."
                                                    value={commentInputs[item._id] || ""}
                                                    onChange={function(e){
                                                        setCommentInputs(function(oldInputs){
                                                            return {
                                                                ...oldInputs,
                                                                [item._id]:e.target.value
                                                            }
                                                        })
                                                    }}
                                                />


                                                {/* ADD COMMENT */}

                                                <button
                                                    className="feed-comment-submit"
                                                    onClick={function(){

                                                        var commentText = commentInputs[item._id]

                                                        if(!commentText || !commentText.trim()){
                                                            return
                                                        }

                                                        fetch("https://hirehub-wvfe.onrender.com/comment",{
                                                            method:"POST",
                                                            headers:{
                                                                "Content-Type":"application/json",
                                                                "authorization":"Bearer " + localStorage.getItem("token")
                                                            },
                                                            body:JSON.stringify({
                                                                postid:item._id,
                                                                content:commentText
                                                            })
                                                        })
                                                        .then(function(response){
                                                            if(!response.ok){
                                                                throw new Error("Comment failed")
                                                            }
                                                            return response.json()
                                                        })
                                                        .then(function(data){

                                                            var newComment = data.data

                                                            setCommentsByPost(function(oldComments){

                                                                var currentComments = oldComments[item._id] || []

                                                                return {
                                                                    ...oldComments,
                                                                    [item._id]:[
                                                                        ...currentComments,
                                                                        {
                                                                            id:newComment._id,
                                                                            name:"You",
                                                                            content:newComment.content
                                                                        }
                                                                    ]
                                                                }
                                                            })

                                                            setCommentInputs(function(oldInputs){
                                                                return {
                                                                    ...oldInputs,
                                                                    [item._id]:""
                                                                }
                                                            })

                                                        })
                                                        .catch(function(error){
                                                            console.log(error)
                                                        })

                                                    }}
                                                >
                                                    Post
                                                </button>

                                            </div>

                                        </div>

                                    </div>

                                )
                            })}


                            {posts.length === 0 &&
                                <div className="feed-empty">
                                    <h3>No posts yet</h3>
                                    <p>Be the first to share something with the HireHub community.</p>
                                </div>
                            }

                        </div>

                    </main>


                    <aside className="feed-sidebar">


                        <div className="feed-footer">
                            About · Privacy · Help · HireHub © 2026
                        </div>

                    </aside>

                </div>
            }


            {active === "network" &&
                <div className="social-placeholder">
                    <h2>Network</h2>
                    <p>Discover professionals and companies on HireHub.</p>
                </div>
            }

            {active === "messages" &&
                <div className="social-placeholder">
                    <h2>Messages</h2>
                    <p>Your conversations will appear here.</p>
                </div>
            }

            {active === "notifications" &&
                <div className="social-placeholder">
                    <h2>Notifications</h2>
                    <p>Your notifications will appear here.</p>
                </div>
            }

        </div>
    )
}

export default SocialMedia