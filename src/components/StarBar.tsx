interface StatBarProps {
  name: string;
  value: number;
}

export default function StatBar({ name, value }: StatBarProps) {
  const percentage = Math.min((value / 255) * 100, 100); 

  const getBarColor = (statName: string) => {
    switch (statName) {
      case 'hp': return 'bg-green-500';
      case 'attack': return 'bg-red-500';
      case 'defense': return 'bg-blue-500';
      case 'speed': return 'bg-yellow-400';
      default: return 'bg-purple-500'; 
    }
  };

  return (
    <div className="mb-2">
      {/* El nombre de la stat y su valor numérico */}
      <div className="flex justify-between text-xs mb-1">
        <span className="capitalize font-semibold text-gray-700">
          {name.replace('-', ' ')}
        </span>
        <span className="font-bold text-gray-900">{value}</span>
      </div>
      
      {/* Parte visual de la barra */}
      <div className="w-full bg-gray-200 rounded-full h-2.5 overflow-hidden">
        <div 
          className={`h-2.5 rounded-full ${getBarColor(name)} transition-all duration-500 ease-out`}
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
    </div>
  );
}