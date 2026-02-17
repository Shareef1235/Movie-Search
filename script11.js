class MovieSearchApp {

constructor(){

this.API_URL = "https://api.tvmaze.com/search/shows?q=";

this.searchInput = document.getElementById("searchInput");
this.searchBtn = document.getElementById("searchBtn");
this.moviesGrid = document.getElementById("moviesGrid");
this.loading = document.getElementById("loading");
this.errorMsg = document.getElementById("errorMsg");
this.searchStats = document.getElementById("searchStats");
this.resultsCount = document.getElementById("resultsCount");

this.init();

}

init(){

this.searchBtn.addEventListener("click",()=>this.searchMovies());

this.searchInput.addEventListener("keypress",(e)=>{
if(e.key==="Enter") this.searchMovies();
});

}

async searchMovies(){

let query = this.searchInput.value.trim();

if(!query) return;

this.loading.classList.remove("hidden");
this.moviesGrid.classList.add("hidden");
this.errorMsg.classList.add("hidden");

try{

let response = await fetch(this.API_URL + encodeURIComponent(query));

let data = await response.json();

this.loading.classList.add("hidden");

if(data.length>0){

this.displayMovies(data);

}else{

this.showError("No movies found");

}

}catch(e){

this.showError("Network Error");

}

}

displayMovies(movies){

this.resultsCount.innerText = movies.length;
this.searchStats.classList.remove("hidden");

this.moviesGrid.innerHTML = movies.map(item=>{

let show = item.show;

let poster = show.image ? show.image.medium :
"https://via.placeholder.com/300x400?text=No+Image";

return `

<div class="movie-card">
<img src="${poster}" class="movie-poster">
<div class="movie-info">
<div class="movie-title">${show.name}</div>
<div>${show.premiered || "Unknown"}</div>
</div>
</div>

`;

}).join("");

this.moviesGrid.classList.remove("hidden");

}

showError(msg){

this.errorMsg.innerHTML = `
<h3>${msg}</h3>
<p>Try: Avengers, Batman, Friends, Naruto</p>
`;

this.errorMsg.classList.remove("hidden");

}

}

new MovieSearchApp();
