import React from 'react';
import { Search, MapPin, Briefcase, Building2, ChevronDown } from 'lucide-react';
import { PeopleFilters as IPeopleFilters } from '../../types';

interface PeopleFiltersProps {
  filters: IPeopleFilters;
  setFilters: React.Dispatch<React.SetStateAction<IPeopleFilters>>;
  onSearch: () => void;
}

export const PeopleFilters: React.FC<PeopleFiltersProps> = ({ filters, setFilters, onSearch }) => {
  
  const handleJobToggle = (job: string) => {
    setFilters(prev => {
      const exists = prev.jobTitles.includes(job);
      return {
        ...prev,
        jobTitles: exists 
          ? prev.jobTitles.filter(j => j !== job)
          : [...prev.jobTitles, job]
      };
    });
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFilters(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <div className="w-72 flex-shrink-0 bg-white border-r border-gray-200 h-full overflow-y-auto p-5 hidden lg:block">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider">Filtros de Pessoas</h3>
      </div>
      
      {/* Job Titles */}
      <div className="mb-8">
        <div className="flex items-center gap-2 text-sm font-bold text-gray-800 mb-3">
          <Briefcase className="w-4 h-4 text-blue-600" /> Cargos
        </div>
        <div className="space-y-2">
          {['CEO', 'Founder', 'Diretor', 'Gerente', 'Sócio', 'Coordenador'].map((job) => (
            <label key={job} className="flex items-center gap-3 text-sm text-gray-600 hover:bg-blue-50 p-2 rounded-lg cursor-pointer transition-colors">
              <input 
                type="checkbox" 
                checked={filters.jobTitles.includes(job)}
                onChange={() => handleJobToggle(job)}
                className="rounded border-gray-300 text-blue-600 focus:ring-blue-500 w-4 h-4" 
              />
              {job}
            </label>
          ))}
        </div>
      </div>

      {/* Location */}
      <div className="mb-8">
        <div className="flex items-center gap-2 text-sm font-bold text-gray-800 mb-3">
          <MapPin className="w-4 h-4 text-blue-600" /> Localização
        </div>
        <input 
          type="text"
          name="location"
          value={filters.location}
          onChange={handleInputChange}
          placeholder="Ex: São Paulo, SP" 
          className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all"
        />
      </div>

      {/* Company */}
      <div className="mb-8">
        <div className="flex items-center gap-2 text-sm font-bold text-gray-800 mb-3">
          <Building2 className="w-4 h-4 text-blue-600" /> Empresa
        </div>
        <input 
           type="text"
           name="company"
           value={filters.company}
           onChange={handleInputChange}
           placeholder="Ex: Nubank, Google..." 
           className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all"
         />
      </div>
      
      <div className="pt-4 border-t border-gray-100">
        <button 
          onClick={onSearch}
          className="w-full py-3 bg-blue-600 text-white text-sm font-bold rounded-xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/20 active:scale-95"
        >
          Aplicar Filtros
        </button>
      </div>
    </div>
  );
};
