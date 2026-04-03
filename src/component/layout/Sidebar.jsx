const Sidebar = ({ isOpen, toggleSidebar }) => {
  return (
    <div className={`fixed top-0 left-0 h-full bg-slate-800 text-white transition-transform duration-300 ${isOpen ? 'translate-x-0' : '-translate-x-full'} w-64 z-50`}>
        <div className="p-6">
            <h2 className="text-2xl font-bold mb-6">Menu</h2>
            <nav className="space-y-4">
                <a href="/dashboard" className="block rounded-md px-3 py-2 hover:bg-slate-700">Dashboard</a>
                <a href="/courses" className="block rounded-md px-3 py-2 hover:bg-slate-700">Courses</a>
                <a href="/profile" className="block rounded-md px-3 py-2 hover:bg-slate-700">Profile</a>
                <a href="/settings" className="block rounded-md px-3 py-2 hover:bg-slate-700">Settings</a>
            </nav>
        </div>
    </div>
  );
}

export default Sidebar;