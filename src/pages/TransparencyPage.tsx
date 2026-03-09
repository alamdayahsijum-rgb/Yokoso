import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';
import { DollarSign, TrendingUp, ShieldCheck, Building } from 'lucide-react';

const budgetAllocation = [
  { name: 'Pembangunan Fisik', value: 450000000 },
  { name: 'Pemberdayaan Masyarakat', value: 300000000 },
  { name: 'Penyelenggaraan Desa', value: 250000000 },
  { name: 'Pembinaan Kemasyarakatan', value: 150000000 },
  { name: 'Penanggulangan Bencana', value: 50000000 },
];

const projectData = [
  { name: 'Jembatan Dusun A', budget: 150, spent: 145, status: 'Selesai' },
  { name: 'Drainase Dusun B', budget: 80, spent: 75, status: 'Selesai' },
  { name: 'Paving Jalan RT 05', budget: 120, spent: 40, status: 'Proses' },
  { name: 'Renovasi Kantor Desa', budget: 200, spent: 180, status: 'Proses' },
];

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#6366f1', '#ef4444'];

export default function TransparencyPage() {
  const formatIDR = (val: number) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(val);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold text-slate-900 mb-4">Transparansi Anggaran</h1>
        <p className="text-slate-500 max-w-2xl mx-auto">Wujud akuntabilitas pemerintah desa dalam pengelolaan Dana Desa dan Alokasi Dana Desa (ADD).</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { label: 'Total Pendapatan', value: 'Rp 1.250.000.000', icon: DollarSign, color: 'text-blue-600', bg: 'bg-blue-50' },
          { label: 'Total Belanja', value: 'Rp 1.120.000.000', icon: TrendingUp, color: 'text-emerald-600', bg: 'bg-emerald-50' },
          { label: 'Sisa Anggaran', value: 'Rp 130.000.000', icon: ShieldCheck, color: 'text-indigo-600', bg: 'bg-indigo-50' },
        ].map((item, i) => (
          <div key={i} className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
            <div className={`${item.bg} ${item.color} w-12 h-12 rounded-xl flex items-center justify-center mb-6`}>
              <item.icon size={24} />
            </div>
            <p className="text-sm font-medium text-slate-500 mb-1">{item.label}</p>
            <h3 className="text-2xl font-bold text-slate-900">{item.value}</h3>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Allocation Chart */}
        <div className="bg-white p-8 md:p-12 rounded-[40px] border border-slate-100 shadow-xl">
          <h3 className="text-xl font-bold text-slate-900 mb-8">Alokasi Penggunaan Dana</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={budgetAllocation}
                  cx="50%"
                  cy="50%"
                  innerRadius={80}
                  outerRadius={120}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {budgetAllocation.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value: number) => formatIDR(value)} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-4 mt-8">
            {budgetAllocation.map((item, i) => (
              <div key={i} className="flex justify-between items-center text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[i % COLORS.length] }} />
                  <span className="text-slate-600">{item.name}</span>
                </div>
                <span className="font-bold text-slate-900">{formatIDR(item.value)}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Project List */}
        <div className="space-y-6">
          <h3 className="text-xl font-bold text-slate-900 mb-4">Proyek Pembangunan 2024</h3>
          {projectData.map((project, i) => (
            <div key={i} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-slate-50 rounded-lg text-slate-600">
                    <Building size={20} />
                  </div>
                  <h4 className="font-bold text-slate-900">{project.name}</h4>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                  project.status === 'Selesai' ? 'bg-green-100 text-green-600' : 'bg-blue-100 text-blue-600'
                }`}>
                  {project.status}
                </span>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between text-xs text-slate-500">
                  <span>Realisasi Dana</span>
                  <span>{Math.round((project.spent / project.budget) * 100)}%</span>
                </div>
                <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-blue-600 transition-all duration-1000" 
                    style={{ width: `${(project.spent / project.budget) * 100}%` }}
                  />
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Anggaran: <span className="text-slate-900 font-semibold">{project.budget} Juta</span></span>
                  <span className="text-slate-500">Terpakai: <span className="text-slate-900 font-semibold">{project.spent} Juta</span></span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
