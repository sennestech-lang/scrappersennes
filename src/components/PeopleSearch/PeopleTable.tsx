import React, { useState } from 'react';
import { Person } from '../../types';
import { Mail, Phone, Linkedin, CheckCircle2, Copy, ExternalLink, Building, Download } from 'lucide-react';
import * as XLSX from 'xlsx';

interface PeopleTableProps {
  people: Person[];
}

const PersonRow = ({ person }: { person: Person }) => {
  const [revealedEmail, setRevealedEmail] = useState(person.isRevealed);
  const [revealedPhone, setRevealedPhone] = useState(person.isRevealed);
  const [loadingEmail, setLoadingEmail] = useState(false);
  const [loadingPhone, setLoadingPhone] = useState(false);

  const handleRevealEmail = () => {
    if (revealedEmail) return;
    setLoadingEmail(true);
    // Simula delay de API
    setTimeout(() => {
      setLoadingEmail(false);
      setRevealedEmail(true);
    }, 800);
  };

  const handleRevealPhone = () => {
    if (revealedPhone) return;
    setLoadingPhone(true);
    setTimeout(() => {
      setLoadingPhone(false);
      setRevealedPhone(true);
    }, 600);
  };

  return (
    <tr className="group hover:bg-blue-50/30 transition-colors border-b border-gray-100 last:border-0">
      {/* Checkbox */}
      <td className="pl-4 py-4 w-10">
        <input type="checkbox" className="rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
      </td>

      {/* Name & Title */}
      <td className="px-4 py-4">
        <div className="flex items-start gap-3">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-100 to-indigo-100 flex items-center justify-center text-blue-700 font-bold text-xs border border-blue-200">
            {person.name.charAt(0)}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-gray-900 text-sm">{person.name}</span>
              <a href={`https://${person.linkedinUrl}`} target="_blank" rel="noreferrer" className="text-blue-600 hover:text-blue-800">
                <Linkedin className="w-3.5 h-3.5" />
              </a>
            </div>
            <div className="text-xs text-gray-500 font-medium mt-0.5">{person.title}</div>
          </div>
        </div>
      </td>

      {/* Company */}
      <td className="px-4 py-4">
        <div className="flex items-center gap-2">
          <div className="p-1 bg-gray-50 rounded border border-gray-200">
            <Building className="w-3 h-3 text-gray-400" />
          </div>
          <div>
            <div className="text-sm font-semibold text-gray-900">{person.company}</div>
            <div className="text-[10px] text-gray-400 flex items-center gap-1">
               <ExternalLink className="w-2.5 h-2.5" /> Website
            </div>
          </div>
        </div>
      </td>

      {/* Location */}
      <td className="px-4 py-4">
        <span className="text-xs text-gray-600">{person.location}</span>
      </td>

      {/* Email Action */}
      <td className="px-4 py-4">
        {revealedEmail ? (
          <div className="flex items-center gap-2 group/email">
            <div className="flex flex-col">
              <span className="text-xs font-medium text-gray-900">{person.email}</span>
              <span className="text-[10px] text-emerald-600 flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" /> Verificado
              </span>
            </div>
            <button className="opacity-0 group-hover/email:opacity-100 p-1 hover:bg-gray-100 rounded transition-opacity text-gray-500" title="Copiar">
              <Copy className="w-3 h-3" />
            </button>
          </div>
        ) : (
          <button 
            onClick={handleRevealEmail}
            disabled={loadingEmail}
            className="flex items-center gap-2 px-3 py-1.5 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 rounded-md transition-all group/btn"
          >
            {loadingEmail ? (
              <div className="w-3 h-3 border-2 border-emerald-600 border-t-transparent rounded-full animate-spin" />
            ) : (
              <Mail className="w-3.5 h-3.5 text-emerald-600" />
            )}
            <span className="text-xs font-semibold text-emerald-700">Acessar Email</span>
          </button>
        )}
      </td>

      {/* Phone Action */}
      <td className="px-4 py-4">
        {revealedPhone ? (
          <div className="flex items-center gap-2 group/phone">
            <span className="text-xs font-medium text-gray-900">{person.phone}</span>
            <button className="opacity-0 group-hover/phone:opacity-100 p-1 hover:bg-gray-100 rounded transition-opacity text-gray-500" title="Copiar">
              <Copy className="w-3 h-3" />
            </button>
          </div>
        ) : (
          <button 
            onClick={handleRevealPhone}
            disabled={loadingPhone}
            className="flex items-center gap-2 px-3 py-1.5 bg-white hover:bg-gray-50 border border-gray-300 rounded-md transition-all"
          >
            {loadingPhone ? (
              <div className="w-3 h-3 border-2 border-gray-600 border-t-transparent rounded-full animate-spin" />
            ) : (
              <Phone className="w-3.5 h-3.5 text-gray-600" />
            )}
            <span className="text-xs font-semibold text-gray-700">Acessar Celular</span>
          </button>
        )}
      </td>

      {/* Actions */}
      <td className="px-4 py-4 text-right">
        <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors text-xs font-semibold border border-transparent hover:border-blue-100">
          Salvar
        </button>
      </td>
    </tr>
  );
};

export const PeopleTable: React.FC<PeopleTableProps> = ({ people }) => {
  
  const exportXLSX = () => {
    if (people.length === 0) return;

    const dataToExport = people.map(p => ({
      'Nome': p.name,
      'Cargo': p.title,
      'Empresa': p.company,
      'Localização': p.location,
      'Email Corporativo': p.email,
      'Telefone': p.phone,
      'LinkedIn URL': p.linkedinUrl,
      'Status Email': p.emailStatus
    }));

    const worksheet = XLSX.utils.json_to_sheet(dataToExport);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "People_Leads");
    
    // EXPORTAÇÃO EM .XLSX
    XLSX.writeFile(workbook, `Sennes_People_${new Date().toISOString().slice(0,10)}.xlsx`);
  };

  return (
    <div className="flex-1 bg-white overflow-hidden flex flex-col">
      {/* Toolbar */}
      <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center bg-white">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <input type="checkbox" className="rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
            <span className="text-sm font-semibold text-gray-700">Selecionar Tudo</span>
          </div>
          <div className="h-4 w-[1px] bg-gray-300"></div>
          <span className="text-sm text-gray-500">Total: <span className="font-bold text-gray-900">{people.length}</span> Perfis Encontrados</span>
        </div>
        <div className="flex gap-2">
           <button 
             onClick={exportXLSX}
             disabled={people.length === 0}
             className="px-3 py-1.5 text-xs font-medium text-gray-600 bg-gray-100 rounded-md hover:bg-gray-200 border border-gray-200 flex items-center gap-2"
           >
             <Download className="w-3 h-3" /> Exportar Excel (.xlsx)
           </button>
           <button className="px-3 py-1.5 text-xs font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 shadow-sm shadow-blue-600/20">
             Salvar Seleção
           </button>
        </div>
      </div>

      {/* Table Header */}
      <div className="overflow-auto flex-1">
        <table className="w-full text-left border-collapse">
          <thead className="bg-gray-50 sticky top-0 z-10 shadow-sm">
            <tr>
              <th className="pl-4 py-3 w-10 border-b border-gray-200"></th>
              <th className="px-4 py-3 text-xs font-bold text-gray-500 uppercase tracking-wider border-b border-gray-200">Nome / Cargo</th>
              <th className="px-4 py-3 text-xs font-bold text-gray-500 uppercase tracking-wider border-b border-gray-200">Empresa</th>
              <th className="px-4 py-3 text-xs font-bold text-gray-500 uppercase tracking-wider border-b border-gray-200">Local</th>
              <th className="px-4 py-3 text-xs font-bold text-gray-500 uppercase tracking-wider border-b border-gray-200">Emails</th>
              <th className="px-4 py-3 text-xs font-bold text-gray-500 uppercase tracking-wider border-b border-gray-200">Telefones</th>
              <th className="px-4 py-3 text-xs font-bold text-gray-500 uppercase tracking-wider border-b border-gray-200 text-right">Ações</th>
            </tr>
          </thead>
          <tbody className="bg-white">
            {people.map(person => (
              <PersonRow key={person.id} person={person} />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
