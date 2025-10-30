
import { useDispatch, useSelector } from 'react-redux';
import wetherimg from "../../assets/weather-banner.png"
import WeatherCard from './WeatherCard';
import { useState } from 'react';
import { clearWeatherData, fetchweatherData } from '../../redux/features/weatherSlice';

const Weather = () => {
    const { weatherdata, loading, error } = useSelector((state) => state.weather)
    const dispatch = useDispatch()
    console.log(weatherdata);

    const [city, setCity] = useState('')

    const handelFetchWeather = (e) => {
        e.preventDefault()
        dispatch(fetchweatherData(city))
    }
    return (
        <div className='bg-blue-300'>
            <div className='px-6 py-2 container mx-auto min-h-screen'>
                <h1>wether Dashboard</h1>
                <div className='w-full flex justify-center'>
                    <p className='bg-red-500 text-center my-6 inline-block px-2 text-white'>fetch weather data from cities using redux toolkit and and redux thunk</p>
                </div>
                <div className=' w-full flex justify-center'>
                    <img src={wetherimg} alt="wether img " />
                </div>
                {/* search weather  */}
                <form onSubmit={handelFetchWeather} action="my-6 flex flex-center gap-2 md:gap-4">
                    <input value={city} onChange={(e) => setCity(e.target.value)} type="text" placeholder='Enter city name' className='p-2 border rounded' />
                    <button type='submit' className='px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 '>Search weather</button>
                    <button onClick={() => dispatch(clearWeatherData())} type='button' className='px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600'>clear</button>
                </form>

                {/* weather card with loading and error  */}
                {loading && <p className='text-center text-blue-50'>Loading......</p>}
                {error && <p className='text-center text-red-500'>{error}</p>}

                <div className='flex gap-5'>
                    {
                        weatherdata.map((weather, index) => (
                            <WeatherCard key={index} weather={weather}></WeatherCard>
                        ))
                    }
                </div>
            </div>


        </div>
    );
};

export default Weather;