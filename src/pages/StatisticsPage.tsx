import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import { Users, GraduationCap, Briefcase, TrendingUp } from 'lucide-react';

const populationData = [
  { name: 'Dusun A', value: 1200 },
  { name: 'Dusun B', value: 950 },
  { name: 'Dusun C', value: 800 },
  { name: 'Dusun D', value: 502 },
];

const educationData = [
  { name: 'SD', value: 450 },
  { name: 'SMP', value: 600 },
  { name: 'SMA', value: 1200 },
  { name: 'S1/S2', value: 300 },
  { name: 'Tidak Sekolah', value: 150 },
];

const jobData = [
  { name: 'Petani', value: 40 },
  { name: 'Buruh', value: 25 },
  { name: 'PNS', value: 10 },
  { name: 'Wiraswasta', value: 15 },
  { name: 'Lainnya', value: 10 },
];

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#6366f1', '#ec4899'];

export default function StatisticsPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold text-slate-900 mb-4">Statistik Desa</h1>
        <p className="text-slate-500 max-w-2xl mx-auto">Data kependudukan dan profil sosial ekonomi desa yang diperbarui secara berkala.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Total Penduduk', value: '3,452', icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
          { label: 'Pendidikan Menengah', value: '65%', icon: GraduationCap, color: 'text-emerald-600', bg: 'bg-emerald-50' },
          { label: 'Angkatan Kerja', value: '2,100', icon: Briefcase, color: 'text-indigo-600', bg: 'bg-indigo-50' },
          { label: 'Pertumbuhan', value: '+2.4%', icon: TrendingUp, color: 'text-orange-600', bg: 'bg-orange-50' },
        ].map((item, i) => (
          <div key={i} className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
            <div className={`${item.bg} ${item.color} w-12 h-12 rounded-xl flex items-center justify-center mb-6`}>
              <item.icon size={24} />
            </div>
            <p className="text-sm font-medium text-slate-500 mb-1">{item.label}</p>
            <h3 className="text-3xl font-bold text-slate-900">{item.value}</h3>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Population by Area */}
        <div className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-xl">
          <h3 className="text-xl font-bold text-slate-900 mb-8">Populasi Per Dusun</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={populationData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  cursor={{ fill: '#f8fafc' }}
                />
                <Bar dataKey="value" fill="#3b82f6" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Education Level */}
        <div className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-xl">
          <h3 className="text-xl font-bold text-slate-900 mb-8">Tingkat Pendidikan</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={educationData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {educationData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-4 mt-4">
            {educationData.map((item, i) => (
              <div key={i} className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[i % COLORS.length] }} />
                <span className="text-xs text-slate-600 font-medium">{item.name}: {item.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Occupation */}
        <div className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-xl lg:col-span-2">
          <h3 className="text-xl font-bold text-slate-900 mb-8">Mata Pencaharian Utama (%)</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={jobData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
                <XAxis type="number" hide />
                <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} width={100} />
                <Tooltip />
                <Bar dataKey="value" fill="#10b981" radius={[0, 8, 8, 0]} barSize={30} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
