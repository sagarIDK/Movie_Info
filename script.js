let Movie = async (movie) =>{
    try{
       let response = await fetch(`https://www.omdbapi.com/?t=${movie}&apikey=50aba8fb`) 
       let data = await response.json();
    //    console.log(data)
       return data;
    }catch(err){
        console.error(err);
    }
}

//Variable packages 
 
const deatils = document.getElementsByClassName("movie-info");
const inputField = document.getElementsByTagName('input');
const poster = document.getElementById('poster')
const searchBtn = document.getElementById('searchBtn');``
const deleteBtn = document.getElementById('deleteBtn');


searchBtn.addEventListener("click" , () => {
        Movie(inputField[0].value).then((val ) => {
            
            //storing values in array format.
            arr = [val.Title ,val.Director,val.Runtime,val.Year,val.imdbRating];
            poster.src = val.Poster
            console.log(arr);
            count = 0;
            Array.from(deatils).forEach((val2) => {
                val2.innerHTML += arr[count];
                count++
            })

        });   
        searchBtn.setAttribute("disabled","")
})

// delete btn config.

deleteBtn.addEventListener("click" ,() => {
    // Clearing search bar.
    inputField[0].value = "";

    //Disabled search btn.
    searchBtn.removeAttribute("disabled");

    //Array of things.
     arr = ["Title : " ,"Director : ","Runtime : ","Year : ","imdbRating : "];

    let count = 0;
    Array.from(deatils).forEach((val3) => {   // paragraph come one by one.
                val3.textContent = "";
                val3.innerHTML += arr[count];
                count ++;
    })
})




