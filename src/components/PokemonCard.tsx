import { useState, useEffect } from 'react';
import type { PokemonDetail } from '../types/pokemon'; 
import StatBar from './StarBar';

interface PokemonCardProps {
  name: string;
  isSelected: boolean;
  onSelect: (name: string) => void;
}

// Diccionario de colores por tipo 
const typeColors: Record<string, string> = {
  normal: 'bg-gray-400 text-white',
  fire: 'bg-red-500 text-white',
  water: 'bg-blue-500 text-white',
  electric: 'bg-yellow-400 text-black',
  grass: 'bg-green-500 text-white',
  ice: 'bg-cyan-300 text-black',
  fighting: 'bg-orange-600 text-white',
  poison: 'bg-purple-500 text-white',
  ground: 'bg-yellow-600 text-white',
  flying: 'bg-indigo-300 text-black',
  psychic: 'bg-pink-500 text-white',
  bug: 'bg-lime-500 text-black',
  rock: 'bg-stone-500 text-white',
  ghost: 'bg-violet-600 text-white',
  dragon: 'bg-indigo-600 text-white',
  dark: 'bg-gray-800 text-white',
  steel: 'bg-slate-500 text-white',
  fairy: 'bg-pink-300 text-black',
};

export default function PokemonCard({ name, isSelected, onSelect }: PokemonCardProps) {
  const [detail, setDetail] = useState<PokemonDetail | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchDetail = async () => {
      try {
        setLoading(true);
        const respuesta = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);
        const data: PokemonDetail = await respuesta.json();
        setDetail(data);
      } catch (error) {
        console.error("Error al cargar el detalle:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchDetail();
  }, [name]);

  if (loading) {
    return <div className="h-40 bg-gray-200 animate-pulse rounded-lg"></div>;
  }

  return (
    <div 
      onClick={() => onSelect(name)}
      className={`p-4 border rounded-lg cursor-pointer text-center transition-all ${
        isSelected ? 'bg-blue-50 border-blue-500 shadow-lg scale-105' : 'bg-white hover:bg-gray-50 hover:-translate-y-1'
      }`}
    >
      <h3 className="capitalize font-bold text-lg text-gray-800">{name}</h3>
      
      <img 
        src={detail?.sprites.front_default || ''} 
        alt={name} 
        className="w-24 h-24 mx-auto drop-shadow-md"
      />
      
      {/* 2. NUEVO: Mapeamos los tipos y les aplicamos el color del diccionario */}
      <div className="flex justify-center gap-2 mt-2 mb-2">
        {detail?.types.map((t) => {
          const typeName = t.type.name;
          // Si por alguna razón el tipo no está en el diccionario, usamos gris por defecto
          const colorClass = typeColors[typeName] || 'bg-gray-200 text-gray-700';
          
          return (
            <span 
              key={typeName} 
              className={`px-3 py-1 rounded-full text-xs font-bold capitalize shadow-sm ${colorClass}`}
            >
              {typeName}
            </span>
          );
        })}
      </div>

      {isSelected && (
        <div className="mt-4 pt-4 border-t border-gray-200 text-left w-full">
          <p className="font-bold mb-3 text-sm text-center text-gray-600">Estadísticas Base</p>
          {detail?.stats.map((s) => (
             <StatBar 
               key={s.stat.name} 
               name={s.stat.name} 
               value={s.base_stat} 
             />
          ))}
        </div>
      )}
    </div>
  );
}