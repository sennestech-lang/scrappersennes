import React, { useMemo } from 'react';
import ReactECharts from 'echarts-for-react';
import { DashboardStats } from '../types';
import { Users, Mail, Phone, Database, TrendingUp, PieChart, BarChart3 } from 'lucide-react';

interface DashboardProps {
  stats: DashboardStats | null;
}

export const Dashboard: React.FC<DashboardProps> = ({ stats }) => {
  
  // Estado Vazio (Zero State)
  if (!stats || stats.totalLeads === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] bg-white rounded-xl border border-dashed border-gray-300 p-8 animate-in fade-in duration-500">
        <div className="bg-gray-50 p-6 rounded-full mb-6">
          <BarChart3 className="w-16 h-16 text-gray-400" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Dashboard Vazio</h2>
        <p className="text-gray-500 text-center max-w-md mb-8">
          Nenhum dado foi extraído ainda. Realize uma nova busca na aba "Nova Busca" para popular os gráficos e métricas.
        </p>
      </div>
    );
  }

  // Configuração do Gráfico de Linha (Extração Diária)
  const lineChartOption = useMemo(() => ({
    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'cross' }
    },
    grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
    xAxis: {
      type: 'category',
      boundaryGap: false,
      data: stats.dailyExtraction.map(d => d.date),
      axisLine: { lineStyle: { color: '#9CA3AF' } }
    },
    yAxis: {
      type: 'value',
      axisLine: { show: false },
      axisTick: { show: false },
      splitLine: { lineStyle: { type: 'dashed', color: '#E5E7EB' } }
    },
    series: [{
      name: 'Leads Extraídos',
      type: 'line',
      smooth: true,
      lineStyle: { width: 4, color: '#2563EB' },
      areaStyle: {
        color: {
          type: 'linear',
          x: 0, y: 0, x2: 0, y2: 1,
          colorStops: [
            { offset: 0, color: 'rgba(37, 99, 235, 0.3)' },
            { offset: 1, color: 'rgba(37, 99, 235, 0)' }
          ]
        }
      },
      data: stats.dailyExtraction.map(d => d.count)
    }]
  }), [stats]);

  // Configuração do Gráfico de Pizza (Segmentos)
  const pieChartOption = useMemo(() => ({
    tooltip: { trigger: 'item' },
    legend: { bottom: '0%', left: 'center' },
    series: [
      {
        name: 'Segmento',
        type: 'pie',
        radius: ['40%', '70%'],
        avoidLabelOverlap: false,
        itemStyle: {
          borderRadius: 10,
          borderColor: '#fff',
          borderWidth: 2
        },
        label: { show: false, position: 'center' },
        emphasis: {
          label: { show: true, fontSize: 18, fontWeight: 'bold' }
        },
        data: stats.topSegments
      }
    ]
  }), [stats]);

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">Visão Geral da Operação</h2>
        <div className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
          Ambiente: <span className="font-semibold text-green-600">Produção</span>
        </div>
      </div>

      {/* Cards de KPI */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex items-center gap-4 hover:shadow-md transition-shadow">
          <div className="p-3 bg-blue-100 text-blue-600 rounded-lg">
            <Database className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm text-gray-500 font-medium">Total de Leads</p>
            <h3 className="text-2xl font-bold text-gray-900">{stats.totalLeads.toLocaleString()}</h3>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex items-center gap-4 hover:shadow-md transition-shadow">
          <div className="p-3 bg-green-100 text-green-600 rounded-lg">
            <Mail className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm text-gray-500 font-medium">Emails Válidos</p>
            <h3 className="text-2xl font-bold text-gray-900">{stats.validEmails.toLocaleString()}</h3>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex items-center gap-4 hover:shadow-md transition-shadow">
          <div className="p-3 bg-purple-100 text-purple-600 rounded-lg">
            <Phone className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm text-gray-500 font-medium">Telefones Válidos</p>
            <h3 className="text-2xl font-bold text-gray-900">{stats.validPhones.toLocaleString()}</h3>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex items-center gap-4 hover:shadow-md transition-shadow">
          <div className="p-3 bg-orange-100 text-orange-600 rounded-lg">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm text-gray-500 font-medium">Taxa de Conversão</p>
            <h3 className="text-2xl font-bold text-gray-900">
              {stats.totalLeads > 0 ? ((stats.validEmails / stats.totalLeads) * 100).toFixed(1) : 0}%
            </h3>
          </div>
        </div>
      </div>

      {/* Gráficos */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <div className="flex items-center gap-2 mb-6">
            <TrendingUp className="w-5 h-5 text-blue-600" />
            <h3 className="text-lg font-semibold text-gray-900">Volume de Extração (Sessão Atual)</h3>
          </div>
          <ReactECharts option={lineChartOption} style={{ height: '350px' }} />
        </div>

        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <div className="flex items-center gap-2 mb-6">
            <PieChart className="w-5 h-5 text-purple-600" />
            <h3 className="text-lg font-semibold text-gray-900">Leads por Segmento</h3>
          </div>
          <ReactECharts option={pieChartOption} style={{ height: '350px' }} />
        </div>
      </div>
    </div>
  );
};
