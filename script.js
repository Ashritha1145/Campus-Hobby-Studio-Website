function addTalent(){

let name=document.getElementById("name").value;
let talent=document.getElementById("talent").value;
let link=document.getElementById("link").value;

if(name=="" || talent=="" || link==""){
alert("Please fill all fields");
return;
}

let list=document.getElementById("talentList");

let item=document.createElement("li");

item.innerHTML =
"<b>"+name+"</b> - "+talent+
" <a href='"+link+"' target='_blank'>View</a>";

list.appendChild(item);

document.getElementById("name").value="";
document.getElementById("talent").value="";
document.getElementById("link").value="";
}