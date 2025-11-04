// src/components/ProvinceCard.jsx
import { useNavigate } from "react-router-dom";

export default function ProvinceCard({ id, name, image }) {
  const navigate = useNavigate();
  return (
    <div
      onClick={() => navigate(`/province/${id}`)}
      className="cursor-pointer hover:scale-105 transition bg-gray-900 rounded-lg overflow-hidden"
    >
      <img src={image} alt={name} className="w-full h-40 object-cover" />
      <h2 className="text-lg font-bold text-center text-white py-2">{name}</h2>
    </div>
  );
}
