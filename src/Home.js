// eslint-disable-next-line
import React, { useEffect } from 'react';
import { useState } from 'react';
import axios from 'axios';
import './style.css';

function Home() {
    const [data, setData] = useState({
        celcius: 0,
        name: 'London',
        humidity: 20,
        speed: 2,
        Image: 'cloud.png'
    })
    const [name, setName] = useState('');
    const [error, setError] = useState('');
    
    const handleClick = () => {
        if(name !== ""){
        const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${name}&appid=d2821d7e202a6236317fca9417baa661&units=metric`;
        axios.get(apiUrl)
        .then(res => {
            let ImagePath = '';
            if(res.data.weather[0].main === 'Clouds'){
                ImagePath = '/cloud.png';
            }else if(res.data.weather[0].main === 'Clear'){
                ImagePath = '/clear.png';
            }else if(res.data.weather[0].main === 'Rain'){
                ImagePath = '/rain.png';
            }else if(res.data.weather[0].main === 'Drizzle'){
                ImagePath = '/drizzlz.png';
            }else if(res.data.weather[0].main === 'Mist'){
                ImagePath = '/mist.jpeg';
            }else{
                ImagePath = '/cloud.png';
            }
            console.log(res.data);
            setData({...data, celcius: res.data.main.temp, name: res.data.name, humidity: res.data.main.humidity, speed: res.data.wind.speed, Image: ImagePath}) 
            setError('');
        })
        .catch(err => {
            if(err.response.status === 404){
                setError('Invalid City Name');
            }else{
                setError('');
            }
            console.error(err);
        });

        }
    }

    return (
    <div className="container">
        <div className="weather">
            <div className="search">
                <input type="text" placeholder="Enter city name" onChange={(e) => setName(e.target.value)} />
                <button>
                    <img src="/search.png" onClick={handleClick} alt="" />
                </button> 
            </div>
            <div className="error">
                 <p>{error}</p>
            </div>
            <div className="winfo">
                <img src={data.Image} alt="" />
                <h1>{Math.round(data.celcius)}°C</h1>
                <h2>{data.name}</h2> 
                <div className="details">
                    <div className="col">
                        <img src="/humidity.png" alt="" />
                        <div className="humidity">
                            <p>{Math.round(data.humidity)}%</p>
                            <p>Humidity</p>
                        </div>
                    </div>
                    <div className="col">
                        <img src="/wind.png" alt="" />
                        <div className="wind">
                            <p>{Math.round(data.speed)} km/h</p>
                            <p>Wind</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
);
}

export default Home;
