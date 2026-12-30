import { useEffect, useState } from 'react';
import {
  Users,
  Building2,
  FileQuestion,
  Package,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  Clock,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts';
import { api } from '../../lib/api';
import { StatCard } from '../../components/ui/StatCard';
import { useNotifications } from '../../context/SocketContext';

// Cybersecurity Red + White + Graphite chart palette
const COLORS = ['#E52B0A', '#F2F0EB', '#B9230B', '#A6A6A6', '#707070', '#FF5733', '#414141'];

export function AdminOverviewPage() {
  const { lastUpdate } = useNotifications();
  const [data, setData] = useState(null);

  useEffect(() => {
    api.get('/dashboard/admin/overview').then((res) => setData(res.data)).catch(() => {});
  }, [lastUpdate]);

  const s = data?.stats || {};
  const charts = data?.charts || { monthlyTrends: [], categoryDistribution: [], institutionPerformance: [], claimStatuses: [] };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Registered Users" value={s.totalUsers ?? 0} icon={Users} />
        <StatCard title="Institutions" value={s.totalInstitutions ?? 0} icon={Building2} />
        <StatCard title="Lost Reports" value={s.totalLost ?? 0} icon={FileQuestion} />
        <StatCard title="Found Reports" value={s.totalFound ?? 0} icon={Package} />
        <StatCard title="Total Claims" value={s.totalClaims ?? 0} icon={ShieldCheck} />
        <StatCard title="Successful Recoveries" value={s.successfulRecoveries ?? 0} icon={CheckCircle2} />
        <StatCard title="Pending Approvals" value={s.pendingApprovals ?? 0} icon={Clock} />
        <StatCard title="Risk Review Alerts" value={s.suspiciousAlerts ?? 0} icon={AlertTriangle} />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="panel-card p-6">
          <h3 className="font-display text-xs font-bold uppercase tracking-[0.14em] text-[#A6A6A6] mb-5">
            Monthly Lost vs Found vs Recovered
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={charts.monthlyTrends}>
                <CartesianGrid stroke="#414141" strokeDasharray="3 3" strokeOpacity={0.5} />
                <XAxis dataKey="month" stroke="#A6A6A6" fontSize={11} />
                <YAxis allowDecimals={false} stroke="#A6A6A6" fontSize={11} />
                <Tooltip contentStyle={{ backgroundColor: '#242424', borderColor: '#414141', color: '#F2F0EB' }} />
                <Legend wrapperStyle={{ fontSize: 11, color: '#F2F0EB' }} />
                <Bar dataKey="lost" name="Lost" fill="#707070" radius={[3, 3, 0, 0]} />
                <Bar dataKey="found" name="Found" fill="#E52B0A" radius={[3, 3, 0, 0]} />
                <Bar dataKey="recovered" name="Recovered" fill="#F2F0EB" radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="panel-card p-6">
          <h3 className="font-display text-xs font-bold uppercase tracking-[0.14em] text-[#A6A6A6] mb-5">
            Item Category Distribution
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={charts.categoryDistribution}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={52}
                  outerRadius={88}
                  paddingAngle={2}
                  stroke="#080808"
                >
                  {charts.categoryDistribution.map((_, idx) => (
                    <Cell key={idx} fill={COLORS[idx % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#242424', borderColor: '#414141', color: '#F2F0EB' }} />
                <Legend wrapperStyle={{ fontSize: 11, color: '#F2F0EB' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="panel-card p-6 lg:col-span-2">
          <h3 className="font-display text-xs font-bold uppercase tracking-[0.14em] text-[#A6A6A6] mb-5">
            Institution Performance (Found vs Recovered)
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={charts.institutionPerformance}>
                <CartesianGrid stroke="#414141" strokeDasharray="3 3" strokeOpacity={0.5} />
                <XAxis dataKey="name" stroke="#A6A6A6" fontSize={11} />
                <YAxis allowDecimals={false} stroke="#A6A6A6" fontSize={11} />
                <Tooltip contentStyle={{ backgroundColor: '#242424', borderColor: '#414141', color: '#F2F0EB' }} />
                <Legend wrapperStyle={{ fontSize: 11, color: '#F2F0EB' }} />
                <Bar dataKey="found" name="Found Items" fill="#E52B0A" radius={[3, 3, 0, 0]} />
                <Bar dataKey="recovered" name="Recovered" fill="#F2F0EB" radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
