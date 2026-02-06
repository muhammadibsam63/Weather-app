function getCityName() {
    let userCity = document.getElementById("enterCity").value;

    fetch(`https://api.weatherapi.com/v1/current.json?key=dd6b17b236a74b5db7882801262601&q=${userCity}`).then(function (res) {

        return res.json()

    }).then(function (response) {

        console.log(response);

        document.getElementById("output").innerHTML = `
            <div class="result show">

                <div class="image">

                        <img src="https:${response.current.condition.icon}" alt="weather icon">
                    
                    <h1>
                       ${response.current.temp_c}
                       <sup>°C</sup>
                    </h1>
            
                    <div class="weatherDetail">
                        <p>${response.current.temp_f}°F</p>
                        <p>Humidity: ${response.current.humidity}%</p>
                        <p>Wind: ${response.current.wind_kph}km/h</p>
                    </div>

                </div>
        
                <h2>
                    ${response.location.name}
                    <span>${response.location.region} / ${response.location.country}</span>
                </h2>
                <br>

                <h5>${response.current.condition.text}</h5>
                <h5>Latitude: <b>${response.location.lat}</b></h5>
                <h5>Longitude: <b>${response.location.lon}</b></h5>
        
            </div>`


    })
        .catch(error => {
            alert("Something went wrong");
            console.log(error);
        });
}
