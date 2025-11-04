// src/pages/ProvinceDetail.jsx
import { useParams } from "react-router-dom";
import { provinceData } from "../data/provinces"; // This has cities + events

export default function ProvinceDetail() {
  const { provinceId } = useParams();
  const province = provinceData.find((p) => p.id === provinceId);

  if (!province) return <p>Province not found</p>;

  return (
    <div className="p-4">
      <h1 className="text-3xl font-bold">{province.name}</h1>
      <div className="grid grid-cols-2 gap-4 mt-4">
        {province.cities.map((city) => (
          <div key={city.id} className="bg-gray-800 p-4 rounded-lg">
            <h2 className="text-xl">{city.name}</h2>
            <ul>
              {city.events.map((event, i) => (
                <li key={i} className="text-sm">{event}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
