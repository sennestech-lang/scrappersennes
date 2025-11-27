import React, { useState } from 'react';
import { SearchFilters } from '../types';
import { 
  Filter, MapPin, Briefcase, Users, DollarSign, Search as SearchIcon, 
  Database, Layers, Star, Globe, Mail, Phone, SlidersHorizontal, ChevronDown, ChevronUp 
} from 'lucide-react';

interface FilterPanelProps {
  filters: SearchFilters;
  setFilters: React.Dispatch<React.SetStateAction<SearchFilters>>;
  onSearch: () => void;
  isSearching: boolean;
}

export const FilterPanel: React.FC<FilterPanelProps> = ({ filters, setFilters, onSearch, isSearching }) => {
  const [showAdvanced, setShowAdvanced] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;
    
    setFilters(prev => ({ 
      ...prev, 
      [name]: type === 'checkbox' ? checked : value 
    }));
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl shadow-gray-200/50 border border-gray-100 p-8 mb-8 relative overflow-hidden">
      {/* Decorative Background Element */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-blue-50 rounded-full blur-3xl -mr-32 -mt-32 opacity-50 pointer-events-none"></div>

      <div className="flex items-center justify-between mb-8 relative z-10">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-blue-100 rounded-lg text-blue-600">
            <Filter className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-gray-900">Parâmetros de Busca</h2>
            <p className="text-sm text-gray-500">Defina o perfil do seu cliente ideal (ICP)</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 relative z-10 mb-6">
        {/* Main Search */}
        <div className="md:col-span-6">
          <label className="block text-sm font-semibold text-gray-700 mb-2">Palavras-chave / Nicho</label>
          <div className="relative group">
            <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5 group-focus-within:text-blue-500 transition-colors" />
            <input
              type="text"
              name="keywords"
              value={filters.keywords}
              onChange={handleChange}
              placeholder="Ex: Restaurantes, Clínicas, Advogados..."
              className="w-full pl-12 pr-4 py-3.5 rounded-xl border border-gray-200 bg-gray-50/50 focus:bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all font-medium"
            />
          </div>
        </div>

        {/* Location */}
        <div className="md:col-span-4">
          <label className="block text-sm font-semibold text-gray-700 mb-2">Localização Central</label>
          <div className="relative group">
            <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5 group-focus-within:text-blue-500 transition-colors" />
            <input
              type="text"
              name="location"
              value={filters.location}
              onChange={handleChange}
              placeholder="Cidade, Estado"
              className="w-full pl-12 pr-4 py-3.5 rounded-xl border border-gray-200 bg-gray-50/50 focus:bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all font-medium"
            />
          </div>
        </div>

        {/* Limit */}
        <div className="md:col-span-2">
          <label className="block text-sm font-semibold text-gray-700 mb-2">Limite</label>
          <select
            name="limit"
            value={filters.limit}
            onChange={handleChange}
            className="w-full px-4 py-3.5 rounded-xl border border-gray-200 bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all appearance-none font-medium"
          >
            <option value="50">50</option>
            <option value="500">500</option>
            <option value="1000">1k</option>
            <option value="5000">5k</option>
            <option value="10000">10k</option>
          </select>
        </div>
      </div>

      {/* Advanced Toggles */}
      <div className="relative z-10">
        <button 
          onClick={() => setShowAdvanced(!showAdvanced)}
          className="flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors mb-4"
        >
          <SlidersHorizontal className="w-4 h-4" />
          {showAdvanced ? 'Ocultar Filtros Avançados' : 'Mostrar Filtros Avançados'}
          {showAdvanced ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>

        {showAdvanced && (
          <div className="bg-gray-50/80 rounded-xl p-6 border border-gray-200 animate-in fade-in slide-in-from-top-2 duration-300">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              {/* Coluna 1: Qualidade do Dado */}
              <div className="space-y-4">
                <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider flex items-center gap-2">
                  <Database className="w-3 h-3" /> Dados Obrigatórios
                </h3>
                <div className="space-y-3">
                  <label className="flex items-center gap-3 cursor-pointer group">
                    <div className="relative flex items-center">
                      <input type="checkbox" name="mustHaveWebsite" checked={filters.mustHaveWebsite} onChange={handleChange} className="peer sr-only" />
                      <div className="w-9 h-5 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-blue-600"></div>
                    </div>
                    <span className="text-sm text-gray-700 group-hover:text-gray-900 flex items-center gap-2">
                      <Globe className="w-3.5 h-3.5 text-gray-400" /> Possui Site
                    </span>
                  </label>
                  <label className="flex items-center gap-3 cursor-pointer group">
                    <div className="relative flex items-center">
                      <input type="checkbox" name="mustHaveEmail" checked={filters.mustHaveEmail} onChange={handleChange} className="peer sr-only" />
                      <div className="w-9 h-5 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-blue-600"></div>
                    </div>
                    <span className="text-sm text-gray-700 group-hover:text-gray-900 flex items-center gap-2">
                      <Mail className="w-3.5 h-3.5 text-gray-400" /> Possui Email
                    </span>
                  </label>
                  <label className="flex items-center gap-3 cursor-pointer group">
                    <div className="relative flex items-center">
                      <input type="checkbox" name="mustHavePhone" checked={filters.mustHavePhone} onChange={handleChange} className="peer sr-only" />
                      <div className="w-9 h-5 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-blue-600"></div>
                    </div>
                    <span className="text-sm text-gray-700 group-hover:text-gray-900 flex items-center gap-2">
                      <Phone className="w-3.5 h-3.5 text-gray-400" /> Possui Telefone
                    </span>
                  </label>
                </div>
              </div>

              {/* Coluna 2: Geo & Reputação */}
              <div className="space-y-4">
                <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider flex items-center gap-2">
                  <MapPin className="w-3 h-3" /> Geo & Reputação
                </h3>
                
                <div>
                  <label className="text-sm text-gray-700 mb-1 block">Raio de Busca: <span className="font-bold text-blue-600">{filters.radius} km</span></label>
                  <input 
                    type="range" 
                    name="radius" 
                    min="1" 
                    max="100" 
                    value={filters.radius} 
                    onChange={handleChange}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                  />
                  <div className="flex justify-between text-[10px] text-gray-400 mt-1">
                    <span>1km</span>
                    <span>100km</span>
                  </div>
                </div>

                <div>
                  <label className="text-sm text-gray-700 mb-1 block flex items-center gap-1">
                    Avaliação Mínima <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                  </label>
                  <select 
                    name="minRating" 
                    value={filters.minRating} 
                    onChange={handleChange}
                    className="w-full px-3 py-2 rounded-lg border border-gray-200 bg-white text-sm focus:ring-2 focus:ring-blue-500/20 outline-none"
                  >
                    <option value="0">Qualquer Avaliação</option>
                    <option value="3">3.0+ Estrelas</option>
                    <option value="4">4.0+ Estrelas</option>
                    <option value="4.5">4.5+ Estrelas (Top Rated)</option>
                  </select>
                </div>
              </div>

              {/* Coluna 3: Empresa */}
              <div className="space-y-4">
                <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider flex items-center gap-2">
                  <Briefcase className="w-3 h-3" /> Filtros Corporativos
                </h3>
                
                <div className="grid grid-cols-2 gap-3">
                   <div>
                      <label className="text-xs text-gray-500 mb-1 block">Tamanho</label>
                      <select
                        name="employeeRange"
                        value={filters.employeeRange}
                        onChange={handleChange}
                        className="w-full px-3 py-2 rounded-lg border border-gray-200 bg-white text-sm focus:ring-2 focus:ring-blue-500/20 outline-none"
                      >
                        <option value="">Todos</option>
                        <option value="1-10">1-10</option>
                        <option value="11-50">11-50</option>
                        <option value="500+">500+</option>
                      </select>
                   </div>
                   <div>
                      <label className="text-xs text-gray-500 mb-1 block">Faturamento</label>
                      <select
                        name="revenueRange"
                        value={filters.revenueRange}
                        onChange={handleChange}
                        className="w-full px-3 py-2 rounded-lg border border-gray-200 bg-white text-sm focus:ring-2 focus:ring-blue-500/20 outline-none"
                      >
                        <option value="">Todos</option>
                        <option value="Até R$ 360k">Até 360k</option>
                        <option value="Acima de R$ 20M">20M+</option>
                      </select>
                   </div>
                </div>

                <div>
                  <label className="text-xs text-gray-500 mb-1 block">Ordenar Por</label>
                  <select
                    name="sortBy"
                    value={filters.sortBy}
                    onChange={handleChange}
                    className="w-full px-3 py-2 rounded-lg border border-gray-200 bg-white text-sm focus:ring-2 focus:ring-blue-500/20 outline-none"
                  >
                    <option value="relevance">Relevância (Padrão)</option>
                    <option value="rating">Melhor Avaliação</option>
                    <option value="reviews">Mais Avaliados</option>
                  </select>
                </div>
              </div>

            </div>
          </div>
        )}
      </div>

      <div className="mt-8 pt-6 border-t border-gray-100 flex justify-between items-center relative z-10">
        <div className="text-sm text-gray-500 flex items-center gap-2">
          <Layers className="w-4 h-4" />
          <span>Modo: <span className="font-semibold text-gray-900">Deep Web Crawling v2.1</span></span>
        </div>
        
        <button
          onClick={onSearch}
          disabled={isSearching || !filters.keywords}
          className={`
            flex items-center gap-3 px-8 py-4 rounded-xl font-bold text-white shadow-xl shadow-blue-600/20 transition-all transform
            ${isSearching || !filters.keywords 
              ? 'bg-gray-300 cursor-not-allowed shadow-none' 
              : 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:scale-[1.02] hover:shadow-blue-600/30 active:scale-95'}
          `}
        >
          {isSearching ? (
            <>
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Minerando Dados...
            </>
          ) : (
            <>
              <SearchIcon className="w-5 h-5" />
              INICIAR EXTRAÇÃO
            </>
          )}
        </button>
      </div>
    </div>
  );
};
