import React from "react"
import { useNavigate, Outlet } from "react-router-dom"
import "./Topbar.css"

function Topbar(){

    const navigate = useNavigate()

    const [topbar,setTopbar] = React.useState({})

    React.useEffect(function(){

        fetch("https://hirehub-wvfe.onrender.com/topbar",{
            method:"GET",
            headers:{
                "Authorization":"Bearer "+localStorage.getItem("token")
            }
        })

        .then(function(response){
            return response.json()
        })

        .then(function(data){

            console.log("TOPBAR DATA:",data)

            setTopbar(data)

        })

        .catch(function(error){
            console.log(error)
        })

    },[])


    const isEmployer = localStorage.getItem("status") === "employer"

    const account = isEmployer
        ? topbar.company
        : topbar.profile

    const photo = isEmployer
        ? account && account.logo
        : account && account.photo

    const name = isEmployer
        ? account && account.company
        : account && account.name

    function imageUrl(photo){

        if(!photo){
            return ""
        }

        if(photo.startsWith("http")){
            return photo
        }

        if(photo.startsWith("/uploads/")){
            return "https://hirehub-wvfe.onrender.com"+photo
        }

        return "https://hirehub-wvfe.onrender.com/uploads/"+photo

    }


    return(
        <>

            <div className="topbar">

                <div className="topbar-brand">
                    <div className="topbar-logo">H</div>
                    <span>HireHub</span>
                </div>


                <div className="topbar-actions">

                    <div
                        className="topbar-action"
                        onClick={function(){
                            navigate("/messages")
                        }}
                        title="Messages"
                    >
                        ✉
                    </div>


                    <div
                        className="topbar-action"
                        onClick={function(){
                            navigate("/socialmedia")
                        }}
                        title="Social Media"
                    >
                        <span>◎</span>
                    </div>


                    <div
                        className="topbar-action"
                        onClick={function(){
                            navigate("/settings")
                        }}
                        title="Settings"
                    >
                        ⚙
                    </div>


                    <div
                        className="topbar-action"
                        onClick={function(){
                            navigate("/notifications")
                        }}
                        title="Notifications"
                    >
                        ♢
                    </div>


                    <div
                        className="topbar-profile"
                        onClick={function(){
                            navigate("/mysocial")
                        }}
                    >

                        <div className="topbar-avatar">

                            {photo ? (

                                <img
                                    src={imageUrl(photo)}
                                    alt={name || "Profile"}
                                    onError={function(e){
                                        e.target.style.display = "none"
                                    }}
                                />

                            ) : (

                                <span>
                                    {name
                                        ? name.charAt(0).toUpperCase()
                                        : "H"
                                    }
                                </span>

                            )}

                        </div>

                        <span>{name || ""}</span>

                    </div>

                </div>

            </div>

            <Outlet />

        </>
    )
}

export default Topbar