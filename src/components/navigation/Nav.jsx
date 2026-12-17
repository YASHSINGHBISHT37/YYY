import React, { useState, useEffect } from 'react'
import { Link, useLocation } from "react-router-dom";
import AnimatedNumber from '../animations/AnimatedNumber';

const navItems = [
    // { name: "Home", href: "/" },
    { name: "IPU Result", href: "/ipu-result" },
    { name: "Result", href: "/result" },
    { name: "Study Resource", href: "/study-resources" },
    { name: "Leaderboard", href: "/leaderboard" },
    // { name: "About Us", href: "/about" },
    // { name: "Privacy Policy", href: "/privacy-policy" },
    // { name: "Terms", href: "/terms" },
]

const navItemsP = [
    { icon: 'ph-house', name: "Home", href: "/" },
    // { icon: 'ph-house', name: "Result", href: "/ipu-result" },
    { icon: 'ph-read-cv-logo', name: "Result", href: "/result" },
    { icon: 'ph-house', name: "Study", href: "/study-resources" },
    { icon: 'ph-ranking', name: "Rank", href: "/leaderboard" },
    { icon: 'ph-user', name: "Profile", href: "/leaderboard" },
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

    return (
        <nav className="w-full fixed left-0 top-0 flex items-center justify-between px-4 p-2 md:p-2 md:px-7 z-999999 text-text bg-bg">
            <img src="/favicon/favicon.ico" className="w-[5vh] aspect-square relative" />

            <div className="hidden md:flex items-center justify-center gap-4">
                {navItems.map((item) => (
                    <Link key={item.href} to={item.href}
                        className={`transition-all relative duration-300 ease-in-out ${pathname === item.href ? "font-dot font-bold tracking-wide text-accent" : ""}`}>
                        <button type='button' className='transition-all duration-300 cursor-pointer relative z-99 flex items-center gap-3 text-sm '>
                            {item.name}
                        </button>
                    </Link>
                ))}

                <div onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')} className="aspect-square flex items-center justify-center cursor-pointer text-lg">
                    <i className={`ph ${theme === 'light' ? 'ph-sun' : 'ph-moon'} transition-transform duration-200 ease-in-out`} style={{ transform: theme === 'light' ? 'rotate(90deg)' : 'rotate(0deg)' }}></i>
                </div>
            </div>

            <div className='borde flex items-center gap-4 relative'>
                <div className='flex gap-2 items-center border border-border-10 rounded-full bg-muted-bg p-1.5 px-2.5 backdrop-blur-sm'>
                    <div className='relative flex items-center justify-center'>
                        <div className='w-1.5 h-1.5 bg-green-600 rounded-full relative z-1'></div>
                        <div className='w-2 h-2 bg-green-500 animate-ping rounded-full -z-1 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2'></div>
                    </div>
                    <p className='text-xs font-dot'>578</p>

                </div>

                <div onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')} className="aspect-square flex items-center justify-center cursor-pointer">
                    <i className={`ph ${theme === 'light' ? 'ph-sun' : 'ph-moon'} transition-transform text-lg duration-200 ease-in-out`} style={{ transform: theme === 'light' ? 'rotate(90deg)' : 'rotate(0deg)' }}></i>
                </div>

                <i className='ph ph-list text-2xl'></i>
            </div>

            <div className='w-full h-full -z-1 fixed left-0 top-0 flex items-end pb-4 justify-center gap-2 hidden '>
                <div className=' -z-1 border border-border-10 flex items- bg-muted-bg backdrop-blur-xs rounded-full p-0.5'>
                    {navItemsP.slice(0, 1).map((item) => (
                        <Link key={item.href} to={item.href}
                            className={`p-1.5 px-2.5 relative flex flex-col items-center justify-center ${pathname === item.href ? "font-dot font-bold tracking-wide rounded-4xl bg-accent border border-border-10 " : ""}`}>
                            <i className={`ph ${item.icon} text-2xl`}></i>
                            {/* <button type='button' className='transition-all duration-300 cursor-pointer relative z-99 flex items-center gap-3 text-[12px] '>
                                {item.name}
                            </button> */}
                        </Link>
                    ))}
                </div>

                <div className=' -z-1 border border-border-10 flex items- bg-muted-bg backdrop-blur-xs rounded-full p-0.5'>
                    {navItemsP.slice(1,4).map((item) => (
                        <Link key={item.href} to={item.href}
                            className={`p-1.5 px-2.5 relative flex flex-co gap-1 items-center justify-center ${pathname === item.href ? "font-dot font-bold tracking-wide rounded-4xl bg-accent border border-border-10 " : ""}`}>
                            <i className={`ph ${item.icon} text-2xl`}></i>
                            <button type='button' className={`transition-all duration-300 cursor-pointer relative z-99 flex items-center gap-3 text-[12px] ${pathname === item.href ? '':'hidden'}`}>
                                {item.name}
                            </button>
                        </Link>
                    ))}
                </div>

                <div className=' -z-1 border border-border-10 flex items- bg-muted-bg backdrop-blur-xs rounded-full p-0.5'>
                    {navItemsP.slice(0, 1).map((item) => (
                        <Link key={item.href} to={item.href}
                            className={`p-1.5 px-2.5 relative flex flex-col items-center justify-center ${pathname === item.href ? "font-dot font-bold tracking-wide rounded-4xl bg-accent border border-border-10 " : ""}`}>
                            <i className={`ph ${item.icon} text-2xl`}></i>
                            {/* <button type='button' className='transition-all duration-300 cursor-pointer relative z-99 flex items-center gap-3 text-[12px] '>
                                {item.name}
                            </button> */}
                        </Link>
                    ))}
                </div>
            </div>
        </nav>
    )
}