import React from "react"
import "./Settings.css"

function Setting(){

    const [active,setActive] = React.useState("account")

    // Account
    const [name,setName] = React.useState("")
    const [email,setEmail] = React.useState("")
    const [username,setUsername] = React.useState("")
    const [photo,setPhoto] = React.useState(null)

    // Password
    const [currentPassword,setCurrentPassword] = React.useState("")
    const [newPassword,setNewPassword] = React.useState("")
    const [confirmPassword,setConfirmPassword] = React.useState("")

    // Notifications
    const [jobAlerts,setJobAlerts] = React.useState(true)
    const [messages,setMessages] = React.useState(true)
    const [networkUpdates,setNetworkUpdates] = React.useState(false)
    const [platformUpdates,setPlatformUpdates] = React.useState(true)

    // Privacy
    const [visibility,setVisibility] = React.useState("public")
    const [onlineStatus,setOnlineStatus] = React.useState(true)

    // Appearance
    const [theme,setTheme] = React.useState("dark")

    const [loading,setLoading] = React.useState(true)
    const [saving,setSaving] = React.useState(false)

    // Load Settings
    React.useEffect(function(){

        fetch("https://hirehub-wvfe.onrender.com/settings",{
            method:"GET",
            headers:{
                "Authorization":"Bearer "+localStorage.getItem("token")
            }
        })
        .then(function(response){
            return response.json()
        })
        .then(function(data){

            if(data && !data.message){

                setName(data.name || "")
                setEmail(data.email || "")
                setUsername(data.username || "")
                setPhoto(data.photo || null)

                setJobAlerts(data.jobAlerts ?? true)
                setMessages(data.messages ?? true)
                setNetworkUpdates(data.networkUpdates ?? false)
                setPlatformUpdates(data.platformUpdates ?? true)

                setVisibility(data.visibility || "public")
                setOnlineStatus(data.onlineStatus ?? true)

                setTheme(data.theme || "dark")

            }

            setLoading(false)

        })
        .catch(function(error){

            console.log(error)
            setLoading(false)

        })

    },[])


    // Save Settings
    function saveChanges(){

        if(active === "password"){

            if(!currentPassword || !newPassword || !confirmPassword){
                alert("Please fill all password fields")
                return
            }

            if(newPassword !== confirmPassword){
                alert("Passwords do not match")
                return
            }

            setSaving(true)

            fetch("https://hirehub-wvfe.onrender.com/settings/password",{
                method:"POST",
                headers:{
                    "Content-Type":"application/json",
                    "Authorization":"Bearer "+localStorage.getItem("token")
                },
                body:JSON.stringify({
                    currentPassword:currentPassword,
                    newPassword:newPassword,
                    confirmPassword:confirmPassword
                })
            })
            .then(function(response){
                return response.json()
            })
            .then(function(data){

                setSaving(false)

                if(data.message === "Password updated successfully"){

                    alert(data.message)

                    setCurrentPassword("")
                    setNewPassword("")
                    setConfirmPassword("")

                }
                else{
                    alert(data.message)
                }

            })
            .catch(function(error){

                console.log(error)
                setSaving(false)
                alert("Something went wrong")

            })

            return
        }


        setSaving(true)

        fetch("https://hirehub-wvfe.onrender.com/settings",{
            method:"POST",
            headers:{
                "Content-Type":"application/json",
                "Authorization":"Bearer "+localStorage.getItem("token")
            },
            body:JSON.stringify({

                name:name,
                email:email,
                username:username,

                jobAlerts:jobAlerts,
                messages:messages,
                networkUpdates:networkUpdates,
                platformUpdates:platformUpdates,

                visibility:visibility,
                onlineStatus:onlineStatus,

                theme:theme

            })
        })
        .then(function(response){
            return response.json()
        })
        .then(function(data){

            setSaving(false)

            if(data.message === "Settings saved successfully"){
                alert("Settings saved successfully")
            }
            else{
                alert(data.message)
            }

        })
        .catch(function(error){

            console.log(error)
            setSaving(false)
            alert("Something went wrong")

        })

    }


    return(
        <div className="setting-page">

            {/* SIDEBAR */}

            <div className="setting-sidebar">

                <div className="setting-sidebar-heading">
                    <div className="setting-sidebar-icon">⚙</div>

                    <div>
                        <h2>Settings</h2>
                        <p>Manage your account</p>
                    </div>
                </div>

                <div className="setting-nav-label">PREFERENCES</div>

                <button
                    className={active === "account" ? "setting-link active" : "setting-link"}
                    onClick={function(){setActive("account")}}
                >
                    <span className="setting-nav-icon">♙</span>
                    Account
                    <span className="setting-nav-arrow">›</span>
                </button>

                <button
                    className={active === "password" ? "setting-link active" : "setting-link"}
                    onClick={function(){setActive("password")}}
                >
                    <span className="setting-nav-icon">♧</span>
                    Password
                    <span className="setting-nav-arrow">›</span>
                </button>

                <button
                    className={active === "notifications" ? "setting-link active" : "setting-link"}
                    onClick={function(){setActive("notifications")}}
                >
                    <span className="setting-nav-icon">♢</span>
                    Notifications
                    <span className="setting-nav-arrow">›</span>
                </button>

                <button
                    className={active === "privacy" ? "setting-link active" : "setting-link"}
                    onClick={function(){setActive("privacy")}}
                >
                    <span className="setting-nav-icon">◈</span>
                    Privacy
                    <span className="setting-nav-arrow">›</span>
                </button>

                <button
                    className={active === "appearence" ? "setting-link active" : "setting-link"}
                    onClick={function(){setActive("appearence")}}
                >
                    <span className="setting-nav-icon">☾</span>
                    Appearance
                    <span className="setting-nav-arrow">›</span>
                </button>

                <div className="setting-sidebar-bottom">
                    <div className="setting-sidebar-status"></div>
                    <span>HireHub Account Settings</span>
                </div>

            </div>


            {/* MAIN CONTENT */}

            <div className="setting-content">

                <div className="setting-top-heading">

                    <div>
                        <div className="setting-breadcrumb">
                            DASHBOARD <span>/</span> SETTINGS
                        </div>

                        <h1>Settings</h1>

                        <p className="setting-subtitle">
                            Manage your account, privacy and preferences.
                        </p>
                    </div>

                    <div className="setting-top-badge">
                        <span></span>
                        Account Settings
                    </div>

                </div>


                {loading ?

                    <div className="setting-loading">
                        <div className="setting-loader"></div>
                        <p>Loading your settings...</p>
                    </div>

                    :

                    <>

                        {/* ACCOUNT */}

                        {active === "account" &&

                        <div className="setting-card">

                            <div className="setting-card-heading">
                                <div>
                                    <span className="setting-section-tag">PERSONAL PROFILE</span>
                                    <h2>Account Information</h2>
                                    <p>Update your personal details and profile information.</p>
                                </div>

                                <div className="setting-card-icon">♙</div>
                            </div>

                            <div className="setting-photo">

                                <div className="setting-avatar">

                                    {photo ?
                                        <img src={photo} alt="Profile"/>
                                        :
                                        <span>{name ? name.charAt(0).toUpperCase() : "U"}</span>
                                    }

                                </div>

                                <div className="setting-photo-info">
                                    <h3>Profile Photo</h3>
                                    <p>Choose a photo for your HireHub profile.</p>

                                    <label className="setting-upload-button">
                                        <span>＋</span> Choose Photo

                                        <input
                                            type="file"
                                            accept="image/*"
                                            onChange={function(e){

                                                if(e.target.files[0]){
                                                    setPhoto(URL.createObjectURL(e.target.files[0]))
                                                }

                                            }}
                                        />
                                    </label>
                                </div>

                            </div>

                            <div className="setting-divider"></div>

                            <div className="setting-form-grid">

                                <div className="setting-field">
                                    <label>Full Name</label>

                                    <input
                                        className="setting-input"
                                        placeholder="Enter your full name"
                                        value={name}
                                        onChange={function(e){setName(e.target.value)}}
                                    />
                                </div>

                                <div className="setting-field">
                                    <label>Email Address</label>

                                    <input
                                        className="setting-input"
                                        type="email"
                                        placeholder="Enter your email"
                                        value={email}
                                        onChange={function(e){setEmail(e.target.value)}}
                                    />
                                </div>

                                <div className="setting-field">
                                    <label>Username</label>

                                    <input
                                        className="setting-input"
                                        placeholder="Enter username"
                                        value={username}
                                        onChange={function(e){setUsername(e.target.value)}}
                                    />
                                </div>

                            </div>

                        </div>

                        }


                        {/* PASSWORD */}

                        {active === "password" &&

                        <div className="setting-card">

                            <div className="setting-card-heading">
                                <div>
                                    <span className="setting-section-tag">SECURITY</span>
                                    <h2>Change Password</h2>
                                    <p>Keep your account safe with a strong password.</p>
                                </div>

                                <div className="setting-card-icon">♧</div>
                            </div>

                            <div className="setting-security-note">
                                <span>ⓘ</span>
                                Never share your password with anyone.
                            </div>

                            <div className="setting-field">
                                <label>Current Password</label>

                                <input
                                    className="setting-input"
                                    type="password"
                                    placeholder="Enter current password"
                                    value={currentPassword}
                                    onChange={function(e){setCurrentPassword(e.target.value)}}
                                />
                            </div>

                            <div className="setting-field">
                                <label>New Password</label>

                                <input
                                    className="setting-input"
                                    type="password"
                                    placeholder="Enter new password"
                                    value={newPassword}
                                    onChange={function(e){setNewPassword(e.target.value)}}
                                />
                            </div>

                            <div className="setting-field">
                                <label>Confirm New Password</label>

                                <input
                                    className="setting-input"
                                    type="password"
                                    placeholder="Confirm new password"
                                    value={confirmPassword}
                                    onChange={function(e){setConfirmPassword(e.target.value)}}
                                />
                            </div>

                        </div>

                        }


                        {/* NOTIFICATIONS */}

                        {active === "notifications" &&

                        <div className="setting-card">

                            <div className="setting-card-heading">
                                <div>
                                    <span className="setting-section-tag">PREFERENCES</span>
                                    <h2>Notifications</h2>
                                    <p>Choose which updates you want to receive.</p>
                                </div>

                                <div className="setting-card-icon">♢</div>
                            </div>

                            <div className="setting-option">
                                <div>
                                    <h3>Job Alerts</h3>
                                    <p>Get notified about new job openings.</p>
                                </div>

                                <label className="setting-switch">
                                    <input
                                        type="checkbox"
                                        checked={jobAlerts}
                                        onChange={function(e){setJobAlerts(e.target.checked)}}
                                    />
                                    <span></span>
                                </label>
                            </div>

                            <div className="setting-option">
                                <div>
                                    <h3>Messages</h3>
                                    <p>Get notified when you receive a new message.</p>
                                </div>

                                <label className="setting-switch">
                                    <input
                                        type="checkbox"
                                        checked={messages}
                                        onChange={function(e){setMessages(e.target.checked)}}
                                    />
                                    <span></span>
                                </label>
                            </div>

                            <div className="setting-option">
                                <div>
                                    <h3>Network Updates</h3>
                                    <p>Get notified about connection requests.</p>
                                </div>

                                <label className="setting-switch">
                                    <input
                                        type="checkbox"
                                        checked={networkUpdates}
                                        onChange={function(e){setNetworkUpdates(e.target.checked)}}
                                    />
                                    <span></span>
                                </label>
                            </div>

                            <div className="setting-option">
                                <div>
                                    <h3>Platform Updates</h3>
                                    <p>Get important updates from HireHub.</p>
                                </div>

                                <label className="setting-switch">
                                    <input
                                        type="checkbox"
                                        checked={platformUpdates}
                                        onChange={function(e){setPlatformUpdates(e.target.checked)}}
                                    />
                                    <span></span>
                                </label>
                            </div>

                        </div>

                        }


                        {/* PRIVACY */}

                        {active === "privacy" &&

                        <div className="setting-card">

                            <div className="setting-card-heading">
                                <div>
                                    <span className="setting-section-tag">ACCOUNT CONTROL</span>
                                    <h2>Privacy</h2>
                                    <p>Control who can see your profile and activity.</p>
                                </div>

                                <div className="setting-card-icon">◈</div>
                            </div>

                            <h3 className="setting-subheading">Profile Visibility</h3>

                            <label className={visibility === "public" ? "setting-privacy-choice selected" : "setting-privacy-choice"}>

                                <div className="setting-choice-icon">◎</div>

                                <div>
                                    <h3>Public Profile</h3>
                                    <p>Anyone can see your profile.</p>
                                </div>

                                <input
                                    type="radio"
                                    name="visibility"
                                    value="public"
                                    checked={visibility === "public"}
                                    onChange={function(){setVisibility("public")}}
                                />

                            </label>

                            <label className={visibility === "private" ? "setting-privacy-choice selected" : "setting-privacy-choice"}>

                                <div className="setting-choice-icon">♙</div>

                                <div>
                                    <h3>Private Profile</h3>
                                    <p>Only you can see your profile.</p>
                                </div>

                                <input
                                    type="radio"
                                    name="visibility"
                                    value="private"
                                    checked={visibility === "private"}
                                    onChange={function(){setVisibility("private")}}
                                />

                            </label>

                            <div className="setting-divider"></div>

                            <div className="setting-option">
                                <div>
                                    <h3>Online Status</h3>
                                    <p>Show when you are online.</p>
                                </div>

                                <label className="setting-switch">
                                    <input
                                        type="checkbox"
                                        checked={onlineStatus}
                                        onChange={function(e){setOnlineStatus(e.target.checked)}}
                                    />
                                    <span></span>
                                </label>
                            </div>

                        </div>

                        }


                        {/* APPEARANCE */}

                        {active === "appearence" &&

                        <div className="setting-card">

                            <div className="setting-card-heading">
                                <div>
                                    <span className="setting-section-tag">DISPLAY</span>
                                    <h2>Appearance</h2>
                                    <p>Choose your preferred theme for HireHub.</p>
                                </div>

                                <div className="setting-card-icon">☾</div>
                            </div>

                            <div className="setting-themes">

                                <button
                                    className={theme === "light" ? "setting-theme selected" : "setting-theme"}
                                    onClick={function(){setTheme("light")}}
                                >
                                    <span className="setting-theme-icon">☀</span>
                                    <span>Light</span>
                                    <small>Bright interface</small>
                                </button>

                                <button
                                    className={theme === "dark" ? "setting-theme selected" : "setting-theme"}
                                    onClick={function(){setTheme("dark")}}
                                >
                                    <span className="setting-theme-icon">☾</span>
                                    <span>Dark</span>
                                    <small>Dark interface</small>
                                </button>

                                <button
                                    className={theme === "system" ? "setting-theme selected" : "setting-theme"}
                                    onClick={function(){setTheme("system")}}
                                >
                                    <span className="setting-theme-icon">▣</span>
                                    <span>System</span>
                                    <small>Device preference</small>
                                </button>

                            </div>

                        </div>

                        }

                    </>

                }


                {!loading &&

                <div className="setting-save-area">

                    <div className="setting-save-info">
                        <span className="setting-save-dot"></span>
                        Your changes are ready to save
                    </div>

                    <button
                        className="setting-save"
                        onClick={saveChanges}
                        disabled={saving}
                    >
                        {saving ? "Saving..." : active === "password" ? "Update Password  →" : "Save Changes  →"}
                    </button>

                </div>

                }

            </div>

        </div>
    )

}

export default Setting