import React, { useState } from 'react'
import std from '../components/data/std.json'
import AnimatedNumber from '../components/animations/AnimatedNumber';
import OverAllGD from '../components/ipu-result/analysis/OverAllGD';
import GradeDistribution from '../components/ipu-result/analysis/GradeDistribution';
import MyBar from '../components/ipu-result/analysis/MyBar';


export default function Result() {
    const semOptions = ['Over All', 'Sem 1', 'Sem 2', 'sem 3', ...std.semesters.map((item) => `Sem ${item.semester + 3}`)]
    const [select, setSelect] = useState('Over All')
    const isOverAll = select === 'Over All'
    const [btn, setBtn] = useState('All')

    const details = [
        { label: "Enrollment No.", value: std.enrollmentNo ?? "—" },
        { label: "Year of admission", value: std.yearOfAdmission ?? "—" },
        { label: "Institute", value: std.institute ?? "—", code: '903' },
        { label: "Program", value: std.program ?? "—", code: '020' },
    ]

    const semMarks = [
        { label: "marks", value: 8972, outOf: '/9000', subHead: "Total Marks Obtained in Sem - 3" },
        { label: "sgpa", value: "8.75", subHead: "Semester Grade Point Average" },
        { label: "percentage", value: "87.20", outOf: '%', subHead: "Percentage of Marks Obtained" },
        { label: "total credits", value: 24, subHead: "Total Credits for the Semester" },
    ]

    const subjects = [
        { paperCode: "BCA-202T", subjectName: "OPERATING SYSTEMS", credits: 4, internal: 37, external: 51, total: 88, grade: "A+" },
        { paperCode: "BCA-204T", subjectName: "SOFTWARE TESTING", credits: 4, internal: 40, external: 52, total: 92, grade: "O" },
        { paperCode: "BCA-212T", subjectName: "INTRODUCTION TO DATA SCIENCE", credits: 4, internal: 32, external: 51, total: 83, grade: "A+" },
        { paperCode: "BCA-222T", subjectName: "DIGITAL MARKETING", credits: 3, internal: 35, external: 57, total: 92, grade: "O" },
        { paperCode: "BCA-232", subjectName: "INTRODUCTION TO LOGIC AND CRITICAL THINKING", credits: 2, internal: 38, external: 43, total: 81, grade: "A+" },
        { paperCode: "BCA-234", subjectName: "HEALTH AND WELLNESS, YOGA EDUCATION AND SPORTS AND FITNESS", credits: 2, internal: null, external: 92, total: 92, grade: "O" },
        { paperCode: "BCA-202P", subjectName: "OPERATING SYSTEMS LAB", credits: 1, internal: 36, external: 44, total: 80, grade: "A+" },
        { paperCode: "BCA-212P", subjectName: "DATA SCIENCE LAB", credits: 2, internal: 30, external: 46, total: 76, grade: "A+" }
    ]
    return (
        <div className='flex items-center justify-center'>
            <div className='w-full md:w-7xl px-4 flex flex-col gap-6 bg-bg'>

                {/* BTN */}
                <div className='w-full flex items-center justify-between gap-2 tracking-tight text-xs md:text-sm sticky top-20 z-9999 '>
                    <div className='flex items-center gap-2 border backdrop-blur-xs overflow-hidden border-border-20 group rounded-xl bg-muted-bg p-1.5 px-3 pr-4 cursor-pointer relative hover:scale-106 transition-all ease-in-out duration-250'>
                        <i className="ph ph-arrow-left text-sm"></i>
                        <h1 className=' relative z-1'>Logout</h1>
                        <div className="w-full aspect-square bg-accent/90 fixed top-16 rounded-full left-0 blur-[1vh] group-hover:top-5 transition-all duration-350 ease-in-out"></div>
                    </div>

                    {/* <h1 className='font-dot font-bold text-xs uppercase border rounded-xl border-border-20 backdrop-blur-xs flex-1 text-center p-1.5 bg-muted-bg'>Ananya Chakarvarty</h1> */}

                    <div className='flex items-center gap-1 border backdrop-blur-xs overflow-hidden border-border-20 group rounded-xl bg-muted-bg p-1.5 px-2 pl-3 cursor-pointer relative hover:scale-106 transition-all ease-in-out duration-250'>
                        <i className="ph ph-download-simple text-sm"></i>
                        <h1 className=' relative z-1'>Export PDF</h1>
                        <i className="ph ph-caret-down text-md ml-2"></i>
                        <div className="w-full aspect-square bg-accent/90 fixed bottom-16 rounded-full left-0 blur-[1vh] group-hover:bottom-4 transition-all duration-350 ease-in-out"></div>
                    </div>

                </div>

                <div className='flex flex-col gap-1 flex-1'>
                    <div className='flex items-center gap-3'>
                        <p className="relative tracking-tighter text-xs text-muted-text">Rank #1</p>
                    </div>

                    <h1 className='text-5xl md:text-7xl font-dot font-bold tracking-tight uppercase'>Ananya Chakarvarty</h1>

                    <div className='flex items-center gap-2'>
                        <div className='border cursor-pointer text-[10px] bg-muted-bg p-0.5 px-1.5 border-border-10 dark:border-border-20 rounded-lg flex items-center gap-1 '>
                            <i className='ph ph-git-diff'></i>
                            <p>Compare</p>
                        </div>

                        <div className='border cursor-pointer text-[10px] bg-muted-bg p-0.5 px-1.5 border-border-10 dark:border-border-20 rounded-lg flex items-center gap-1 '>
                            <i className='ph ph-share-network'></i>
                            <p>Share</p>
                        </div>
                    </div>
                </div>

                <div className='flex justify-between gap-1 w-full hidden'>
                    <div className='flex flex-col gap-1 flex-1'>
                        <div className='flex items-center gap-3'>
                            <p className="relative tracking-tighter text-xs text-muted-text md:text-base">Rank #1</p>
                        </div>

                        <h1 className='text-5xl md:text-7xl font-dot font-bold tracking-tight uppercase'>Ananya Chakarvarty</h1>

                        <div className='flex items-center gap-2'>
                            <div className='border cursor-pointer text-[10px] md:text-xs bg-muted-bg p-0.5 md:p-1 md:px-2.5 px-1.5 border-border-10 dark:border-border-20 rounded-lg flex items-center gap-1 '>
                                <i className='ph ph-git-diff'></i>
                                <p>Compare</p>
                            </div>

                            <div className='border cursor-pointer text-[10px] md:text-xs bg-muted-bg p-0.5 md:p-1 md:px-2.5 px-1.5 border-border-10 dark:border-border-20 rounded-lg flex items-center gap-1 '>
                                <i className='ph ph-share-network'></i>
                                <p>Share</p>
                            </div>
                        </div>
                    </div>

                    <div className='flex items-center flex-col gap-2 tracking-tight text-xs md:text-sm relative w-32 pt-4'>
                        <div className='flex w-full items-center gap-2 border justify-center backdrop-blur overflow-hidden border-border-20 group rounded-xl bg-muted-bg p-1.5 px-3 pr-4 cursor-pointer relative hover:scale-106 transition-all ease-in-out duration-250'>
                            <i className="ph ph-arrow-left text-sm"></i>
                            <h1 className=' relative z-1'>Logout</h1>
                            <div className="w-full aspect-square bg-accent/90 fixed top-16 rounded-full left-0 blur-[1vh] group-hover:top-5 transition-all duration-350 ease-in-out"></div>
                        </div>

                        <div className='flex items-center gap-1 w-full border backdrop-blur justify-center overflow-hidden border-border-20 group rounded-xl bg-muted-bg p-1.5 px-2 pl-3 cursor-pointer relative hover:scale-106 transition-all ease-in-out duration-250'>
                            {/* <i className="ph ph-download-simple text-sm"></i> */}
                            <h1 className=' relative z-1'>Export PDF</h1>
                            <i className="ph ph-caret-down text-md ml-2"></i>
                            <div className="w-full aspect-square bg-accent/90 fixed bottom-16 rounded-full left-0 blur-[1vh] group-hover:bottom-4 transition-all duration-350 ease-in-out"></div>
                        </div>
                    </div>
                </div>

                <div>
                    <div className='flex flex-col md:flex-row items-center justify-center md:justify-between md:gap-5 w-full'>
                        <div className='flex flex-col md:flex-row items-center justify-center md:justify-between gap-5 w-full'>
                            <div className='w-full grid grid-cols-2 gap-4 md:gap-3'>
                                {details.map((item, i) => (
                                    <div key={item.label ?? i} className='flex flex-col gap-0.5'>
                                        <div className='flex items-center'>
                                            <h1 className='text-xs md:text-sm font-dot text-muted-text uppercase'>{item.label}</h1>
                                            {item.code && (
                                                <span className='text-[1vh] backdrop-blur-xs md:text-[1.1vh] ml-2 md:ml-3 rounded-full border-accent/40 md:border-accent/40 font-bold bg-muted-bg text-accent tracking-wider font-dot uppercase border p-1.5 py-0.5 md:p-2 md:py-0.5'>
                                                    {item.code}
                                                </span>
                                            )}
                                        </div>

                                        <div className='flex'>
                                            <span className='text-xs leading-3.5 tracking-tight md:text-lg md:leading-5 uppercase'>{item.value}
                                                {/* {item.code && (
                                    <span className='text-[1vh] backdrop-blur-xs md:text-xs ml-2 md:ml-3 rounded-full border-accent/40 md:border-accent/40 font-bold bg-muted-bg text-accent tracking-wider font-dot uppercase border p-1.5 py-0.5 md:p-2 md:py-1'>
                                        {item.code}
                                    </span>
                                )} */}
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className='flex mt-4 flex-col items-center justify-center'>
                            <h1 className='text-2xl font-dot pb-3'>Cumulative GPA</h1>
                            <h1 className="text-9xl font-bold font-dot tracking-tight bg-linear-to-tr from-accent via-accent/90 to-text bg-clip-text text-transparent">
                                <AnimatedNumber duration={1000}>9.39</AnimatedNumber>
                            </h1>

                            <h1 className='text-lg font-dot pb-3 text-muted-text tracking-tighter'>Out of 10.00</h1>
                        </div>
                    </div>

                    {/* Sem Select */}
                    <div className='flex gap-2 flex-wrap mt-4 md:mt-0'>
                        {semOptions.map((item, i) => (
                            <div key={i} onClick={() => setSelect(item)}
                                className={` w-fit group p-1 px-2 md:p-1 rounded-xl backdrop-blur-xs overflow-hidden md:px-2 cursor-pointer transition-all ease-in-out duration-250 hover:scale-110
                            ${select === item ? 'bg-accent border-border-10 text-bg' : 'bg-muted-bg dark:border-border-20 border-border-10 border'}`}>
                                <h1 className='text-xs md:text-sm font-dot uppercase tracking-wide whitespace-nowrap relative backdrop-blur-0 z-9'>{item}</h1>
                                <div className="w-full aspect-square bg-accent fixed top-16 rounded-full left-0 z-1 blur-[1vh] group-hover:top-4 transition-all duration-350 ease-in-out"></div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className='md:flex grid grid-cols-2 md:gap-3 gap- relative'>
                    {semMarks.map((item) => (
                        <div key={item.label}
                            className=" nth-[1]:rounded-br-none nth-[2]:rounded-bl-none nth-[3]:rounded-tr-none nth-[4]:rounded-tl-none
                 nth-[1]:border-b-0 nth-[2]:border-l-0 nth-[3]:border-r-0 nth-[4]:border-t-0
                w-full group flex flex-col p-4 justify-center gap-1 items-center border border-border-10 dark:border-border-20 rounded-3xl backdrop-blur-xs py-4 bg-muted-bg overflow-hidden">

                            <p className="text-xs md:text-sm uppercase pb-2 relative z-9 font-bold">{item.label}</p>
                            <h1 className="text-5xl md:text-7xl font-bold relative z-9 tracking-tight uppercase font-dot text-accent">
                                {item.value}
                                {item.outOf && (
                                    <span className='text-sm md:text-xl text-muted-text font-normal tracking-normal'>{item.outOf}</span>
                                )}
                            </h1>
                            <p className="text-xs text-muted-text md:text-sm pt-2 relative z-9 leading-3">{item.subHead}</p>
                        </div>
                    ))}
                </div>



                <div className='md:flex justify-between gap-4'>
                    <OverAllGD />
                    <GradeDistribution />
                </div>

                <MyBar />


                <div className='w-full borde left-0 backdrop-blur-2xl bg-b'>
                    <div className='mb-4'>
                        <h1 className='font-bold font-dot tracking-tight text-3xl capitalize '>Semester-Detailed Results</h1>
                        <p className='text-xs md:text-sm text-muted-text'>Showing all {subjects.length} subjects</p>
                    </div>

                    <div className='border border-border-20 p-1 rounded-full bg-muted-bg flex w-fit items-center mb-4'>
                        {['All', 'Theory', 'Practical', 'Reappear'].map((item, i) => (
                            <div onClick={() => setBtn(item)} className={` p-1 px-2.5 rounded-xl relative `}>
                                <h1 className='text-xs relative z-1'>{item}</h1>
                                <div className={`absolute rounded-full w-full h-full left-0 top-0 transition-all ease-in-out duration-120  ${btn === item ? 'bg-accent border border-border-20' : 'bg-transparent border-transparent'}`}></div>
                            </div>
                        ))}
                    </div>

                    <div className=' h-auto overflow-clip'>
                        <div className={`grid grid-cols-[4fr_0.3fr_0.3fr_0.3fr_0.3fr_0.3fr] gap-2 font-bold text-xs text-text-muted p-2 py-3 px-3 rounded-2xl border border-border-10 bg-muted-bg`}>
                            <h1>Subject</h1>
                            <h1 className="text-center">Cre</h1>
                            <h1 className="text-center">Int</h1>
                            <h1 className="text-center">Ext</h1>
                            <h1 className="text-center">Tot</h1>
                            <h1 className="text-center">Gra</h1>
                        </div>

                        {subjects.map((item, index) => (
                            <div key={index} className={`grid text-xs grid-cols-[3.4fr_0.3fr_0.3fr_0.3fr_0.3fr_0.3fr] gap-2 items-center py-2 px-3 border-b border-l border-r rounded-2xl border-border-10 hover:bg-black/10`}>
                                <div className='flex flex-col items-start gap-0.5'>
                                    <div className='border border-border-20 rounded-md bg-muted-bg p-0.5 pb-0 text-[8px] px-1'>
                                        <h1 className="text-muted-text ">{item.paperCode}</h1>
                                    </div>
                                    <h1 className=" tracking-tight font-bold ">{item.subjectName}</h1>
                                </div>
                                <h1 className="text-center text-muted-text ">{item.credits}</h1>
                                <h1 className="text-center text-muted-text ">{item.internal ?? '-'}</h1>
                                <h1 className="text-center text-muted-text">{item.external}</h1>
                                <h1 className="text-center font-bold">{item.total}</h1>
                                <div className="flex justify-center">
                                    <span className={`font-bold px- text-xs rounded ${item.grade === 'O' ? 'bg-yellow-60 text-yellow-300' : 'text-green-900'}`}>{item.grade}</span>
                                </div>
                            </div>
                        ))}

                    </div>

                    <div className='rounded-3xl border border-border-10 bg-muted-bg h-auto overflow-clip relative z-9999 hidden'>
                        <div className={`grid grid-cols-[0.6fr_2.2fr_0.3fr_0.3fr_0.3fr_0.2fr_0.3fr] gap-2 bg-bg font-bold text-xs text-text-muted p-2 py-3 px-3`}>
                            <h1 className='pl-1'>Code</h1>
                            <h1>Subject</h1>
                            <h1 className="text-center">Cre</h1>
                            <h1 className="text-center">Int</h1>
                            <h1 className="text-center">Ext</h1>
                            <h1 className="text-center">Tot</h1>
                            <h1 className="text-center">Gra</h1>
                        </div>

                        {subjects.map((item, index) => (
                            <div key={index} className={`grid text-xs grid-cols-[0.5fr_1.8fr_0.28fr_0.28fr_0.28fr_0.2fr_0.3fr] gap-0.5 items-center py-2 px-3 border-t border-border-20 hover:bg-black/10`}>
                                <h1 className="pl- text-muted-text ">{item.paperCode}</h1>
                                <h1 className=" tracking-tight ">{item.subjectName}</h1>
                                <h1 className="text-center text-text-muted ">{item.credits}</h1>
                                <h1 className="text-center text-text-muted ">{item.internal ?? '-'}</h1>
                                <h1 className="text-center text-text-muted">{item.external}</h1>
                                <h1 className="text-center font-bold">{item.total}</h1>
                                <div className="flex justify-center">
                                    <span className={`font-bold px- text-xs rounded ${item.grade === 'O' ? 'bg-yellow-60 text-yellow-300' : 'text-green-900'}`}>{item.grade}</span>
                                </div>
                            </div>
                        ))}

                    </div>
                </div>

                <div class="flex items-center justify-center gap-4 tracking-tight font-bold text-sm">
                    <div class="border backdrop-blur overflow-hidden border-border-20 group rounded-xl bg-muted-bg p-1.5 px-2.5 cursor-pointer relative hover:scale-106 transition-all ease-in-out duration-250 active:scale-96">
                        <h1 class=" relative z-1 text-xs md:text-sm">Check Another Result</h1>
                        <div class="w-full aspect-square bg-accent fixed top-16 rounded-full left-0 blur-[1vh] group-hover:top-4 transition-all duration-350 ease-in-out"></div>
                    </div>
                    <div class="border backdrop-blur overflow-hidden border-accent/40 text-accent group rounded-xl bg-muted-bg p-1.5 px-2.5 cursor-pointer relative hover:scale-106 transition-all ease-in-out duration-250 active:scale-96">
                        <h1 class=" relative z-1 text-xs md:text-sm">View Leaderboard</h1>
                        <div class="w-full aspect-square bg-accent fixed bottom-16 rounded-full left-0 blur-[1vh] group-hover:bottom-4 transition-all duration-350 ease-in-out"></div>
                    </div>
                </div>
            </div>
        </div>
    )
}
