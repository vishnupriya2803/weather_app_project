const app = async () => {
    let city = document.getElementById('input').value;
    let name = document.getElementById('name')
    let temp = document.getElementById('temp')
    let deg = document.getElementById('deg')
    let decs = document.getElementById('desc')
    let p = document.getElementById('p')
    try {
        const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=matrick&APPID=700a9fd40af42e8e604a1ab9f0a013ce`)
        const data = await response.json();
        if (response) {
            name.innerText = data.name;
            temp.innerText = data.main.temp + "°F";
            decs.innerText = data.weather[0].main;
            p.innerText = "your location weather is :"
        }
        let weatherType = data.weather[0].main.toLowerCase();
        document.body.className = '';
        switch (weatherType) {
            case 'clear':
                document.body.classList.add('clear');
                break;
            case 'clouds':
                document.body.classList.add('clouds');
                break;
            case 'rain':
                document.body.classList.add('rain');
                break;
            case 'snow':
                document.body.classList.add('snow');
                break;
            case 'thunderstorm':
                document.body.classList.add('thunderstorm');
                break;
            default:
                document.body.classList.add('default-bg');
        }
    }
    catch (error) {
        alert("City not found");
    }
}