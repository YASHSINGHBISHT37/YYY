import React, { useState, useEffect } from 'react'
import { Link, useLocation } from "react-router-dom";
import AnimatedNumber from '../animations/AnimatedNumber';

const navItems = [
    // { name: "Home", href: "/" },
    { name: "Login", href: "/" },
    { name: "Result", href: "/result" },
    { name: "Leaderboard", href: "/leaderboard" },
    { name: "Study Resource", href: "/study-resources" },
    // { name: "Privacy", href: "/privacy-policy" },
    // { name: "Terms", href: "/terms" },
    // { name: "About", href: "/about" },

]


export default function Nav() {
    const location = useLocation();
    const pathname = location.pathname;
    const [isOpen, setIsOpen] = useState(false)
    const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light')

    useEffect(() => {
        document.documentElement.classList.toggle('dark', theme === 'dark')
        localStorage.setItem('theme', theme)
    }, [theme])

    const toggleMenu = () => {
        setIsOpen((prev) => !prev)
    }

    const closeMenu = () => {
        setIsOpen(false)
    }

    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <nav className="w-full fixed left-0 top-0 z-999999 text-text backdrop-blur-4xl flex flex-col items-center justify-center md:bg-transparent p-4">
            <div className='flex items-center justify-between w-full px-4 p-1.5 bg-bg md:border dark:border-border-20 border-border-10 rounded-4xl bg-muted-bg border md:px-2 md:pl-4 md:p-2 md:w-4xl backdrop-blur-sm'>
                <div className=' w-30'>
                    <img src="/favicon/favicon.ico" className="w-[4.8vh] md:w-[4vh] aspect-square relative" />
                </div>

                <div className="hidden md:flex items-center justify-center gap-4">
                    {navItems.map((item) => (
                        <Link key={item.href} to={item.href}
                            className={`transition-all relative duration-300 ease-in-out ${pathname === item.href ? "font-dot font-bold tracking-wide text-accent" : ""}`}>
                            <button type='button' className='transition-all duration-300 cursor-pointer relative z-99 flex items-center gap-3 text-sm '>
                                {item.name}
                            </button>
                        </Link>
                    ))}
                </div>

                <div className=' flex items-center gap-2 relative'>
                    <div className='flex gap-2 items-center border dark:border-border-20 border-border-10 rounded-3xl bg-muted-bg p-2 px-2.5 backdrop-blur-sm'>
                        <div className='relative flex items-center justify-center'>
                            <div className='w-1.5 h-1.5 bg-green-600 rounded-full relative z-1'></div>
                            <div className='w-2 h-2 bg-green-500 animate-ping rounded-full -z-1 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2'></div>
                        </div>
                        <div className='flex items-center gap-1.5'>
                            <p className='text-xs font-dot font-bold'>578</p>
                            <p className='text-xs tracking-tight text-muted-text'>Online</p>
                        </div>
                    </div>

                    <div onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')} className="aspect-square flex items-center justify-center border border-border-10 bg-muted-bg p-2 rounded-3xl cursor-pointer">
                        <i className={`ph ${theme === 'light' ? 'ph-sun' : 'ph-moon'} transition-transform text-lg duration-200 ease-in-out`} style={{ transform: theme === 'light' ? 'rotate(90deg)' : 'rotate(0deg)' }}></i>
                    </div>

                    <div onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')} className="aspect-square flex items-center justify-center border border-border-10 bg-muted-bg p-2 rounded-3xl cursor-pointer">
                        <i className={`ph ph-download-simple transition-transform text-lg duration-200 ease-in-out`}></i>
                    </div>

                    <div className="relative md:hidden">

                        {/* Menu Toggle */}
                        <button type="button" onClick={() => setMenuOpen(prev => !prev)} aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} className="flex items-center justify-center" >
                            <i className={`ph ${menuOpen ? 'ph-x' : 'ph-list'} text-2xl transition-all duration-300`}></i>
                        </button>

                        {/* Dropdown Navigation */}
                        <div className="absolute right-0 top-12 z-9999999 w-40 flex flex-col items-end gap-1">
                            {navItems.map((item, i) => (
                                <Link key={item.href} to={item.href} onClick={() => setMenuOpen(false)} style={{ transitionDelay: menuOpen ? `${i * 120}ms` : `${(navItems.length - i - 1) * 50}ms` }}
                                    className={`text-right rounded-2xl border px-2.5 border-border-10 dark:border-border-20 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] bg-bg
                                    ${menuOpen ? 'opacity-100 translate-y-0 scale-100 pointer-events-auto bg-bg backdrop-blur-sm' : 'opacity-0 -translate-y-1 scale-95 pointer-events-none'} ${pathname === item.href ? 'font-dot font-bold text-accent' : 'text-muted-text'}`}>
                                    <span className="text-xs">{item.name}</span>
                                </Link>
                            ))}
                        </div>

                    </div>

                </div>
            </div>

            <div className='border-y border-border-10 dark:border-border-20 bg-muted-bg backdrop-blur-3xl py-1.5 hidde border rounded-2xl px-4 mt-2 w-fit hidden'>
                <div className="flex items-center justify-center gap-4">
                    {navItems.map((item) => (
                        <Link key={item.href} to={item.href}
                            className={`transition-all relative duration-600 ease-in-out ${pathname === item.href ? "font-dot font-bold text-accent" : "text-muted-text"}`}>
                            <button type='button' className='transition-all duration-300 cursor-pointer relative z-99 flex items-center gap-3 text-xs'>
                                {item.name}
                            </button>
                        </Link>
                    ))}
                </div>
            </div>

            <div className='border-y border-border-10 dark:border-border-20 bg-muted-bg backdrop-blur-3xl py-1.5 hidde border rounded-2xl px-4 mt-2 w-fit hidden fixed bottom-4'>
                <div className="flex items-center justify-center gap-4">
                    {navItems.map((item) => (
                        <Link key={item.href} to={item.href}
                            className={`transition-all flex flex-col items-center relative duration-600 ease-in-out ${pathname === item.href ? "font-dot font-bold text-accent" : "text-muted-text"}`}>
                            <i className='ph ph-x text-2xl'></i>
                            <button type='button' className='transition-all duration-300 cursor-pointer relative z-99 flex items-center gap-3 text-xs'>
                                {item.name}
                            </button>
                        </Link>
                    ))}
                </div>
            </div>
        </nav>
    )
}