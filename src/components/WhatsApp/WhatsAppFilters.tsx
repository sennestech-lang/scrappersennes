import React from 'react';
import { Search, MapPin, Smartphone, Hash, Database } from 'lucide-react';
import { WhatsAppFilters as IWhatsAppFilters } from '../../types';

interface WhatsAppFiltersProps {
  filters: IWhatsAppFilters;
  setFilters: React.Dispatch<React.SetStateAction<IWhatsAppFilters>>;
  onSearch: () => void;
  loading: boolean;
}

export const WhatsAppFilters: React.FC<WhatsAppFiltersProps> = ({ filters, setFilters, onSearch, loading }) => {
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;
    
    setFilters(prev => ({ 
      ...prev, 
      [name]: type === 'checkbox' ? checked : value 
    }));
  };

  return (
    <div className="w-80 flex-shrink-0 bg-white border-r border-gray-200 h-full overflow-y-auto p-6 hidden lg:block">
      <div className="flex items-center justify-between mb-8">
        <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider">Filtros de Captação</h3>
      </div>
      
      {/* Nicho */}
      <div className="mb-6">
        <label className="flex items-center gap-2 text-sm font-bold text-gray-800 mb-2">
          <Search className="w-4 h-4 text-green-600" /> Nicho / Palavra-chave
        </label>
        <input 
          type="text"
          name="niche"
          value={filters.niche}
          onChange={handleChange}
          placeholder="Ex: Estética, Imobiliária..." 
          className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500/20 focus:border-green-500 outline-none transition-all"
        />
      </div>

      {/* Localização */}
      <div className="mb-6">
        <label className="flex items-center gap-2 text-sm font-bold text-gray-800 mb-2">
          <MapPin className="w-4 h-4 text-green-600" /> Cidade Alvo
        </label>
        <input 
          type="text"
          name="location"
          value={filters.location}
          onChange={handleChange}
          placeholder="Ex: Rio de Janeiro" 
          className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500/20 focus:border-green-500 outline-none transition-all"
        />
      </div>

      {/* DDD */}
      <div className="mb-6">
        <label className="flex items-center gap-2 text-sm font-bold text-gray-800 mb-2">
          <Hash className="w-4 h-4 text-green-600" /> DDD Específico
        </label>
        <input 
          type="text"
          name="targetDDD"
          value={filters.targetDDD}
          onChange={handleChange}
          maxLength={2}
          placeholder="Ex: 11" 
          className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500/20 focus:border-green-500 outline-none transition-all"
        />
        <p className="text-[10px] text-gray-400 mt-1">Deixe vazio para todos os DDDs</p>
      </div>

      {/* Limite */}
      <div className="mb-6">
        <label className="flex items-center gap-2 text-sm font-bold text-gray-800 mb-2">
          <Database className="w-4 h-4 text-green-600" /> Quantidade
        </label>
        <select
          name="limit"
          value={filters.limit}
          onChange={handleChange}
          className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500/20 focus:border-green-500 outline-none transition-all"
        >
          <option value="50">50 (Teste)</option>
          <option value="500">500 Contatos</option>
          <option value="1000">1.000 Contatos</option>
          <option value="3000">3.000 Contatos</option>
          <option value="5000">5.000 Contatos (Máx)</option>
        </select>
      </div>

      {/* Mobile Only Checkbox */}
      <div className="mb-8 p-3 bg-green-50 rounded-lg border border-green-100">
        <label className="flex items-center gap-3 cursor-pointer">
          <input 
            type="checkbox" 
            name="onlyMobile"
            checked={filters.onlyMobile}
            onChange={handleChange}
            className="rounded border-green-300 text-green-600 focus:ring-green-500 w-4 h-4" 
          />
          <span className="text-sm font-medium text-gray-700 flex items-center gap-2">
            <Smartphone className="w-4 h-4 text-green-600" /> Apenas Celulares
          </span>
        </label>
      </div>
      
      <div className="pt-4 border-t border-gray-100">
        <button 
          onClick={onSearch}
          disabled={loading || !filters.niche}
          className={`w-full py-3 text-white text-sm font-bold rounded-xl shadow-lg transition-all active:scale-95 ${
            loading || !filters.niche 
              ? 'bg-gray-300 cursor-not-allowed shadow-none' 
              : 'bg-green-600 hover:bg-green-700 shadow-green-600/20'
          }`}
        >
          {loading ? 'Minerando...' : 'Buscar Números'}
        </button>
      </div>
    </div>
  );
};
