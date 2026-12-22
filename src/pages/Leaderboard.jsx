import React, { useState } from 'react'
import std from '../components/data/std.json'
import AnimatedNumber from '../components/animations/AnimatedNumber'
import { p } from '../components/study-resources/p';

export default function Leaderboard() {
    const semOptions = ['Over All', 'Sem 1', 'Sem 2', 'sem 3', 'Reset', ...std.semesters.map((item) => `Sem ${item.semester + 3}`)]
    const [select, setSelect] = useState('Over All')
    const [open, setOpen] = useState(false)
    const [slide, setSilde] = useState('All')
    const [compare, setCompare] = useState(false)
    const profileImg = {
        boy: [1, 2, 3, 4, 5, 6],
        girl: [1, 2, 3, 4, 5],
    }

    const top3 = [
        { rank: 1, name: 'Ananya Chakarvarty', cgpa: 9.99, img: 'girl-3.png' },
        { rank: 2, name: 'Yash Singh Bisht', cgpa: 9.99, img: 'boy-1.png' },
        { rank: 3, name: 'Athira Shaji', cgpa: 9.99, img: 'girl-2.png' }
    ]

    const leaderboard = [
        { enrollmentNo: "03990302024", name: "Yash Singh Bisht", marks: "8202 / 8600", gpa: 8.43, percentage: "95.37%", total: 8202, rank: 1, image: "/profile/boy-1.png" },
        { enrollmentNo: "02780302024", name: "Ananya Verma", marks: "8154 / 8600", gpa: 8.38, percentage: "94.81%", total: 8154, rank: 2, image: "/profile/girl-1.png" },
        { enrollmentNo: "04120302024", name: "Rohit Malhotra", marks: "8090 / 8600", gpa: 8.32, percentage: "94.07%", total: 8090, rank: 3, image: "/profile/boy-2.png" },
        { enrollmentNo: "01950302024", name: "Priya Nair", marks: "8021 / 8600", gpa: 8.25, percentage: "93.27%", total: 8021, rank: 4, image: "/profile/girl-2.png" },
        { enrollmentNo: "03340302024", name: "Aditya Kumar", marks: "7988 / 8600", gpa: 8.21, percentage: "92.88%", total: 7988, rank: 5, image: "/profile/boy-3.png" },
        { enrollmentNo: "02210302024", name: "Sneha Kapoor", marks: "7945 / 8600", gpa: 8.17, percentage: "92.38%", total: 7945, rank: 6, image: "/profile/girl-3.png" },
        { enrollmentNo: "04560302024", name: "Karan Mehta", marks: "7902 / 8600", gpa: 8.12, percentage: "91.88%", total: 7902, rank: 7, image: "/profile/boy-4.png" },
        { enrollmentNo: "01670302024", name: "Ishita Gupta", marks: "7864 / 8600", gpa: 8.08, percentage: "91.44%", total: 7864, rank: 8, image: "/profile/girl-4.png" },
        { enrollmentNo: "03810302024", name: "Vikram Singh", marks: "7820 / 8600", gpa: 8.03, percentage: "90.93%", total: 7820, rank: 9, image: "/profile/boy-5.png" },
        { enrollmentNo: "02490302024", name: "Riya Chauhan", marks: "7785 / 8600", gpa: 8.00, percentage: "90.52%", total: 7785, rank: 10, image: "/profile/girl-5.png" },
        { enrollmentNo: "04030302024", name: "Arjun Reddy", marks: "7742 / 8600", gpa: 7.95, percentage: "90.02%", total: 7742, rank: 11, image: "/profile/boy-6.png" },
        { enrollmentNo: "01280302024", name: "Meera Iyer", marks: "7698 / 8600", gpa: 7.90, percentage: "89.51%", total: 7698, rank: 12, image: "/profile/girl-1.png" },
        { enrollmentNo: "03650302024", name: "Devansh Joshi", marks: "7654 / 8600", gpa: 7.86, percentage: "89.00%", total: 7654, rank: 13, image: "/profile/boy-1.png" },
        { enrollmentNo: "02970302024", name: "Ananya Charvarty", marks: "7601 / 8600", gpa: 7.80, percentage: "88.38%", total: 7601, rank: 14, image: "/profile/girl-2.png" },
    ]

    const getStdDetail = (std) => [
        { name: 'Enrollment', sub: std.enrollmentNo },
        { name: 'College', sub: 'IITM' },
        { name: 'Branch', sub: 'BCA' },
        { name: 'Marks', sub: std.marks },
        { name: 'Percentage', sub: std.percentage },
        { name: 'Rank', sub: std.rank },
    ]

    const details = [
        { label: "Enrollment No.", value: std.enrollmentNo ?? "—" },
        { label: "Year of admission", value: std.yearOfAdmission ?? "—" },
        { label: "Institute", value: std.institute ?? "—", code: '903' },
        { label: "Program", value: std.program ?? "—", code: '020' },
    ]

    return (
        <div className='flex items-center justify-center'>
            <div className='px-4 w-full max-w-7xl bg-bg relative'>

                {/* Heading */}
                < div className='' >
                    <h1 className='font-bold text-6xl md:text-8xl tracking-tighter leading-13 md:leading-40'>Rank Leaderboard</h1>
                    <p className='text-xs md:text-[16px] tracking-tigh mt-2 leading-3 md:leading-4 relative z-2 text-muted-text'>
                        We only take your data when you allow us to take it and this leaderboard show only those student marks who allowed it to show on leaderboard.
                    </p>
                </div >

                <div className=' w-full flex items-center justify-center flex-col'>

                    <div className='flex flex-col items-center justify-center mb-10'>
                        <div className=' grid grid-cols-3 w-full'>
                            {top3.map((item, i) => (
                                <div key={i} className='flex items-center relative'>
                                    <h1 className='text-[16vh] md:text-[30vh] font-bold text-transparent bg-linear-to-br from-accent to-bg bg-clip-text pl-2 md:leadin'>{item.rank}</h1>
                                    <div className="w-26 md:w-56 top-20 md:top-30 shrink-0 flex items-center justify-center overflow-hidden absolute right-0 md:left-20">
                                        <img src={`profile/${item.img}`} />
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className='grid grid-cols-3 gap-3 md:w-5xl'>
                            {top3.map((item, i) => (
                                <div key={i} className='bor rounded-2xl border-border-10 flex flex-col bg-muted-b'>
                                    <h1 className='text-2xl font-bold tracking-tight font-dot text-center'>{item.cgpa}</h1>
                                    <h1 className='text-lg md:text-3xl font-bold font-dot tracking-tight leading-6 my-2 uppercase text-center'>{item.name}</h1>
                                    {/* <p className='text-muted-text text-sm text-center'>CGPA</p> */}
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className='border w-full p-4 rounded-4xl mb-4 border-border-20 bg-muted-bg'>

                        <div className='flex items-center gap-2 md:gap-4 mb-4 w-full'>
                            <div className='border rounded-full border-border-10 h-10 flex items-center flex-1 px-3 md:w-sm bg-muted-bg'>
                                <i className="ph ph-magnifying-glass mr-2 text-lg cursor-pointer"></i>
                                <input className='outline-0 text-xs capitalize w-full ' type="text" placeholder='Name / Enrollment Number' />
                                <i className="ph ph-x text-sm cursor-pointer text-muted-text hover:text-black/70"></i>
                            </div>

                            <div className='border rounded-full border-border-10 h-10 flex items-center px-4 bg-muted-bg gap-2'>
                                <h1 className='text-xs md:text-sm font-dot uppercase tracking-wide whitespace-nowrap text-muted-text'>Students</h1>
                                <h1 className='text-xs md:text-sm uppercase font-dot font-black whitespace-nowrap'>{leaderboard.length}</h1>
                            </div>
                        </div>

                        <div className='flex items-center gap-3 md:gap-4 mb-4 w-full'>
                            <div className='border rounded-2xl border-border-10 h-10 flex items-center flex-1 px-3 md:w-sm bg-muted-bg'>
                                <i className="ph ph-building-apartment mr-2 text-lg cursor-pointer text-muted-text"></i>
                                <input className='outline-0 text-xs capitalize w-full ' type="text" placeholder='All Colleges' />
                                <i className="ph ph-caret-down text-md cursor-pointer text-muted-text hover:text-black/70"></i>
                            </div>


                            <div className='border rounded-2xl border-border-10 h-10 flex items-center flex-1 px-3 md:w-sm bg-muted-bg'>
                                <i className="ph ph-book-open mr-1 text-lg text-muted-text cursor-pointer"></i>
                                <select className='w-full text-xs outline-0'>
                                    <i className="ph ph-book-open mr-2 text-lg cursor-pointer"></i>
                                    <option value="bca">All</option>
                                    {p.map((item) => (
                                        <option value="bca">{item.code} ({item.name})</option>
                                    ))}
                                </select>
                            </div>

                        </div>



                        <div className='flex gap-2 flex-wrap'>
                            {semOptions.map((item, i) => (
                                <div key={i} onClick={() => setSelect(item)}
                                    className={` w-fit group p-1 pt-1.5 px-2 md:p-1 rounded-xl backdrop-blur-xs overflow-hidden md:px-2 cursor-pointer transition-all ease-in-out duration-250 hover:scale-110
                    ${select === item ? 'bg-accent border-border-10 text-bg' : 'bg-muted-bg dark:border-border-20 border-border-10 border'}`}>
                                    <h1 className='text-xs md:text-sm font-dot uppercase tracking-wide whitespace-nowrap relative backdrop-blur-0 z-9'>{item}</h1>
                                    <div className="w-full aspect-square bg-accent fixed top-16 rounded-full left-0 z-1 blur-[1vh] group-hover:top-4 transition-all duration-350 ease-in-out"></div>
                                </div>
                            ))}
                        </div>

                        <div className='mt-2'>
                            <h1>Reset</h1>
                        </div>
                    </div>

                    <div className='flex flex-col gap-2 w-full'>
                        {leaderboard.map((std, i) => (
                            <div
                                key={std.enrollmentNo}
                                value={std.enrollmentNo}
                                onClick={() => setOpen(true)}
                                className={`border border-border-20 rounded-3xl w-full p-3 px-4 pl-2.5 md:px-4 transition-all ease-in-out duration-300 cursor-pointer group flex items-center justify-between
            ${i === 1 ? 'border-bord border-accent bg-muted-bg' : 'bg-muted-bg'}`}>

                                <div className="flex items-center gap-2 min-w-0">
                                    <div className="w-10 h-10 shrink-0 hidden md:flex rounded-full border border-border-20 bg-bg items-center justify-center overflow-hidden relative">
                                        <h1 className="text-[4.5vh] font-dot font-bold">{std.rank}</h1>
                                    </div>

                                    <div className="w-12 h-12 shrink-0 flex items-center justify-center overflow-hidden relative">
                                        <img src={std.image} alt={std.name} />
                                    </div>

                                    <div className="flex-1 min-w-0 overflow-hidden text-left">
                                        <div className='flex items-center gap-1.5'>
                                            <p className="text-xs font-dot text-muted-text md:hidden">#{i + 1}</p>
                                            <p className="text-xs font-dot text-muted-text md:hidden">IITM</p>
                                            <p className="text-xs font-dot text-muted-text md:hidden">BCA</p>
                                            {i === 1 && (
                                                <p className="text-[10px] font-dot md:hidden text-accen tracking-widest border border-border-10 rounded-lg bg-accent px-1.5 pt-0.5 leading-3.5">YOU</p>
                                            )}
                                        </div>
                                        <h1 className="text-2xl md:text-3xl font-dot font-bold uppercase tracking-tight truncate" title={std.name}>{std.name}</h1>
                                        <p className="text-sm font-dot text-muted-text hidden md:block">IITM | BCA</p>
                                    </div>
                                </div>

                                <div className="text-right whitespace-nowrap">
                                    <h1 className="text-2xl md:text-4xl font-dot font-bold">{std.gpa}</h1>
                                    <p className="text-xs md:text-sm font-dot text-muted-text">SGPA</p>
                                </div>

                            </div>
                        ))}
                    </div>
                </div>

                <div onClick={() => setOpen(false)} className={`fixed inset-0 z-999999 transition-opacity bg-bg/40 backdrop-blur-xs ease-in-out duration-500 pointer-events-none ${open ? 'opacity-100' : 'pointer-events-none opacity-0'}`}></div>

                <div className={`fixed z-999999 left-1/2 -translate-x-1/2 border-t border-border-10 rounded-t-4xl h-130 w-full md:w-xl bg-bg p-6 py-4 flex flex-col items-center transition-all ease-in-out duration-500 ${open === true ? 'bottom-0' : '-bottom-150'}`}>
                    <i onClick={() => setOpen(false)} className='ph ph-x cursor-pointer border-t border-l border-border-10 p-2 rounded-full bg-muted-bg text-muted-text absolute top-4 right-4'></i>

                    <div className='flex items-center justify-center w-full mb-4 bor '>
                        <div className='w-18 border-t-3 border-muted-text rounded-2xl'></div>
                    </div>

                    <div className=''>
                        <div className="flex items-center gap-3 min-w-0 ">
                            <div className="w-10 h-10 shrink-0 hidden md:flex rounded-full border border-border-20 bg-bg items-center justify-center overflow-hidden relative">
                                <h1 className="text-[4.5vh] font-dot font-bold">1</h1>
                            </div>

                            <div className="w-20 shrink-0 flex items-center justify-center relative cursor-pointer">
                                <img src='profile/girl-3.png' />

                                <div className='border border-bg shrink-0 text-[12px] absolute right-0 bottom-0 rounded-full bg-accen text-muted-text w-4 h-4 flex items-center justify-center backdrop-blur-xs'>
                                    <i className='ph ph-pencil-simple'></i>
                                </div>
                            </div>

                            <div className="flex-1 min-w-0 overflow-hidden text-left">
                                <div className='fle items-center gap-3'>
                                    <p className="relative tracking-tighter text-xs text-muted-text">Rank #1</p>
                                    <h1 className="text-2xl md:text-3xl font-dot font-bold uppercase tracking-tight truncate" title={std.name}>Athira Shaji</h1>
                                    <p className="text-sm font-dot text-muted-text hidden md:block">IITM | BCA</p>
                                </div>
                                <div className='flex items-center gap-2'>
                                    <div onClick={() => setCompare(true)} className='border cursor-pointer text-[9px] bg-muted-bg p-0.5 px-1.5 border-border-10 dark:border-border-20 rounded-lg flex items-center gap-1 '>
                                        <i className='ph ph-git-diff'></i>
                                        <p>Compare</p>
                                    </div>

                                    <div className='border cursor-pointer text-[9px] bg-muted-bg p-0.5 px-1.5 border-border-10 dark:border-border-20 rounded-lg flex items-center gap-1 '>
                                        <i className='ph ph-share-network'></i>
                                        <p>Share</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className='w-full grid grid-cols-2 gap-4 md:gap-3 mt-4 '>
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

                                    <span className='text-xs leading-3.5 tracking-tight md:text-sm md:leading-4 uppercase'>{item.value}</span>
                                </div>
                            ))}
                        </div>

                        <div className='flex mt-4 flex-col items-center justify-center '>
                            <h1 className='text-lg font-dot pb-3'>Cumulative GPA</h1>
                            <h1 className="text-8xl font-bold font-dot tracking-tight bg-linear-to-tr from-accent via-accent/90 to-text bg-clip-text text-transparent">
                                <AnimatedNumber duration={1000}>4.59</AnimatedNumber>
                            </h1>
                            <h1 className='text-sm font-dot pb-3 text-muted-text'>Out of 10.00</h1>
                        </div>

                        <div className='flex gap-2 flex-wrap mt-3 '>
                            {semOptions.map((item, i) => (
                                <div key={i} onClick={() => setSelect(item)}
                                    className={`border-t border-l border-r w-fit group p-1 px-2 md:p-1 rounded-xl backdrop-blur-xs overflow-hidden md:px-2 cursor-pointer relative z-9999999 transition-all ease-in-out duration-250 hover:scale-110
                            ${select === item ? 'bg-accent border-border-10 text-bg dark:text-text' : 'bg-muted-bg border-border-10'}`}>
                                    <h1 className='text-xs md:text-sm font-dot uppercase tracking-wide whitespace-nowrap relative backdrop-blur-0 z-9'>{item}</h1>
                                    <div className="w-full aspect-square bg-accent fixed top-16 rounded-full left-0 z-1 blur-[1vh] group-hover:top-4 transition-all duration-350 ease-in-out"></div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className='fixed inset-0 bottom-0 left-0 flex items-end justify-center bg-bg/40 backdrop-blur-xs z-99999999 hidden p-4 '>
                    <div className='border border-border-20 rounded-4xl h-100 w-full bg-bg p-5 py-5 relative flex flex-col gap-4 overflow-scroll scrollbar-none'>
                        <i className='ph ph-x border-t border-l border-border-10 p-2 rounded-full bg-muted-bg text-muted-text absolute top-4 right-4'></i>

                        <div className=''>
                            <h1 className='text-2xl tracking-tighter leading-6 font-bold'>Choose Profile Avatar</h1>
                            <p className='text-xs text-muted-text'>Select a predefined avatar shown on the leaderboard.</p>
                        </div>

                        <div className='border p-2 border-border-20 rounded-3xl bg-muted-bg flex items-center gap-2'>
                            <div className='w-16 h-16'>
                                <img className='w-full h-full' src="profile/boy-3.png" />
                            </div>
                            <div>
                                <h1 className='font-bold font-dot text-2xl uppercase'>Yash singh bisht</h1>
                                <div className='flex gap-1 items-center'>
                                    <p className='text-muted-text text-xs'>Sunny</p>
                                    <div className='w-1 h-1 rounded-full bg-accent shrink-0'></div>
                                    <p className='text-muted-text text-xs'>03990302024</p>
                                </div>
                            </div>
                        </div>

                        <div className='border w-full p-1.5 rounded-3xl border-border-20 bg-muted-bg flex justify-around'>
                            {[{ name: 'All', qt: '10' }, { name: 'Girls', qt: '5' }, { name: 'Boys', qt: '6' },].map((item) => (
                                <div onClick={() => setSilde(item.name)} className={`flex items-start gap-1 border flex-1 justify-center rounded-2xl  p-1.5 ${slide === item.name ? 'bg-accent border-border-20' : 'border-transparent'}`}>
                                    <h1 className='text-sm tracking-tight'>{item.name}</h1>
                                    <p className='text-xs text-muted-text'>{item.qt}</p>
                                </div>
                            ))}
                        </div>

                        <div className=''>
                            <div className='grid grid-cols-4 gap-2'>
                                {profileImg.boy.map((item, i) => (
                                    <div className='flex flex-col items-center justify-center'>
                                        <div key={i} className='cursor-pointer hover:scale-110 w-16 h-16 active:scale-80 transition-all ease-in-out duration-200'>
                                            <img className='w-full h-full' src={`/profile/boy-${item}.png`} />
                                        </div>
                                        <h1 className='text-xs text-muted-text fon text-center'>Rosy</h1>
                                    </div>

                                ))}
                            </div>

                            <div className='grid grid-cols-4 gap-3'>
                                {profileImg.girl.map((item, i) => (
                                    <div key={i} className='cursor-pointer hover:scale-110 w-18 h-18 active:scale-80 transition-all ease-in-out duration-200 border'>
                                        <img className='w-full h-full' src={`/profile/boy-${item}.png`} />
                                        <h1 className='text-xs text-center'>Rosy</h1>
                                    </div>
                                ))}
                            </div>
                        </div>

                    </div>
                </div>

                <div onClick={() => setCompare(false)} className={`fixed inset-0 z-999999 transition-opacity bg-bg/60 backdrop-blur-xs ease-in-out duration-300 pointer-events-none ${compare ? 'opacity-100' : 'pointer-events-none opacity-0'}`}></div>
                {compare && (
                    <div className={`${compare === true ? 'bottom-0 -translate-y-1/2' : '-bottom-150'} transition-all ease-in-out duration-500 fixed w-full left-0 px-4 z-99999999 ${compare === true ? 'bottom-0' : '-bottom-150'}`}>
                        <div className={`border dark:border-border-20 border-border-20 rounded-4xl pb-6 w-full h-110 bg-bg p-6 pt-4 relative flex flex-col items-center overflow-scroll scrollbar-none`}>
                            <i onClick={() => setCompare(false)} className='ph ph-x border-t border-l border-border-10 backdrop-blur-xs p-2 rounded-full bg-muted-bg text-muted-text fixed z-99999999 top-44 right-8'></i>

                            <div className='flex flex-col w-full'>
                                <div className='flex flex-col items-center justify-center px-4'>
                                    <div className="flex items-center gap-2 min-w-0 w-full">
                                        <div className="w-16 shrink-0 flex items-center justify-center overflow-hidden relative">
                                            <img src='profile/girl-3.png' />
                                        </div>

                                        <div className="flex-1 min-w-0 overflow-hidden text-left">
                                            <p className="relative tracking-tighter text-xs text-muted-text">Rank #1</p>
                                            <h1 className="text-2xl md:text-3xl font-dot font-bold uppercase tracking-tight truncate" title={std.name}>Yash Singh Bisht</h1>
                                            <p className="text-sm font-dot text-muted-text hidden md:block">IITM | BCA</p>
                                        </div>
                                    </div>

                                    <div className='border-t border-l border-r text-[10px] bg-muted-bg p-0.5 px-1.5 border-border-10 dark:border-border-20 rounded-lg flex items-center gap-1'>
                                        <i className='ph ph-git-diff'></i>
                                        <p>Compare</p>
                                    </div>

                                    <div className="flex items-center gap-2 min-w-0 w-full ">
                                        <div className="flex-1 min-w-0 overflow-hidden text-right">
                                            <p className="relative tracking-tighter text-xs text-muted-text">Rank #100</p>
                                            <h1 className="text-2xl md:text-3xl font-dot font-bold uppercase tracking-tight truncate" title={std.name}>pratham sharma</h1>
                                            <p className="text-sm font-dot text-muted-text hidden md:block">IITM | BCA</p>
                                        </div>

                                        <div className="w-16 shrink-0 flex items-center justify-center overflow-hidden relative">
                                            <img src='profile/girl-3.png' />
                                        </div>
                                    </div>
                                </div>

                                {/* <div className='flex items-center justify-center mb-4'>
                <div className='border-t border-l border-r text-[10px] bg-muted-bg p-0.5 px-1.5 border-border-10 dark:border-border-20 rounded-lg flex items-center gap-1'>
                    <i className='ph ph-git-diff'></i>
                    <p>Compare</p>
                </div>
            </div>

            <div className='flex items-center justify-between'>
                <div className="flex items-center gap-2 min-w-0 w-full">
                    <div className="w-16 shrink-0 flex items-center justify-center overflow-hidden relative">
                        <img src='profile/girl-3.png' />
                    </div>

                    <div className="flex-1 min-w-0 overflow-hidden text-left">
                        <p className="relative tracking-tighter text-[10px] text-muted-text">Rank #1</p>
                        <h1 className="text leading-5 md:text-3xl font-dot font-bold uppercase tracking-tight" title={std.name}>Yash SIngh Bisht</h1>
                        <p className="text-sm font-dot text-muted-text hidden md:block">IITM | BCA</p>
                    </div>
                </div>

                <div className="flex items-center gap-2 min-w-0 w-full ">
                    <div className="flex-1 min-w-0 overflow-hidden text-right">
                        <p className="relative tracking-tighter text-[10px] text-muted-text">Rank #100</p>
                        <h1 className="text leading-5 md:text-3xl font-dot font-bold uppercase tracking-tight" title={std.name}>Ananya Chakaravaty</h1>
                        <p className="text-sm font-dot text-muted-text hidden md:block">IITM | BCA</p>
                    </div>

                    <div className="w-16 shrink-0 flex items-center justify-center overflow-hidden relative">
                        <img src='profile/boy-3.png' />
                    </div>
                </div>
            </div> */}


                                <div className='w-full mt-6 flex flex-col gap-4'>

                                    <div>
                                        <div className='flex justify-between items-end'>
                                            <h1 className='text-xl tracking-tight font-bold font-dot'>9.11</h1>
                                            <p className='text-xs tracking-tight text-muted-text'>Cumulative CGPA</p>
                                            <h1 className='text-xl tracking-tight font-bold font-dot'>8.82</h1>
                                        </div>
                                        <div className=' py-1 grid grid-cols-2 gap-4'>
                                            <div className='w-full rounded-full bg-muted-bg h-1 relative overflow-clip border-t border-r border-border-10/50'>
                                                <div className='w-10 rounded-full bg-accent h-full absolute left-0 top-0'></div>
                                            </div>
                                            <div className='w-full rounded-full bg-muted-bg h-1 relative overflow-clip border-b border-l border-border-10/50'>
                                                <div className='w-30 rounded-full bg-green-600 h-full absolute right-0 top-0'></div>
                                            </div>
                                        </div>
                                    </div>

                                    <div>
                                        <div className='flex justify-between items-end'>
                                            <h1 className='text-xl tracking-tight font-bold font-dot'>9.11</h1>
                                            <p className='text-xs tracking-tight text-muted-text'>Lastest CGPA</p>
                                            <h1 className='text-xl tracking-tight font-bold font-dot'>8.82</h1>
                                        </div>
                                        <div className=' py-1 grid grid-cols-2 gap-4'>
                                            <div className='w-full rounded-full bg-muted-bg h-1 relative overflow-clip border-t border-r border-border-10/50'>
                                                <div className='w-7 rounded-full bg-accent h-full absolute left-0 top-0'></div>
                                            </div>
                                            <div className='w-full rounded-full bg-muted-bg h-1 relative overflow-clip border-b border-l border-border-10/50'>
                                                <div className='w-22 rounded-full bg-green-600 h-full absolute right-0 top-0'></div>
                                            </div>
                                        </div>
                                    </div>

                                    <div>
                                        <div className='flex justify-between items-end'>
                                            <div className='flex items-end gap-2'>
                                                <h1 className='text-xl tracking-tight font-bold font-dot'>9.11</h1>
                                                <i className='ph ph-trend-up text-sm pb-1 text-accent'></i>
                                            </div>
                                            <p className='text-xs tracking-tight text-muted-text'>Equivalent %</p>
                                            <div className='flex items-end gap-2'>
                                                <i className='ph ph-trend-down text-sm pb-1 text-green-600'></i>
                                                <h1 className='text-xl tracking-tight font-bold font-dot'>6.11</h1>
                                            </div>
                                        </div>
                                        <div className=' py-1 grid grid-cols-2 gap-4'>
                                            <div className='w-full rounded-full bg-muted-bg h-1 relative overflow-clip border-t border-r border-border-10/50'>
                                                <div className='w-20 rounded-full bg-accent h-full absolute left-0 top-0'></div>
                                            </div>
                                            <div className='w-full rounded-full bg-muted-bg h-1 relative overflow-clip border-b border-l border-border-10/50'>
                                                <div className='w-18 rounded-full bg-green-600 h-full absolute right-0 top-0'></div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <h1 className='text- font-bold tracking-tight mt-6 pl-2'>Semester SGPA Comparison</h1>
                                <div className='border border-border-10 rounded-3xl p-4 mt-1 h-60 bg-muted-bg'>
                                </div>

                            </div>

                        </div>
                    </div>
                )}
            </div >
        </div>

    )
}
