

function saveJobs(id) {
 return   fetch("http://localhost:5000/savedjob", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization":"Bearer " + localStorage.getItem("token")
            },
            body: JSON.stringify({savedid:id})
        })
        .then(function(response) {
            return response.json();
        })
       

}

export default saveJobs;