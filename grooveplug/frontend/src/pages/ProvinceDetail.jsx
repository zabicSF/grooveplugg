// src/pages/ProvinceDetail.jsx
import { useParams } from "react-router-dom";
import { provinceData } from "../data/provinces";

export default function ProvinceDetail() {
  const { provinceId } = useParams();
  const province = provinceData.find((p) => p.id === provinceId);

  if (!province) return <p className="text-white p-4">Province not found</p>;

  return (
    <div className="p-6">
      <h1 className="text-4xl font-bold text-white mb-6">{province.name}</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {province.cities.map((city) => (
          <div key={city.id} className="bg-gray-800 p-4 rounded-lg">
            <h2 className="text-xl font-semibold text-yellow-400 mb-2">{city.name}</h2>
            <ul className="space-y-1">
              {city.events.map((event, i) => (
                <li
                  key={i}
                  className="text-white bg-gray-700 p-2 rounded hover:bg-yellow-500 hover:text-black cursor-pointer"
                >
                  {event}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
