let button=document.getElementById("btn");
button.addEventListener("click" ,function(){
    let movie=document.getElementById("movie-name").value ;
    let url= "https://www.omdbapi.com/?i=tt3896198&apikey=72920a7d&t=" + movie;
    fetch(url)
    .then(Response=>Response.json())
    .then(data =>{
        document.getElementById("result").innerHTML= //template literals use
         `<h2> ${data.Title}</h2>
    <img src="${data.Poster}">
    <p> ${data.Year}</p>
    <p> ${data.Type}</p>`
    });
});