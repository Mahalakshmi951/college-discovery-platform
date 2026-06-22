type CollegeProps = {
  name: string;
  location: string;
  fees: string;
  rating: number;
  placements: string;
};

export default function CollegeCard({
  name,
  location,
  fees,
  rating,
  placements,
}: CollegeProps) {
  return (
    <div className="border rounded-lg p-4 shadow">
      <h2 className="text-xl font-bold">{name}</h2>

      <p>📍 {location}</p>

      <p>💰 {fees}</p>

      <p>⭐ {rating}</p>

      <p>🎯 Placements: {placements}</p>
    </div>
  );
}