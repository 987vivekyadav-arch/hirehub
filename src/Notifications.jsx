import React, { useEffect } from "react"
import "./Notifications.css"

function Notifications(){

    const [notifications,setNotifications] = React.useState([])
    const [loading,setLoading] = React.useState(true)
    const [error,setError] = React.useState("")

    useEffect(function(){

        fetch("https://hirehub-wvfe.onrender.com/notifications",{
            headers:{
                "Authorization":"Bearer "+localStorage.getItem("token")
            }
        })
        .then(function(response){

            if(!response.ok){
                throw new Error("Notifications loading failed")
            }

            return response.json()

        })
        .then(function(data){

            setNotifications(data)
            setLoading(false)

        })
        .catch(function(error){

            console.log(error)
            setError("Unable to load notifications")
            setLoading(false)

        })

    },[])


    function getIcon(type){

        if(type==="connection"){
            return "👤"
        }

        if(type==="accepted"){
            return "🤝"
        }

        if(type==="message"){
            return "💬"
        }

        if(type==="application"){
            return "💼"
        }

        if(type==="like"){
            return "❤️"
        }

        if(type==="comment"){
            return "💭"
        }

        return "🔔"

    }


    function getTitle(type){

        if(type==="connection"){
            return "Connection Request"
        }

        if(type==="accepted"){
            return "Connection Accepted"
        }

        if(type==="message"){
            return "New Message"
        }

        if(type==="application"){
            return "New Job Application"
        }

        if(type==="like"){
            return "Post Liked"
        }

        if(type==="comment"){
            return "New Comment"
        }

        return "Notification"

    }


    function getTime(date){

        if(!date){
            return ""
        }

        return new Date(date).toLocaleString([],{
            day:"numeric",
            month:"short",
            year:"numeric",
            hour:"2-digit",
            minute:"2-digit"
        })

    }


    return(

        <div className="notification-page">

            <div className="notification-container">

                <div className="notification-header">

                    <div>
                        <h1>Notifications</h1>
                        <p>Stay updated with your professional activity.</p>
                    </div>

                    <div className="notification-count">
                        {notifications.length} Updates
                    </div>

                </div>


                <div className="notification-card">

                    <div className="notification-card-header">

                        <h2>Recent Activity</h2>

                        <span>
                            All notifications
                        </span>

                    </div>


                    {loading && (

                        <div className="notification-status">
                            <div className="notification-spinner"></div>
                            <p>Loading notifications...</p>
                        </div>

                    )}


                    {!loading && error && (

                        <div className="notification-status">
                            <span>⚠️</span>
                            <p>{error}</p>
                        </div>

                    )}


                    {!loading && !error && notifications.length===0 && (

                        <div className="notification-empty">

                            <div className="notification-empty-icon">
                                🔔
                            </div>

                            <h3>You're all caught up!</h3>

                            <p>
                                When someone connects with you, sends a message
                                or interacts with your activity, you'll see it here.
                            </p>

                        </div>

                    )}


                    {!loading && !error && notifications.length>0 && (

                        <div className="notification-list">

                            {notifications.map(function(item){

                                return(

                                    <div
                                        className={
                                            item.read
                                            ? "notification-item"
                                            : "notification-item notification-unread"
                                        }
                                        key={item._id}
                                    >

                                        <div className={
                                            "notification-icon notification-icon-"+item.type
                                        }>
                                            {getIcon(item.type)}
                                        </div>


                                        <div className="notification-content">

                                            <div className="notification-title-row">

                                                <h3>
                                                    {getTitle(item.type)}
                                                </h3>

                                                {!item.read && (
                                                    <span className="notification-new">
                                                        New
                                                    </span>
                                                )}

                                            </div>


                                            <p className="notification-message">
                                                {item.message}
                                            </p>


                                            <span className="notification-time">
                                                {getTime(item.createdAt)}
                                            </span>

                                        </div>


                                        {!item.read && (
                                            <div className="notification-unread-dot"></div>
                                        )}

                                    </div>

                                )

                            })}

                        </div>

                    )}

                </div>

            </div>

        </div>

    )

}

export default Notifications