import React, { useState } from 'react'
import { p } from '../components/study-resources/p';


export default function StudyResource() {
    const streams = ['All Streams', 'Engineering', 'Computing', 'Management', 'Law', 'Arts & Media', 'Medical & Sciences', 'Design & Education']
    const semOptions = ['All', 'Sem 1', 'Sem 2', 'sem 3', 'Sem 4', 'Sem 5', 'Sem 6']
    const [select, setSelect] = useState('All')
    const [course, setCourse] = useState(null)

    return (
        < div className="w-full max-w-7xl min-w-0 px-4 mx-auto bg-bg " >

            {/* Heading */}
            < div className='' >
                <h1 className='font-bold text-6xl md:text-8xl tracking-tighter leading-13 md:leading-40'>Study Resources</h1>
                <p className='text-xs md:text-[16px] tracking-tigh mt-2 leading-3 md:leading-4 relative z-2 text-muted-text'>from Guru Gobind Singh Indraprastha University</p>
            </div >

            <div className='flex items-center justify-end mt-6 gap-2 md:gap-4'>
                <div className='border rounded-full border-border-10 dark:border-border-20 h-10 flex items-center px-3 md:w-sm bg-muted-bg'>
                    <i className="ph ph-magnifying-glass mr-2 text-lg cursor-pointer"></i>
                    <input className='outline-0 text-sm capitalize w-full ' type="text" placeholder='Search Subjects...' />
                    <i className="ph ph-x text-lg cursor-pointer text-muted-text hover:text-black/70"></i>
                </div>

                <div className='border rounded-full border-border-10 dark:border-border-20 h-10 flex items-center px-4 bg-muted-bg gap-2'>
                    <h1 className='text-xs md:text-sm font-dot uppercase tracking-wide whitespace-nowrap'>Program</h1>
                    <h1 className='text-xs md:text-sm uppercase font-dot font-black whitespace-nowrap'>20</h1>
                </div>
            </div>

            <div className="flex gap-2 md:gap-4 mt-10 w-full max-w-full overflow-x-auto scrollbar-none">
                {streams.map((item, i) => (
                    <div key={i} className="border border-border-10 dark:border-border-20 rounded-xl shrink-0 bg-muted-bg py-1 px-2.5 md:px-3.5 flex items-start gap-1.5 cursor-pointer whitespace-nowrap">
                        <p className="text-xs md:text-sm">{item}</p>
                        <p className="text-[10px] text-muted-text">29</p>
                    </div>
                ))}
            </div>

            <div className="mt-6 grid grid-cols-[repeat(auto-fill,minmax(min(100%,max(160px,calc((100%-40px)/5))),1fr))] gap-2.5">
                {p.sort((a, b) => a.code.toLowerCase().localeCompare(b.code.toLowerCase())).map((item, j) => (
                    <div key={item.code} onClick={() => setCourse(item)}
                        className='overflow-hidden border border-border-10 dark:border-border-20 md:dark:border-border-20/80 md:border-border-10 h-30 flex flex-col justify-between rounded-2xl p-4 pb-3 bg-muted-bg relative backdrop-blur-lg cursor-pointer group animate-fade-in'>
                        <h1 className='text-3xl md:text-4xl font-dot font-bold relative z-2'>{item.code}</h1>
                        <p className='text-[12px] md:text-sm md:tracking-tighter text-muted-text leading-3 md:leading-4 transition-all ease-in-out duration-300 relative z-2'>{item.name}</p>
                        <div className="w-full aspect-square bg-accent fixed top-100 rounded-full left-0 z-1 blur-[3vh] group-hover:top-20 transition-all duration-300 eas"></div>
                    </div>
                ))}
            </div>

            {course && (
                <div className='fixed inset-0 bg-bg z-99999 mt-20 p-4 overflow-y-scroll'>

                    <div className='flex items-center gap-0.5 mb-4'>
                        <i onClick={() => setCourse(null)} className='ph ph-arrow-left mr-1 text-sm'></i>
                        <p className='text-xs md:text-md tracking-tight leading-3 md:leading-4 relative z-2 text-muted-text'>Study Resource /</p>
                        <p className='text-xs md:text-md tracking-tight leading-3 md:leading-4 relative z-2 text-muted-text'>{course.code} /</p>
                        <p className='text-xs md:text-md tracking-tight leading-3 md:leading-4 relative z-2 text-accent'>{select === "All" ? "All Sem" : `Semester ${select}`}</p>
                    </div>

                    <div className='' >
                        <h1 className='font-bold text-4xl md:text-9xl tracking-tighter leading-8'>{course.name}</h1>
                    </div >

                    <div className='flex gap-2 flex-wrap mt-6'>
                        <div onClick={() => setSelect("All")}
                            className={`w-fit group p-1 px-2 md:p-1 rounded-xl backdrop-blur-xs overflow-hidden md:px-2 cursor-pointer transition-all ease-in-out duration-250 hover:scale-110
                            ${select === "All" ? "bg-accent border-border-10 text-bg dark:text-text" : "bg-muted-bg dark:border-border-20 border-border-10 border"}`}>
                            <h1 className="text-xs md:text-sm font-dot uppercase tracking-wide whitespace-nowrap relative z-9">All</h1>
                            <div className="w-full aspect-square bg-accent fixed top-16 rounded-full left-0 z-1 blur-[1vh] group-hover:top-4 transition-all duration-350 ease-in-out"></div>
                        </div>

                        {course.semesters?.map((item, i) => (
                            <div key={i} onClick={() => setSelect(item)}
                                className={`w-fit group p-1 px-2 md:p-1 rounded-xl backdrop-blur-xs overflow-hidden md:px-2 cursor-pointer transition-all ease-in-out duration-250 hover:scale-110
                                ${select === item ? 'bg-accent border-border-10 text-bg dark:text-text' : 'bg-muted-bg dark:border-border-20 border-border-10 border'}`}>
                                <h1 className='text-xs md:text-sm font-dot uppercase tracking-wide whitespace-nowrap relative backdrop-blur-0 z-9'>Sem {item}</h1>
                                <div className="w-full aspect-square bg-accent fixed top-16 rounded-full left-0 z-1 blur-[1vh] group-hover:top-4 transition-all duration-350 ease-in-out"></div>
                            </div>
                        ))}
                    </div>


                    <div className="mt-6 grid grid-cols-[repeat(auto-fill,minmax(min(100%,max(160px,calc((100%-40px)/5))),1fr))] gap-2.5">
                        {course.subjects.sort((a, b) => a.name.localeCompare(b.name)).map((item) => (
                            <div key={item.code}
                                className='overflow-hidden border border-border-10 dark:border-border-20 md:dark:border-border-20/80 md:border-border-10 h-26 justify-between flex flex-col rounded-2xl p-4 pb-3 bg-muted-bg relative backdrop-blur-lg cursor-pointer group animate-fade-in'>
                                <div className='flex items-center gap-1 mb-4 justify-between'>
                                    <h1 className='text-xs md:text-4xl text-muted-text relative z-2'>Sem {item.sem}</h1>
                                    {/* <div className='w-1 h-1 rounded-full bg-muted-bg border border-border-10 shrink-0'></div> */}
                                    <h1 className='text-xs md:text-4xl text-muted-text relative z-2'>{item.code}</h1>
                                </div>
                                <p className='text-sm md:text-sm md:tracking-tighter leading-4 md:leading-4 transition-all ease-in-out duration-300 relative z-2'>{item.name}</p>
                                <div className="w-full aspect-square bg-accent fixed top-100 rounded-full left-0 z-1 blur-[3vh] group-hover:top-16 transition-all duration-350 ease-in-out"></div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

        </div >
    )
}
