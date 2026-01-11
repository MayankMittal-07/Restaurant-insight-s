import React from 'react';
import {
    BarChart, Bar,
    AreaChart, Area,
    XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    PieChart, Pie, Cell,
    RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Legend
} from 'recharts';
import { TrendingUp, Users, DollarSign, ShoppingBag } from 'lucide-react';
import { salesData, customerBehavior, tasteProfile } from '../../data/mockData';

const COLORS = ['#0ea5e9', '#0284c7', '#0369a1', '#075985'];

const Dashboard = () => {
    return (
        <div className="space-y-8">
            {/* KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                    { label: 'Total Sales', value: '$24,500', trend: '+12%', icon: DollarSign, color: 'bg-green-100 text-green-600' },
                    { label: 'Total Orders', value: '1,240', trend: '+5%', icon: ShoppingBag, color: 'bg-blue-100 text-blue-600' },
                    { label: 'New Customers', value: '340', trend: '+18%', icon: Users, color: 'bg-purple-100 text-purple-600' },
                    { label: 'Avg Order Value', value: '$45', trend: '-2%', icon: TrendingUp, color: 'bg-orange-100 text-orange-600' },
                ].map((kpi, index) => (
                    <div key={index} className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                        <div className="flex justify-between items-start mb-4">
                            <div className={`p-3 rounded-lg ${kpi.color}`}>
                                <kpi.icon className="w-6 h-6" />
                            </div>
                            <span className={`text-xs font-bold px-2 py-1 rounded-full ${kpi.trend.startsWith('+') ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
                                {kpi.trend}
                            </span>
                        </div>
                        <h3 className="text-slate-500 text-sm font-medium">{kpi.label}</h3>
                        <p className="text-2xl font-bold text-slate-800 mt-1">{kpi.value}</p>
                    </div>
                ))}
            </div>

            {/* Main Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Sales Overview */}
                <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                    <h3 className="text-lg font-bold text-slate-800 mb-6">Weekly Sales Overview</h3>
                    <div className="h-80">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={salesData}>
                                <defs>
                                    <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748b' }} dy={10} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b' }} />
                                <Tooltip
                                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                />
                                <Area type="monotone" dataKey="sales" stroke="#0ea5e9" strokeWidth={3} fillOpacity={1} fill="url(#colorSales)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Customer Behavior (Pie) */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                    <h3 className="text-lg font-bold text-slate-800 mb-6">Customer ROI</h3>
                    <div className="h-80 relative">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={customerBehavior[0].value.map((v, i) => ({ name: i === 0 ? 'New' : 'Returning', value: v }))}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={80}
                                    fill="#8884d8"
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {[0, 1].map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip />
                                <Legend verticalAlign="bottom" height={36} />
                            </PieChart>
                        </ResponsiveContainer>
                        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                            <div className="text-center">
                                <span className="text-3xl font-bold text-slate-800">60%</span>
                                <p className="text-xs text-slate-500">Retention</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Secondary Charts Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Taste Profile Radar */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                    <h3 className="text-lg font-bold text-slate-800 mb-6">Customer Taste Profile</h3>
                    <div className="h-80">
                        <ResponsiveContainer width="100%" height="100%">
                            <RadarChart cx="50%" cy="50%" outerRadius="80%" data={tasteProfile}>
                                <PolarGrid stroke="#e2e8f0" />
                                <PolarAngleAxis dataKey="subject" tick={{ fill: '#64748b', fontSize: 12 }} />
                                <PolarRadiusAxis angle={30} domain={[0, 150]} stroke="#cbd5e1" />
                                <Radar
                                    name="Preference"
                                    dataKey="A"
                                    stroke="#0ea5e9"
                                    strokeWidth={2}
                                    fill="#0ea5e9"
                                    fillOpacity={0.3}
                                />
                                <Tooltip />
                            </RadarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Recent Orders List (Simple Table) */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                    <h3 className="text-lg font-bold text-slate-800 mb-6">Recent Orders</h3>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead>
                                <tr className="border-b border-slate-100 text-slate-500">
                                    <th className="pb-3 font-medium">Order ID</th>
                                    <th className="pb-3 font-medium">Customer</th>
                                    <th className="pb-3 font-medium">Status</th>
                                    <th className="pb-3 font-medium text-right">Amount</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-50">
                                {[
                                    { id: '#1201', user: 'Alex Doe', status: 'Cooking', amt: '$45.00', color: 'text-orange-600 bg-orange-50' },
                                    { id: '#1202', user: 'Sarah Smith', status: 'Ready', amt: '$68.50', color: 'text-green-600 bg-green-50' },
                                    { id: '#1203', user: 'John Brown', status: 'Pending', amt: '$32.00', color: 'text-slate-600 bg-slate-100' },
                                    { id: '#1204', user: 'Emily Davis', status: 'Delivered', amt: '$120.00', color: 'text-blue-600 bg-blue-50' },
                                ].map((order) => (
                                    <tr key={order.id} className="hover:bg-slate-50/50">
                                        <td className="py-4 font-medium text-slate-700">{order.id}</td>
                                        <td className="py-4 text-slate-600">{order.user}</td>
                                        <td className="py-4">
                                            <span className={`px-2 py-1 rounded-full text-xs font-semibold ${order.color}`}>
                                                {order.status}
                                            </span>
                                        </td>
                                        <td className="py-4 text-right font-medium text-slate-700">{order.amt}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
