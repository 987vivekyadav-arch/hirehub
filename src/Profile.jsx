import React,{useEffect} from "react";
import { useNavigate } from "react-router-dom";
import "./Profile.css";

function Profile() {

const[active,setActive]=React.useState("details");
const navigate=useNavigate()
// Personal Details
const[name,setName]=React.useState("");
const[date,setDate]=React.useState("");
const[email,setEmail]=React.useState("");
const[phone,setPhone]=React.useState("");
const[location,setLocation]=React.useState("");
const[gender,setGender]=React.useState("");

const[cover,setCover]=React.useState(null);
const[photo,setPhoto]=React.useState(null);
const[coverUrl,setCoverUrl]=React.useState("");
const[photoUrl,setPhotoUrl]=React.useState("");

// Professional Info
const[job,setJob]=React.useState("");
const[exper,setExper]=React.useState("");
const[current,setCurrent]=React.useState("");
const[salary,setSalary]=React.useState("");
const[expected,setExpected]=React.useState("");
const[type,setType]=React.useState("");
const[notice,setNotice]=React.useState("");
const[mode,setMode]=React.useState("");

// Skills
const[skills,setSkills]=React.useState([]);
const[skill,setSkill]=React.useState("");

// Education
const[degree,setDegree]=React.useState("");
const[field,setField]=React.useState("");
const[college,setCollege]=React.useState("");
const[passingYear,setPassingYear]=React.useState("");
const[grade,setGrade]=React.useState("");

// Work Experience
const[workjob,setWorkJob]=React.useState("");
const[workcompany,setWorkCompany]=React.useState("");
const[worklocation,setWorkLocation]=React.useState("");
const[workfrom,setWorkFrom]=React.useState("");
const[workto,setWorkTo]=React.useState("");
const[workdescription,setWorkDescription]=React.useState("");
const[workexperiences,setWorkExperiences]=React.useState([]);


// GET PROFILE
React.useEffect(function(){

fetch("https://hirehub-wvfe.onrender.com/profile",{
method:"GET",
headers:{
authorization:"Bearer "+localStorage.getItem("token")
}
})
.then(function(response){
return response.json();
})
.then(function(data){

setName(data.name || "");
setDate(data.date || "");
setEmail(data.email || "");
setPhone(data.phone || "");
setLocation(data.location || "");
setGender(data.gender || "");

setJob(data.job || "");
setExper(data.exper || "");
setCurrent(data.current || "");
setSalary(data.salary || "");
setExpected(data.expected || "");
setType(data.type || "");
setNotice(data.notice || "");
setMode(data.mode || "");

setSkills(data.skills || []);

setDegree(data.degree || "");
setField(data.field || "");
setCollege(data.college || "");
setPassingYear(data.passingYear || "");
setGrade(data.grade || "");

setWorkExperiences(data.workexperiences || []);

setCoverUrl(data.cover
    ? data.cover.startsWith("http")
        ? data.cover
        : "https://hirehub-wvfe.onrender.com/uploads/"+data.cover
    : "");

setPhotoUrl(data.photo
    ? data.photo.startsWith("http")
        ? data.photo
        : "https://hirehub-wvfe.onrender.com/uploads/"+data.photo
    : "");

})
.catch(function(error){
console.log(error);
});

},[]);


// SAVE PROFILE
function saveProfile(){

const formData=new FormData();

// Personal Details
formData.append("name",name);
formData.append("date",date);
formData.append("email",email);
formData.append("phone",phone);
formData.append("location",location);
formData.append("gender",gender);

if(cover){
formData.append("cover",cover);
}

if(photo){
formData.append("photo",photo);
}

// Professional Info
formData.append("job",job);
formData.append("exper",exper);
formData.append("current",current);
formData.append("salary",salary);
formData.append("expected",expected);
formData.append("type",type);
formData.append("notice",notice);
formData.append("mode",mode);

// Skills
formData.append("skills",JSON.stringify(skills));

// Education
formData.append("degree",degree);
formData.append("field",field);
formData.append("college",college);
formData.append("passingYear",passingYear);
formData.append("grade",grade);

// Work Experience
formData.append("workexperiences",JSON.stringify(workexperiences));


fetch("https://hirehub-wvfe.onrender.com/profile",{
method:"POST",
headers:{
authorization:"Bearer "+localStorage.getItem("token")
},
body:formData
})
.then(function(response){
return response.json();
})
.then(function(data){
console.log(data);
navigate("/viewprofile")
});

}


return(

<div className="profile-page">

{/* PAGE HEADER */}

<div className="profile-heading">

<div>
<h2>Candidate Profile</h2>
<p>Manage your professional profile, resume, skills and career information.</p>
</div>

<button className="profile-save" onClick={saveProfile}>
Save Changes
</button>

</div>


{/* COVER */}

<div className="profile-cover">

{coverUrl &&
<img src={coverUrl} className="profile-cover-image" />
}

<label className="cover-change">
Change Cover
<input
type="file"
accept="image/*"
onChange={function(e){
setCover(e.target.files[0]);
setCoverUrl(URL.createObjectURL(e.target.files[0]));
}}
/>
</label>

</div>


{/* PROFILE INFORMATION */}

<div className="profile-identity">

<div className="profile-photo-box">

{photoUrl ?
<img src={photoUrl} className="profile-photo" />
:
<div className="profile-photo-placeholder">
{ name ? name.charAt(0).toUpperCase() : "P" }
</div>
}

<label className="photo-change">
+
<input
type="file"
accept="image/*"
onChange={function(e){
setPhoto(e.target.files[0]);
setPhotoUrl(URL.createObjectURL(e.target.files[0]));
}}
/>
</label>

</div>

<div className="profile-identity-info">
<h2>{name || "Your Name"}</h2>
<p>{job || "Add your job title"}</p>
<span>{exper || "Experience not added"}</span>
<span> • {location || "Location not added"}</span>
</div>

<div className="profile-status">
● Active
</div>

</div>


{/* PROFILE TABS */}

<div className="profile-tabs">

<button className={active==="details" ? "profile-tab active" : "profile-tab"}
onClick={function(){setActive("details");}}>
Personal Details
</button>

<button className={active==="info" ? "profile-tab active" : "profile-tab"}
onClick={function(){setActive("info");}}>
Professional Info
</button>

<button className={active==="skills" ? "profile-tab active" : "profile-tab"}
onClick={function(){setActive("skills");}}>
Skills
</button>

<button className={active==="education" ? "profile-tab active" : "profile-tab"}
onClick={function(){setActive("education");}}>
Education
</button>

<button className={active==="experience" ? "profile-tab active" : "profile-tab"}
onClick={function(){setActive("experience");}}>
Work Experience
</button>

<button className={active==="experience" ? "profile-tab active" : "profile-tab"}
onClick={function(){navigate("/portfolio");}}>
Add Portfolio
</button>

</div>


{/* PERSONAL DETAILS */}

{active==="details" &&

<div className="profile-grid">

<div className="profile-card">
<h3>Basic Information</h3>

<div className="profile-form-grid">

<div className="profile-field">
<label>Full Name</label>
<input value={name} onChange={function(e){setName(e.target.value);}} placeholder="Your full name"/>
</div>

<div className="profile-field">
<label>Date of Birth</label>
<input type="date" value={date} onChange={function(e){setDate(e.target.value);}}/>
</div>

<div className="profile-field">
<label>Email Address</label>
<input value={email} onChange={function(e){setEmail(e.target.value);}} placeholder="Email address"/>
</div>

<div className="profile-field">
<label>Phone Number</label>
<input value={phone} onChange={function(e){setPhone(e.target.value);}} placeholder="Phone number"/>
</div>

<div className="profile-field">
<label>Current Location</label>
<input value={location} onChange={function(e){setLocation(e.target.value);}} placeholder="City, State, Country"/>
</div>

<div className="profile-field">
<label>Gender</label>
<select value={gender} onChange={function(e){setGender(e.target.value);}}>
<option value="">Select Gender</option>
<option value="male">Male</option>
<option value="female">Female</option>
<option value="others">Others</option>
</select>
</div>

</div>
</div>


<div className="profile-card profile-photo-card">
<h3>Profile Photo</h3>

{photoUrl &&
<img src={photoUrl} className="profile-card-photo"/>
}

<label className="profile-upload-button">
Change Photo
<input type="file" accept="image/*" onChange={function(e){
setPhoto(e.target.files[0]);
setPhotoUrl(URL.createObjectURL(e.target.files[0]));
}}/>
</label>

<p>Recommended: 400 × 400 px (JPG, PNG)</p>
</div>

</div>

}


{/* PROFESSIONAL INFO */}

{active==="info" &&

<div className="profile-grid">

<div className="profile-card">
<h3>Career Information</h3>

<div className="profile-form-grid">

<div className="profile-field">
<label>Current Job Title</label>
<input value={job} onChange={function(e){setJob(e.target.value);}} placeholder="Job title"/>
</div>

<div className="profile-field">
<label>Experience</label>
<select value={exper} onChange={function(e){setExper(e.target.value);}}>
<option value="">Select Experience</option>
<option value="Fresher">Fresher</option>
<option value="0-1 Year">0-1 Year</option>
<option value="1-2 Years">1-2 Years</option>
<option value="2-5 Years">2-5 Years</option>
<option value="5+ Years">5+ Years</option>
</select>
</div>

<div className="profile-field">
<label>Current Company</label>
<input value={current} onChange={function(e){setCurrent(e.target.value);}} placeholder="Company name"/>
</div>

<div className="profile-field">
<label>Current Salary (Per Year)</label>
<input value={salary} onChange={function(e){setSalary(e.target.value);}} placeholder="Current salary"/>
</div>

<div className="profile-field">
<label>Expected Salary (Per Year)</label>
<input value={expected} onChange={function(e){setExpected(e.target.value);}} placeholder="Expected salary"/>
</div>

<div className="profile-field">
<label>Employment Type</label>
<select value={type} onChange={function(e){setType(e.target.value);}}>
<option value="">Select Type</option>
<option value="Full Time">Full Time</option>
<option value="Part Time">Part Time</option>
<option value="Internship">Internship</option>
<option value="Freelance">Freelance</option>
</select>
</div>

<div className="profile-field">
<label>Notice Period</label>
<select value={notice} onChange={function(e){setNotice(e.target.value);}}>
<option value="">Select Notice Period</option>
<option value="Immediate">Immediate</option>
<option value="15 Days">15 Days</option>
<option value="30 Days">30 Days</option>
<option value="60 Days">60 Days</option>
<option value="90 Days">90 Days</option>
</select>
</div>

<div className="profile-field">
<label>Preferred Work Mode</label>
<select value={mode} onChange={function(e){setMode(e.target.value);}}>
<option value="">Select Work Mode</option>
<option value="On-site">On-site</option>
<option value="Remote">Remote</option>
<option value="Hybrid">Hybrid</option>
</select>
</div>

</div>
</div>


<div className="profile-card">
<h3>Career Summary</h3>
<p className="profile-summary">
{job ? "Your current job title is "+job+"." : "Add your professional information to build your career summary."}
{exper ? " Your experience level is "+exper+"." : ""}
</p>
</div>

</div>

}


{/* SKILLS */}

{active==="skills" &&

<div className="profile-grid">

<div className="profile-card">
<h3>Add Skill</h3>

<div className="profile-add-row">
<input
placeholder="Enter skill (e.g. React, Node.js)"
value={skill}
onChange={function(e){setSkill(e.target.value);}}
/>

<button className="profile-purple-button" onClick={function(){

if(skill.trim()!==""){
setSkills([...skills,skill.trim()]);
setSkill("");
}

}}>
Add
</button>
</div>

<h3 className="profile-subheading">Your Skills ({skills.length})</h3>

<div className="profile-skill-list">

{skills.map(function(item,index){
return(
<div className="profile-skill-tag" key={index}>
{item}

<button onClick={function(){
setSkills(skills.filter(function(value,i){
return i!==index;
}));
}}>×</button>

</div>
);
})}

</div>
</div>


<div className="profile-card">
<h3>Skill Proficiency</h3>

{skills.map(function(item,index){
return(
<div className="profile-proficiency" key={index}>
<div>
<span>{item}</span>
<span>80%</span>
</div>
<div className="profile-progress">
<div></div>
</div>
</div>
);
})}

</div>

</div>

}


{/* EDUCATION */}

{active==="education" &&

<div className="profile-card">

<h3>Add Education</h3>

<div className="profile-form-grid">

<div className="profile-field">
<label>Degree / Qualification</label>
<input value={degree} onChange={function(e){setDegree(e.target.value);}} placeholder="e.g. B.Tech, BCA"/>
</div>

<div className="profile-field">
<label>Field of Study</label>
<input value={field} onChange={function(e){setField(e.target.value);}} placeholder="e.g. Computer Science"/>
</div>

<div className="profile-field">
<label>College / University</label>
<input value={college} onChange={function(e){setCollege(e.target.value);}} placeholder="College name"/>
</div>

<div className="profile-field">
<label>Passing Year</label>
<input type="number" value={passingYear} onChange={function(e){setPassingYear(e.target.value);}} placeholder="2023"/>
</div>

<div className="profile-field">
<label>Grade / Percentage</label>
<input value={grade} onChange={function(e){setGrade(e.target.value);}} placeholder="e.g. 78%"/>
</div>

</div>

</div>

}


{/* WORK EXPERIENCE */}

{active==="experience" &&

<div className="profile-grid">

<div className="profile-card">
<h3>Add Work Experience</h3>

<div className="profile-form-grid">

<div className="profile-field">
<label>Job Title</label>
<input value={workjob} onChange={function(e){setWorkJob(e.target.value);}} placeholder="Job title"/>
</div>

<div className="profile-field">
<label>Company Name</label>
<input value={workcompany} onChange={function(e){setWorkCompany(e.target.value);}} placeholder="Company name"/>
</div>

<div className="profile-field">
<label>Location</label>
<input value={worklocation} onChange={function(e){setWorkLocation(e.target.value);}} placeholder="City, Country"/>
</div>

<div className="profile-field">
<label>From</label>
<input type="month" value={workfrom} onChange={function(e){setWorkFrom(e.target.value);}}/>
</div>

<div className="profile-field">
<label>To</label>
<input type="month" value={workto} onChange={function(e){setWorkTo(e.target.value);}}/>
</div>

</div>

<div className="profile-field profile-description">
<label>Work Description</label>
<textarea value={workdescription} onChange={function(e){setWorkDescription(e.target.value);}} placeholder="Describe your work and responsibilities..."/>
</div>

<button className="profile-purple-button profile-add-experience" onClick={function(){

if(workjob!=="" && workcompany!==""){

setWorkExperiences([...workexperiences,{
job:workjob,
company:workcompany,
location:worklocation,
from:workfrom,
to:workto,
description:workdescription
}]);

setWorkJob("");
setWorkCompany("");
setWorkLocation("");
setWorkFrom("");
setWorkTo("");
setWorkDescription("");

}

}}>
+ Add Experience
</button>

</div>


<div className="profile-card">
<h3>Work Experience ({workexperiences.length})</h3>

{workexperiences.map(function(item,index){
return(
<div className="profile-experience-item" key={index}>

<div className="profile-experience-icon">✦</div>

<div className="profile-experience-info">
<h4>{item.job}</h4>
<p>{item.company}</p>
<span>{item.location}</span>
<span>{item.from} - {item.to || "Present"}</span>
<p>{item.description}</p>
</div>

<button className="profile-remove" onClick={function(){
setWorkExperiences(workexperiences.filter(function(value,i){
return i!==index;
}));
}}>
×
</button>

</div>
);
})}

</div>

</div>

}

</div>

);

}

export default Profile;