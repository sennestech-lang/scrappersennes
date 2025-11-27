import React, { useState } from 'react';
import { EmailTemplate } from '../../types';
import { FileText, Save, Variable } from 'lucide-react';

interface TemplateEditorProps {
  templates: EmailTemplate[];
  setTemplates: React.Dispatch<React.SetStateAction<EmailTemplate[]>>;
  activeTemplateId: string | null;
  setActiveTemplateId: React.Dispatch<React.SetStateAction<string | null>>;
}

export const TemplateEditor: React.FC<TemplateEditorProps> = ({ templates, setTemplates, activeTemplateId, setActiveTemplateId }) => {
  const activeTemplate = templates.find(t => t.id === activeTemplateId);
  const [editedTemplate, setEditedTemplate] = useState<EmailTemplate | null>(null);

  // Sincroniza quando muda a seleção
  React.useEffect(() => {
    if (activeTemplate) {
      setEditedTemplate(activeTemplate);
    } else {
       // Novo Template Default
       setEditedTemplate({
          id: 'new',
          name: 'Nova Template',
          subject: '',
          body: ''
       });
    }
  }, [activeTemplateId, activeTemplate]);

  const handleSave = () => {
    if (!editedTemplate) return;

    if (activeTemplateId === 'new' || !activeTemplateId) {
       const newId = Math.random().toString(36).substr(2, 9);
       setTemplates([...templates, { ...editedTemplate, id: newId }]);
       setActiveTemplateId(newId);
    } else {
       setTemplates(templates.map(t => t.id === activeTemplateId ? editedTemplate : t));
    }
    alert('Template Salva!');
  };

  const insertVariable = (variable: string) => {
    if (!editedTemplate) return;
    setEditedTemplate({
      ...editedTemplate,
      body: editedTemplate.body + ` {{${variable}}} `
    });
  };

  if (!editedTemplate) return null;

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 h-full flex flex-col">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
          <FileText className="w-5 h-5 text-blue-600" />
          Editor de Template
        </h3>
        <button 
          onClick={handleSave}
          className="flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-lg text-sm font-bold hover:bg-emerald-700"
        >
          <Save className="w-4 h-4" /> Salvar
        </button>
      </div>

      <div className="space-y-4 flex-1 flex flex-col">
        <div>
          <label className="block text-xs font-bold text-gray-500 mb-1 uppercase">Nome da Template</label>
          <input 
            type="text" 
            className="w-full p-2 rounded border border-gray-300 text-sm"
            value={editedTemplate.name}
            onChange={e => setEditedTemplate({...editedTemplate, name: e.target.value})}
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-gray-500 mb-1 uppercase">Assunto do Email</label>
          <input 
            type="text" 
            className="w-full p-2 rounded border border-gray-300 text-sm font-medium"
            placeholder="Ex: Oportunidade para {{empresa}}"
            value={editedTemplate.subject}
            onChange={e => setEditedTemplate({...editedTemplate, subject: e.target.value})}
          />
        </div>

        <div className="flex gap-2 mb-1">
          {['nome', 'empresa', 'cargo', 'cidade'].map(v => (
            <button 
              key={v}
              onClick={() => insertVariable(v)}
              className="px-2 py-1 bg-gray-100 hover:bg-gray-200 text-xs text-gray-700 rounded border border-gray-300 flex items-center gap-1"
            >
              <Variable className="w-3 h-3" /> {v}
            </button>
          ))}
        </div>

        <textarea 
          className="w-full flex-1 p-4 rounded border border-gray-300 text-sm font-mono resize-none focus:ring-2 focus:ring-blue-500/20 outline-none"
          placeholder="Escreva seu email aqui..."
          value={editedTemplate.body}
          onChange={e => setEditedTemplate({...editedTemplate, body: e.target.value})}
        />
      </div>
    </div>
  );
};
