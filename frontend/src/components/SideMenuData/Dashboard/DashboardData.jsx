import { LayoutDashboard } from 'lucide-react';
function DashboardData({ open = false }) {
  return (
    <div
      className="group flex h-12 cursor-pointer items-center gap-3 rounded-md px-3 text-sm text-gray-700 transition-all duration-300 hover:bg-blue-50"
      title="Dashboard"
    >
      <LayoutDashboard
        size={20}
        strokeWidth={1.8}
        className="shrink-0 transition-all duration-300 group-hover:scale-110 group-hover:text-blue-600"
      />

      {open && (
        <span className="whitespace-nowrap transition-colors duration-300 group-hover:text-blue-600">
          Dashboard
        </span>
      )}
    </div>
  );
}

export default DashboardData
