

import React from "react";

const WeatherCard = ({ weather }) => {
    const { name, id, cod } = weather || {};

    return (
        <div className="max-w-xs mx-auto mt-8 bg-gradient-to-br from-blue-500 to-indigo-600 text-white rounded-xl shadow-lg p-5 text-center">
            <h2 className="text-2xl font-bold mb-3">Weather Info</h2>
            <div className="space-y-2 text-lg">
                <p className="bg-white/10 py-2 rounded-md">🆔 ID: {id}</p>
                <p className="bg-white/10 py-2 rounded-md">📄 Code: {cod}</p>
                <p className="bg-white/10 py-2 rounded-md">📍 Name: {name}</p>
            </div>
        </div>
    );
};

export default WeatherCard;
