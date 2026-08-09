import { useState } from 'react'
import { HiOutlineBell, HiOutlineMenu, HiOutlineWifi } from 'react-icons/hi'
import Sidebar from './Sidebar'

export default function AppShell({ children }) {
  const [menuOpen, setMenuOpen] = useState(false)
  return <div className="min-h-screen bg-slate-50"><Sidebar isOpen={menuOpen} onClose={() => setMenuOpen(false)} /><main className="min-h-screen lg:pl-72"><header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-slate-200 bg-white/90 px-4 backdrop-blur sm:px-6 lg:px-10"><button aria-label="Open menu" onClick={() => setMenuOpen(true)} className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"><HiOutlineMenu size={22} /></button><div className="hidden items-center gap-2 text-sm text-slate-500 sm:flex"><span className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-50 text-emerald-600"><HiOutlineWifi /></span>System online</div><div className="ml-auto flex items-center gap-3"><button aria-label="Notifications" className="relative rounded-lg p-2 text-slate-500 hover:bg-slate-100"><HiOutlineBell size={21} /><span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-rose-500 ring-2 ring-white" /></button><div className="flex items-center gap-2 border-l border-slate-200 pl-3"><div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-900 text-sm font-bold text-white">SP</div><div className="hidden text-sm sm:block"><p className="font-medium text-slate-800">Parking Staff</p><p className="text-xs text-slate-500">Control center</p></div></div></div></header><div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-10 lg:py-8">{children}</div></main></div>
}

