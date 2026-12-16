//alert("hello from js");
var users =[
    {
        "name":"John Doe",
        "gender":"Male",
        "image": "john.png"
    },
    {
         "name":"Jane Doe",
        "gender":"Female",
        "image": "jane.png"
    }
]


var curid=0;
function toggleUser(){
    curid = 1-curid;

    var userName= document.getElementById("user-name");
    var userGender= document.getElementById("user-gender");
    var userImage=document.getElementById("user-image");

    userName.innerHTML= users[curid].name;
    userGender.innerHTML= users[curid].gender;
    userImage.src= users[curid].image;
}

function randomUser(){
    fetch("https://randomuser.me/api/")
        .then(function(res){
            return res.json();
        })
       .then(function(data){
            var userName= document.getElementById("user-name");
            var userGender= document.getElementById("user-gender");
            var userImage=document.getElementById("user-image");

            userName.innerHTML= data.results[0].name.first + " "+ data.results[0].name.last;
            userGender.innerHTML= data.results[0].gender;
            userImage.src= data.results[0].picture.large;

        })

        .catch(function(err){
            console.log("error occurred:"+err);
        })
}