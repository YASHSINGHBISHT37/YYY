import React, { useState, useEffect } from 'react'
import { Link, useLocation } from "react-router-dom";
import AnimatedNumber from '../animations/AnimatedNumber';

const navItems = [
    // { name: "Home", href: "/" },
    // { name: "Login", href: "/" },
    { name: "Result", href: "/result" },
    { name: "Leaderboard", href: "/leaderboard" },
    { name: "Resource", href: "/study-resources" },
    { name: "Privacy", href: "/privacy-policy" },
    { name: "Terms", href: "/terms" },
    { name: "About", href: "/about" },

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
        <nav className="w-full fixed left-0 top-0 md:p-2 md:px-7 z-999999 text-text backdrop-blur-4xl bg-bg bg-linear-to-b from-bg via-bg/0 to-transparent">
            <div className='flex items-center justify-between w-full px-4 p-1.5 bg-bg'>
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
                </div>

                <div className=' flex items-center gap-4 relative'>
                    <div className='flex gap-2 items-center border dark:border-border-20 border-border-10 rounded-full bg-muted-bg p-1.5 px-2.5 backdrop-blur-sm'>
                        <div className='relative flex items-center justify-center'>
                            <div className='w-1.5 h-1.5 bg-green-600 rounded-full relative z-1'></div>
                            <div className='w-2 h-2 bg-green-500 animate-ping rounded-full -z-1 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2'></div>
                        </div>
                        <div className='flex items-center gap-1'>
                            <p className='text-xs font-dot font-bold'>578</p>
                            <p className='text-xs font-dot hidden md:block text-muted-text'>online</p>
                        </div>
                    </div>

                    <div onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')} className="aspect-square flex items-center justify-center cursor-pointer">
                        <i className={`ph ${theme === 'light' ? 'ph-sun' : 'ph-moon'} transition-transform text-lg duration-200 ease-in-out`} style={{ transform: theme === 'light' ? 'rotate(90deg)' : 'rotate(0deg)' }}></i>
                    </div>

                </div>
            </div>

            <div className='border-y border-border-10 dark:border-border-20 bg-muted-bg backdrop-blur-3xl py-1.5'>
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
        </nav>
    )
}