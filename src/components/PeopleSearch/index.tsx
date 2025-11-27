import React, { useState, useEffect } from 'react';
import { PeopleFilters } from './PeopleFilters';
import { PeopleTable } from './PeopleTable';
import { api } from '../../services/api';
import { Person, PeopleFilters as IPeopleFilters } from '../../types';
import { Search, Loader2 } from 'lucide-react';

export const PeopleSearch = () => {
  const [people, setPeople] = useState<Person[]>([]);
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState<IPeopleFilters>({
    q: '',
    jobTitles: [],
    company: '',
    location: ''
  });

  const handleSearch = async () => {
    setLoading(true);
    try {
      const data = await api.searchPeople(filters);
      setPeople(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  // Busca inicial
  useEffect(() => {
    handleSearch();
  }, []);

  return (
    <div className="flex flex-col h-[calc(100vh-4rem)] bg-gray-50">
      {/* Top Search Bar (Apollo Style) */}
      <div className="bg-white border-b border-gray-200 px-6 py-4 flex items-center gap-4 shadow-sm z-10">
        <div className="relative flex-1 max-w-3xl">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input 
            type="text" 
            value={filters.q}
            onChange={(e) => setFilters(prev => ({ ...prev, q: e.target.value }))}
            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
            placeholder="Pesquise por nome, cargo ou empresa e pressione Enter..." 
            className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none text-sm font-medium transition-all"
          />
        </div>
        <button 
          onClick={handleSearch}
          disabled={loading}
          className="px-6 py-3 bg-gray-900 text-white font-semibold rounded-xl hover:bg-gray-800 transition-colors flex items-center gap-2 disabled:opacity-70"
        >
          {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
          Buscar
        </button>
      </div>

      <div className="flex flex-1 overflow-hidden">
        <PeopleFilters 
          filters={filters} 
          setFilters={setFilters} 
          onSearch={handleSearch} 
        />
        
        <div className="flex-1 overflow-hidden flex flex-col relative">
          {loading && (
            <div className="absolute inset-0 bg-white/80 backdrop-blur-sm z-20 flex items-center justify-center flex-col">
              <Loader2 className="w-10 h-10 text-blue-600 animate-spin mb-4" />
              <p className="text-gray-600 font-medium">Buscando perfis na base global...</p>
            </div>
          )}
          <PeopleTable people={people} />
        </div>
      </div>
    </div>
  );
};
