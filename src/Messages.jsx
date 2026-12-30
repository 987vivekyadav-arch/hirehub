import React, {useEffect} from "react"
import "./Messages.css"

function Messages(){

    const [connections,setConnections] = React.useState([])
    const [selectedUser,setSelectedUser] = React.useState(null)
    const [loading,setLoading] = React.useState(true)

    const [message,setMessage] = React.useState("")
    const [messages,setMessages] = React.useState([])
    const [messageLoading,setMessageLoading] = React.useState(false)
    const [sending,setSending] = React.useState(false)


    // LOAD ACCEPTED CONNECTIONS

    useEffect(function(){

        fetch("https://hirehub-wvfe.onrender.com/messages",{
            method:"GET",
            headers:{
                "Authorization":"Bearer "+localStorage.getItem("token")
            }
        })

        .then(function(response){
            if(!response.ok){
                throw new Error("Connections loading failed")
            }
            return response.json()
        })

        .then(function(data){

            console.log("MESSAGE CONNECTIONS:",data)

            setConnections(data.profile || [])
            setLoading(false)

        })

        .catch(function(error){

            console.log(error)
            setLoading(false)

        })

    },[])


    // LOAD OLD MESSAGES WHEN CONNECTION IS SELECTED

    useEffect(function(){

        if(!selectedUser){
            return
        }

        setMessageLoading(true)
        setMessages([])

        fetch("https://hirehub-wvfe.onrender.com/getmessages/"+selectedUser.userid,{
            method:"GET",
            headers:{
                "Authorization":"Bearer "+localStorage.getItem("token")
            }
        })

        .then(function(response){
            if(!response.ok){
                throw new Error("Messages loading failed")
            }
            return response.json()
        })

        .then(function(data){

            console.log("CHAT MESSAGES:",data)

            setMessages(Array.isArray(data) ? data : [])
            setMessageLoading(false)

        })

        .catch(function(error){

            console.log(error)
            setMessageLoading(false)

        })

    },[selectedUser])


    // GET NAME

    function getName(item){

        return item.name || item.fullname || item.username || "HireHub Member"

    }


    // GET PHOTO

    function getPhoto(item){

        if(!item.photo){
            return ""
        }

        if(item.photo.startsWith("http")){
            return item.photo
        }

        return "https://hirehub-wvfe.onrender.com/uploads/"+item.photo

    }


    // SEND MESSAGE

    function sendMessage(){

        if(!message.trim() || !selectedUser || sending){
            return
        }

        var text = message.trim()

        setSending(true)

        fetch("https://hirehub-wvfe.onrender.com/send",{
            method:"POST",
            headers:{
                "Content-Type":"application/json",
                "Authorization":"Bearer "+localStorage.getItem("token")
            },
            body:JSON.stringify({
                message:text,
                receiver:selectedUser.userid
            })
        })

        .then(function(response){

            if(!response.ok){
                throw new Error("Message sending failed")
            }

            return response.json()

        })

        .then(function(data){

            console.log("MESSAGE SENT:",data)

            if(data._id){

                setMessages(function(oldMessages){

                    return [...oldMessages,{
                        ...data,
                        mine:true
                    }]

                })

                setMessage("")

            }

            setSending(false)

        })

        .catch(function(error){

            console.log(error)
            setSending(false)

        })

    }


    return(

        <div className={
            selectedUser
            ? "message-page chat-open"
            : "message-page"
        }>


            {/* LEFT SIDE */}

            <div className="message-left">


                <div className="message-left-header">

                    <h2>Messages</h2>

                    <p>Your connections</p>

                </div>


                <div className="message-search">

                    <input
                        type="text"
                        placeholder="Search connections..."
                    />

                </div>


                <div className="message-connection-list">


                    {loading ? (

                        <p className="message-info">
                            Loading connections...
                        </p>

                    ) : connections.length === 0 ? (

                        <p className="message-info">
                            No accepted connections yet.
                        </p>

                    ) : (

                        connections.map(function(item){

                            return(

                                <div
                                    className={
                                        selectedUser && selectedUser.userid === item.userid
                                        ? "message-connection active-message-user"
                                        : "message-connection"
                                    }
                                    key={item.userid || item._id}
                                    onClick={function(){
                                        setSelectedUser(item)
                                    }}
                                >


                                    <div className="message-avatar">

                                        {getPhoto(item) ? (

                                            <img
                                                src={getPhoto(item)}
                                                alt=""
                                            />

                                        ) : (

                                            <span>
                                                {getName(item).charAt(0).toUpperCase()}
                                            </span>

                                        )}

                                    </div>


                                    <div className="message-connection-details">

                                        <h3>{getName(item)}</h3>

                                        <p>
                                            {item.job || item.title || "Professional connection"}
                                        </p>

                                    </div>


                                </div>

                            )

                        })

                    )}


                </div>


            </div>



            {/* RIGHT SIDE */}

            <div className="message-right">


                {selectedUser ? (

                    <>


                        {/* CHAT HEADER */}

                        <div className="message-header">


                            <button
                                className="message-back"
                                onClick={function(){
                                    setSelectedUser(null)
                                }}
                            >
                                ←
                            </button>


                            <div className="message-avatar">

                                {getPhoto(selectedUser) ? (

                                    <img
                                        src={getPhoto(selectedUser)}
                                        alt=""
                                    />

                                ) : (

                                    <span>
                                        {getName(selectedUser).charAt(0).toUpperCase()}
                                    </span>

                                )}

                            </div>


                            <div>

                                <h3>{getName(selectedUser)}</h3>

                                <p>HireHub Connection</p>

                            </div>


                        </div>



                        {/* MESSAGE DISPLAY */}

                        <div className="message-body">


                            {messageLoading ? (

                                <p className="message-info">
                                    Loading messages...
                                </p>

                            ) : messages.length === 0 ? (

                                <div className="message-empty-chat">

                                    <div className="message-empty-avatar">

                                        {getName(selectedUser).charAt(0).toUpperCase()}

                                    </div>

                                    <h3>{getName(selectedUser)}</h3>

                                    <p>
                                        You are connected on HireHub.
                                    </p>

                                    <span>
                                        Start your professional conversation.
                                    </span>

                                </div>

                            ) : (

                                <div className="message-list">

                                    {messages.map(function(item){

                                        return(

                                            <div
                                                className={
                                                    item.mine
                                                    ? "message-row message-sent"
                                                    : "message-row message-received"
                                                }
                                                key={item._id}
                                            >

                                                <div className="message-bubble">

                                                    <p>{item.message}</p>

                                                    <span>
                                                        {item.createdAt
                                                            ? new Date(item.createdAt).toLocaleTimeString([],{
                                                                hour:"2-digit",
                                                                minute:"2-digit"
                                                            })
                                                            : ""
                                                        }
                                                    </span>

                                                </div>

                                            </div>

                                        )

                                    })}

                                </div>

                            )}


                        </div>



                        {/* MESSAGE INPUT */}

                        <div className="message-input">

                            <input
                                type="text"
                                placeholder="Type a message..."
                                value={message}
                                onChange={function(e){
                                    setMessage(e.target.value)
                                }}
                                onKeyDown={function(e){
                                    if(e.key === "Enter"){
                                        sendMessage()
                                    }
                                }}
                            />

                            <button
                                type="button"
                                onClick={sendMessage}
                                disabled={!message.trim() || sending}
                            >
                                {sending ? "Sending..." : "Send"}
                            </button>

                        </div>


                    </>

                ) : (


                    <div className="message-welcome">

                        <div className="message-welcome-icon">
                            <span>✉</span>
                        </div>

                        <h2>Welcome to HireHub Messages</h2>

                        <p>
                            Select a connection from the left
                            to start a conversation.
                        </p>

                    </div>


                )}


            </div>


        </div>

    )

}

export default Messages