import React from "react"
import { BrowserRouter,Routes,Route,Outlet} from "react-router-dom"

import Layout from "./Layout"
import Home from "./Home"


import Register from "./Register"
import Login from "./Login"

import CompanyProfile from "./CompanyProfile"
import Profile from "./Profile"

import PostJob from "./PostJob"
import FindJob from "./FindJob"
import ManageJobs from "./ManageJobs"
import AppliedJob from "./AppliedJob"

import HomeEmployer from "./HomeEmployer"
import PortFolio from "./PortFolio.jsx"

import FirstScreen from "./FirstScreen.jsx"


import ViewProfile from "./ViewProfile"
import SavedJob from "./SavedJob.jsx"

import SocialMedia from "./SocialMedia.jsx"
import ViewRequests from "./ViewRequests.jsx"

import LookProfile from "./LookProfile.jsx"
import Network from "./Network.jsx"

import Messages from "./Messages.jsx"
import Notifications from "./Notifications.jsx"


import Topbar from "./Topbar.jsx"
import Settings from "./Settings.jsx"
import Mysocial from "./Mysocial.jsx"
import Jobdetail from "./Jobdetail.jsx"

import PostDetails from "./PostDetails.jsx"

function App(){





  return(


<BrowserRouter>
<Routes>


<Route path="/register"
element={<Register/>}
/>

<Route path="/login"
element={<Login/>}
/>


<Route path="/"
element={<FirstScreen/>}
/>



<Route element={<Layout/>}>

<Route element={<Topbar/>}>



<Route path="/home"
element={<Home/>}
/>

<Route path="/companyprofile"
element={<CompanyProfile/>}
/>

<Route path="/profile"
element={<Profile/>}
/>

<Route path="/postjob"
element={<PostJob/>}
/>

<Route path="/findjobs"
element={<FindJob/>}
/>

<Route path="/managejobs"
element={<ManageJobs/>}
/>

<Route path="/appliedjob"
element={<AppliedJob/>}
/>

<Route path="/homeemployer"
element={<HomeEmployer/>}
/>

<Route path="/portfolio"
element={<PortFolio/>}
/>

<Route path="/viewprofile"
element={<ViewProfile/>}
/>

<Route path="/savedjob"
element={<SavedJob/>}
/>


<Route path="/socialmedia"
element={<SocialMedia/>}
/>

<Route path="/viewrequests/:id"
element={<ViewRequests/>}
/>

<Route path="/lookprofile/:id"
element={<LookProfile/>}
/>

<Route path="/network"
element={<Network/>}
/>

<Route path="/messages"
element={<Messages/>}
/>

<Route path="/notifications"
element={<Notifications/>}
/>

<Route path="/settings"
element={<Settings/>}
/>

<Route path="/mysocial"
element={<Mysocial/>}
/>

<Route path="/jobdetail/:id"
element={<Jobdetail/>}
/>

<Route path="/postdetails/:id"
element={<PostDetails/>}
/>



</Route>
</Route>

</Routes>
</BrowserRouter>

  )
}export default App;