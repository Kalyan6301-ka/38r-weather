
// function getWeather() {
//     console.log("function called");

// }


function getWeather(){
    let city=document.getElementById("city")
    showWeather(city.value);
}

async function showWeather(city) {
    const url = `https://open-weather13.p.rapidapi.com/city?city=${city}&lang=EN`;
    const options = {
        method: 'GET',
        headers: {
            'x-rapidapi-key': '03025c26b2mshe19c2806249e01bp1c9399jsnbaf126c50fd8',
            'x-rapidapi-host': 'open-weather13.p.rapidapi.com'
        }
    };

    try {
        const response = await fetch(url, options);
        if(!response){
            throw new Error("weather not supported")
        }
        const result = await response.json();
        
        getdata(result)
    } catch (error) {
        
        console.error(error);
    }

}
function getdata(result){
    
    let item=document.getElementById("main")
    item.innerHTML=
    `<p>city: ${result.name}</p>
    <p>temparature: ${result.main.temp}</p>
    `
    
   
}