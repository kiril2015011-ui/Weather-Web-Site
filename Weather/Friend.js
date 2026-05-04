const API_KEY = "2d9bc5994d3c15c6ddb8a3ece97a7318";
let bull = false

function WeatherFetch(){
    const city_name = document.getElementById('input').value;
    let name = null
    const url =
    `https://api.openweathermap.org/data/2.5/weather?q=${city_name}&appid=${API_KEY}&units=metric`

    fetch(url)
        .then(response => response.json())
        .then(data => {
            city = data.name
            if (bull){
                document.querySelector('.card').innerHTML = ''
                document.querySelector('.card').remove()
                bull = false
                let div = document.createElement('div')
                div.className = 'card';
                div.style = 'display: flex; flex-direction: column; padding-top: 20px; border-radius: 20px; color: gray; justify-content: center; align-items: center; padding: 20px; width: 500px; height: 700px; background: rgba(210, 210, 210, 0.2);'

                console.log(data)

                bull = true

                div.innerHTML = `
                    <h1>${data.name}   ${data.sys.country}</h1>
                    <h1 style='font-size: 40px;'>${data.main.temp}°<span style='font-size: 30px;'>C</span></h1>
                    <h1>${data.weather[0].description}</h1>
                    <div style='display: flex; gap: 20px; color: brown;'>
                        <div style='display: flex; flex-direction: column; justify-content: center; text-align: center; width: 150px; height: 150px; background: rgba(210, 210, 210, 0.4); padding: 20px; border-radius: 20px;'>
                            <h1>Feels:</h1>
                            <h1>${data.main.feels_like}</h1>
                        </div>
                        <div style='display: flex; flex-direction: column; justify-content: center; text-align: center; width: 150px; height: 150px; background: rgba(210, 210, 210, 0.4); padding: 20px; border-radius: 20px;'>
                            <h1>Wind Speed:</h1>
                            <h1>${data.wind.speed}m/s</h1>
                        </div>
                    </div>
                    <div style='display: flex; gap: 20px; color: brown;'>
                        <div style='display: flex; flex-direction: column; justify-content: center; text-align: center; width: 150px; height: 150px; background: rgba(210, 210, 210, 0.4); padding: 20px; border-radius: 20px;'>
                            <h1>Wind Speed:</h1>
                            <h1>${data.main.humidity}%</h1>
                        </div>
                        <div style='display: flex; flex-direction: column; justify-content: center; text-align: center; width: 150px; height: 150px; background: rgba(210, 210, 210, 0.4); padding: 20px; border-radius: 20px;'>
                            <h1>Wind Speed:</h1>
                            <h1>${data.main.pressure}hPa</h1>
                        </div>
                    </div>
                `

                document.body.appendChild(div)
            } else {
                let div = document.createElement('div')
                div.className = 'card';
                div.style = 'display: flex; flex-direction: column; padding-top: 20px; border-radius: 20px; color: gray; justify-content: center; align-items: center; padding: 20px; width: 500px; height: 700px; background: rgba(210, 210, 210, 0.2);'

                console.log(data)

                bull = true

                div.innerHTML = `
                    <h1>${data.name}   ${data.sys.country}</h1>
                    <h1 style='font-size: 40px;'>${data.main.temp}°<span style='font-size: 30px;'>C</span></h1>
                    <h1>${data.weather[0].description}</h1>
                    <div style='display: flex; gap: 20px; color: brown;'>
                        <div style='display: flex; flex-direction: column; justify-content: center; text-align: center; width: 150px; height: 150px; background: rgba(210, 210, 210, 0.4); padding: 20px; border-radius: 20px;'>
                            <h1>Feels:</h1>
                            <h1>${data.main.feels_like}</h1>
                        </div>
                        <div style='display: flex; flex-direction: column; justify-content: center; text-align: center; width: 150px; height: 150px; background: rgba(210, 210, 210, 0.4); padding: 20px; border-radius: 20px;'>
                            <h1>Wind Speed:</h1>
                            <h1>${data.wind.speed}m/s</h1>
                        </div>
                    </div>
                    <div style='display: flex; gap: 20px; color: brown;'>
                        <div style='display: flex; flex-direction: column; justify-content: center; text-align: center; width: 150px; height: 150px; background: rgba(210, 210, 210, 0.4); padding: 20px; border-radius: 20px;'>
                            <h1>Wind Speed:</h1>
                            <h1>${data.main.humidity}%</h1>
                        </div>
                        <div style='display: flex; flex-direction: column; justify-content: center; text-align: center; width: 150px; height: 150px; background: rgba(210, 210, 210, 0.4); padding: 20px; border-radius: 20px;'>
                            <h1>Wind Speed:</h1>
                            <h1>${data.main.pressure}hPa</h1>
                        </div>
                    </div>
                `

                document.body.appendChild(div)
            }
        });
}

document.addEventListener('keydown', (ev) => {
    if (ev.key === "Enter"){
        WeatherFetch()
    }
})
