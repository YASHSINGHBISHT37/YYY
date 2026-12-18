import { p } from '../study-resources/p';
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from '@/components/motion-primitives/accordion'
import std from './../data/std.json'
import React, { useState } from 'react'
import AnimatedNumber from '../animations/AnimatedNumber';
import Login from '../../pages/Login';
import Marquee from './Marquee';
import GradeDistribution from '../ipu-result/analysis/GradeDistribution';
import MyBar from '../ipu-result/analysis/MyBar';
import OverAllGD from '../ipu-result/analysis/OverAllGD';


export default function F({ showToggle = true, type = 'password' }) {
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

    const instituteList = [
        { id: 1, name: "Institute of Innovation and Technology and Management" },
        { id: 2, name: "Maharaja Agrasen Institute of Technology" },
        { id: 3, name: "Indira Gandhi Delhi Technical University for Women" },
        { id: 4, name: "Bhagwan Parshuram Institute of Technology" },
        { id: 5, name: "Guru Tegh Bahadur Institute of Technology" },
        { id: 6, name: "Maharaja Surajmal Institute of Technology" },
        { id: 7, name: "Vivekananda Institute of Professional Studies" },
        { id: 8, name: "Northern India Engineering College" },
    ];

    const programList = [
        { id: 1, name: "Bachelor of Computer Application" },
        { id: 2, name: "Bachelor of Technology (Computer Science)" },
        { id: 3, name: "Bachelor of Technology (Information Technology)" },
        { id: 4, name: "Bachelor of Business Administration" },
        { id: 5, name: "Master of Computer Application" },
        { id: 6, name: "Bachelor of Arts (Journalism & Mass Comm.)" },
        { id: 7, name: "Bachelor of Technology (Electronics & Comm.)" },
        { id: 8, name: "Master of Business Administration" },
    ];

    const details = [
        { label: "Enrollment No.", value: std.enrollmentNo ?? "—" },
        { label: "Year of admission", value: std.yearOfAdmission ?? "—" },
        { label: "Institute", value: std.institute ?? "—", code: '903' },
        { label: "Program", value: std.program ?? "—", code: '020' },
    ]

    const semOptions = ['Over All', 'Sem 1', 'Sem 2', 'sem 3', ...std.semesters.map((item) => `Sem ${item.semester + 3}`)]
    const [select, setSelect] = useState('Over All')
    const isOverAll = select === 'Over All'

    const semMarks = [
        { label: "marks", value: 8972, outOf: '/9000', subHead: "Total Marks Obtained in Sem - 3" },
        { label: "sgpa", value: "8.75", subHead: "Semester Grade Point Average" },
        { label: "percentage", value: "87.20", outOf: '%', subHead: "Percentage of Marks Obtained" },
        { label: "total credits", value: 24, subHead: "Total Credits for the Semester" },
    ]

    const top3 = [
        { rank: 1, name: 'Ananya Chakarvarty', cgpa: 9.99, img: 'girl-3.png' },
        { rank: 2, name: 'Yash Singh Bisht', cgpa: 9.99, img: 'boy-1.png' },
        { rank: 3, name: 'Athira Shaji', cgpa: 9.99, img: 'girl-2.png' }
    ]
    const streams = ['All Streams', 'Engineering', 'Computing', 'Management', 'Law', 'Arts & Media', 'Medical & Sciences', 'Design & Education']
    const [showPassword, setShowPassword] = useState(false)

    return (
        <div className='borde w-full h-full bg-bg mt-20 md:pt-30 flex flex-col justify-center items-center relative'>

            {/* LOGIN */}
            <div className='md:w-7xl p-4 flex flex-col h-screen pt-18 relative hidden'>

                <div className=' flex items-center justify-center  top-20 left-4 z-99 '>
                    <h1 className='font-extrabold leading-17 text-7xl tracking-tighter font-dot [word-spacing:-12px] text-accent'>One Click Alway <br /> From Your Result.</h1>
                </div>

                {/* <div className=' flex flex-col items-center justify-center'>
                    <h1 className='font-extrabold text-5xl tracking-tighter font-dot [word-spacing:-12px]'>GGSIPU Result Portal</h1>
                    <h1 className='text-sm text-muted-text tracking-tight'>One Click Alway From Your Result.</h1>
                </div> */}

                {/* <div className='flex items-center justify-center pr-0 gap-2 opacity-6 absolute'>
                    <Marquee speedd={3520} />
                    <Marquee direction='bottom' speedd={4800} />
                    <Marquee speedd={4000} />
                    <Marquee direction='left' speedd={3200} />
                    <Marquee speedd={4578} />   
                </div> */}


                <div className='md:w-md flex flex-col gap-4 borde px-2 '>
                    {/* Enrollment No. */}
                    <div >
                        <h1 className='text-sm font-dot px-2 mb-1.5'>Enrollment Number</h1>
                        <div className='border border-border-20 rounded-2xl text-sm relative overflow-hidden backdrop-blur-2xl group bg-muted-bg'>
                            <input className='outline-0 h-full w-full p-3 px-4 z-9 relative' type="text" placeholder='Enter Enrollment Number' />
                            <div className="w-full aspect-square bg-accent fixed top-30 rounded-full left-0 z-1 blur-[2vh] group-focus-within:top-8 transition-all duration-900 ease-in-out"></div>
                        </div>
                    </div>

                    {/* Password */}
                    <div>
                        <div className='flex items-center relative justify-between mb-1.5'>
                            <h1 className='text-sm font-dot px-2'>Password</h1>

                            <div className='relative group/pass flex items-center gap-1'>
                                <i className="ph ph-info text-sm cursor-pointer text-muted-text"></i>
                                <p className='text-xs tracking-tight text-muted-text'>Password help</p>

                                <div className='text-xs overflow-hidden text-text  absolute w-xl z-9999 bg-muted-bg backdrop-blur-xl rounded-xl border py-3.5 px-10 border-border-20 bottom-4 left-4 opacity-0 select-none group-active/pass:opacity-100  group-hover/pass:opacity-100 transition-all ease-in-out duration-300 pointer-events-none'>
                                    <li>Default password is your <b>Father's Full Name</b> in <b>CAPITAL LETTERS</b> with <b>Spaces</b></li>
                                    <li>Ensure space between words as per registered father's name</li>
                                    <li>3 Wrong attempts will lead to temporary account lockout. If locked, contact your college examination cell.</li>

                                    <div className="w-full aspect-square bg-[#fe330a]/86 fixed top-17 rounded-full left-0 -z-1 blur-[2vh] group-focus-within:top-0 transition-all duration-900 ease-in-out"></div>
                                </div>
                            </div>
                        </div>

                        <div className='border border-border-20 pr-4 rounded-2xl text-sm relative overflow-hidden backdrop-blur-2xl group bg-muted-bg flex items-center'>
                            <input className='outline-0 h-full w-full p-3 px-4 z-9 relative' type={showToggle ? (showPassword ? 'text' : 'password') : type} placeholder='Enter Password' />
                            <div className="w-full aspect-square bg-accent fixed top-30 rounded-full left-0 z-1 blur-[2vh] group-focus-within:top-8 transition-all duration-900 ease-in-out"></div>
                            {showToggle && (
                                <i onClick={() => setShowPassword((prev) => !prev)}
                                    className={`ph ${showPassword ? 'ph-eye' : 'ph-eye-closed'} cursor-pointer transition-all duration-900 ease-in-out`}>
                                </i>
                            )}
                        </div>
                    </div>

                    {/* Captch */}
                    <div className='relative'>
                        <h1 className='text-sm font-dot px-2 mb-1.5'>Captch</h1>
                        <div className='flex items-center gap-2'>
                            <div className='gap-2 grid grid-cols-2 items-center'>
                                <div className='border border-border-20 rounded-xl relative overflow-hidden backdrop-blur-2xl group bg-muted-bg flex items-center justify-center'>
                                    <img src="captch.png" className='h-full w-full object-cover' />
                                </div>

                                <div className='border border-border-20 rounded-2xl text-sm relative overflow-hidden backdrop-blur-2xl group bg-muted-bg'>
                                    <input className='outline-0 h-full w-full p-3 px-4 z-9 relative' type="text" placeholder='Enter CAPTCH' />
                                    <div className="w-full aspect-square bg-accent fixed top-30 rounded-full left-0 z-1 blur-[2vh] group-focus-within:top-8 transition-all duration-900 ease-in-out"></div>
                                </div>
                            </div>

                            <div className='border border-border-20 rounded-2xl text-lg relative overflow-hidden backdrop-blur-2xl group bg-muted-bg flex items-center justify-center w-14 aspect-square cursor-pointer'>
                                <i className="ph ph-arrows-clockwise relative z-9"></i>
                                <div className="w-6 aspect-square bg-accent fixed top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full left-1/2 z-1 blur-[1vh] group-focus-within:top-0 transition-all duration-900 ease-in-out"></div>
                            </div>
                        </div>
                    </div>

                    <h1 className=' text-sm font-dot z-9 text-accent'>Enter the captcha code shown in the image.</h1>

                    {/* Submit */}
                    <div className=' flex flex-col gap-2 pl-2'>
                        <label className="flex items-center gap-1 cursor-pointer select-none mt-6">
                            <input type="checkbox" defaultChecked className="peer sr-only" />

                            <div className="w-3.5 h-3.5 rounded-sm border border-border-20 bg-muted-bg flex items-center justify-center peer-checked:bg-accent peer-checked:border-accent peer-checked:[&>svg]:opacity-100 peer-focus-visible:ring-2 peer-focus-visible:ring-accent transition-all duration-200">
                                <svg className="w-2.5 h-2.5 text-white opacity-0 transition-opacity" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                                    <path d="m5 12 4 4L19 6" />
                                </svg>
                            </div>

                            <p className='text-xs'>I agree to the <u className='text-accent/90 underline-offset-1'>Terms</u> and <u className='text-accent/90 underline-offset-1'>Privacy Policy</u></p>
                        </label>

                        <div className='border border-border-20 text-text rounded-full p-1.5 cursor-pointer active:scale-95 bg-accent/90 text-sm relative overflow-hidden backdrop-blur-2xl group bg-blac transition-all duration-200 ease-in-out'>
                            <h1 className='text-center text-lg font-dot z-9 relative'>Login</h1>
                        </div>
                        <p className='text-center text-xs text-muted-text'>Data is fetched directly from GGSIPU Exam Portal.</p>
                    </div>
                </div>

            </div>

            {/* RESULT */}
            <div className='w-full md:w-7xl px-4 mb-60  flex flex-col gap-6'>

                {/* BTN */}
                <div className='w-full flex items-center justify-between gap-2 tracking-tight text-xs md:text-sm relative'>
                    <div className='flex items-center gap-2 border backdrop-blur overflow-hidden border-border-20 group rounded-xl bg-muted-bg p-1.5 px-3 pr-4 cursor-pointer relative hover:scale-106 transition-all ease-in-out duration-250'>
                        <i className="ph ph-arrow-left text-sm"></i>
                        <h1 className=' relative z-1'>Logout</h1>
                        <div className="w-full aspect-square bg-accent/90 fixed top-16 rounded-full left-0 blur-[1vh] group-hover:top-5 transition-all duration-350 ease-in-out"></div>
                    </div>

                    <div className='flex items-center gap-1 border backdrop-blur overflow-hidden border-border-20 group rounded-xl bg-muted-bg p-1.5 px-2 pl-3 cursor-pointer relative hover:scale-106 transition-all ease-in-out duration-250'>
                        <i className="ph ph-download-simple text-sm"></i>
                        <h1 className=' relative z-1'>Export PDF</h1>
                        <i className="ph ph-caret-down text-md ml-2"></i>
                        <div className="w-full aspect-square bg-accent/90 fixed bottom-16 rounded-full left-0 blur-[1vh] group-hover:bottom-4 transition-all duration-350 ease-in-out"></div>
                    </div>
                </div>

                <div>
                    <div className='flex items-center gap-3 mb-2'>
                        <p className="relative tracking-tighter text-xs text-muted-text">Rank #1</p>
                        <div className='border text-[10px] bg-muted-bg p-0.5 px-1.5 border-border-10 dark:border-border-20 rounded-lg'>
                            <p>Compare</p>
                        </div>
                    </div>

                    <h1 className='text-5xl md:text-7xl font-dot font-bold tracking-tight uppercase'>Ananya Chakarvarty</h1>
                </div>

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
                    {/* <TextShimmer className="text-9xl font-bold font-dot" duration={2}>9.39</TextShimmer> */}
                    <h1 className="text-9xl font-bold font-dot tracking-tight bg-linear-to-tr from-accent via-accent/90 to-text bg-clip-text text-transparent">
                        <AnimatedNumber duration={1000}>4.59</AnimatedNumber>
                    </h1>

                    <h1 className='text-lg font-dot pb-3 text-muted-text tracking-tighter'>Out of 10.00</h1>
                </div>

                {/* Sem Select */}
                <div className='flex gap-2 flex-wrap shrink-'>
                    {semOptions.map((item, i) => (
                        <div key={i} onClick={() => setSelect(item)}
                            className={` w-fit group p-1 px-2 md:p-1 rounded-xl backdrop-blur-xs overflow-hidden md:px-2 cursor-pointer transition-all ease-in-out duration-250 hover:scale-110
                                        ${select === item ? 'bg-accent border-border-10 text-bg' : 'bg-muted-bg dark:border-border-20 border-border-10 border'}`}>
                            <h1 className='text-xs md:text-sm font-dot uppercase tracking-wide whitespace-nowrap relative backdrop-blur-0 z-9'>{item}</h1>
                            <div className="w-full aspect-square bg-accent fixed top-16 rounded-full left-0 z-1 blur-[1vh] group-hover:top-4 transition-all duration-350 ease-in-out"></div>
                        </div>
                    ))}
                </div>

                <div className='md:flex grid grid-cols-2 md:gap-3 gap-3 relative'>
                    {semMarks.map((item) => (
                        <div key={item.label}
                            className=" nth-[1]:rounded-br-none nth-[2]:rounded-bl-none nth-[3]:rounded-tr-none nth-[4]:rounded-tl-none nth-[4]:rounded-br-none nth-[3]:rounded-bl-none nth-[2]:rounded-tr-none nth-[1]:rounded-tl-none w-full group flex flex-col p-4 justify-center gap-1 items-center border border-border-10 dark:border-border-20 rounded-3xl backdrop-blur-xs py-4 bg-muted-bg overflow-hidden">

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

                <OverAllGD/>

            

                <GradeDistribution/>

                <MyBar/>
            </div>

            {/* LEADERBOARD */}
            <div className='px-4 md:w-7xl'>

                {/* Heading */}
                <div className=''>
                    <h1 className='font-bold text-6xl md:text-9xl tracking-tighter leading-13 md:leading-26'>Rank Leaderboard</h1>
                    <p className='text-xs md:text-md tracking-tight md:tracking-normal mt-2 leading-3 md:leading-4 z-2 text-muted-text'>
                        We only take your data when you allow us to take it and this leaderboard show only those student marks who allowed it to show on leaderboard.
                    </p>
                </div>



                <div className=' w-full flex items-center justify-center flex-col'>

                    <div className='flex flex-col mt-4 md:mt-30 items-center justify-center mb-10'>
                        <div className=' grid grid-cols-3 w-full'>
                            {top3.map((item, i) => (
                                <div key={i} className='flex items-center relative'>
                                    <h1 className='text-[16vh] md:text-[30vh] font-bold text-transparent bg-linear-to-br from-accent to-bg bg-clip-text pl-2'>{item.rank}</h1>
                                    <div className="w-26 md:w-56 top-20 md:top-30 shrink-0 flex items-center justify-center overflow-hidden absolute right-0 md:left-20">
                                        <img src={`profile/${item.img}`} />
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className='grid grid-cols-3 gap-3 md:w-5xl'>
                            {top3.map((item, i) => (
                                <div className='bor rounded-2xl border-border-10 flex flex-col bg-muted-b'>
                                    <h1 className='text-lg md:text-3xl font-bold font-dot tracking-tight leading-6 my-2 uppercase text-center'>{item.name}</h1>
                                    <h1 className='text-2xl font-bold tracking-tight font-dot text-center'>{item.cgpa}</h1>
                                    <p className='text-muted-text text-sm text-center'>CGPA</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className='border w-full p-4 rounded-4xl mb-4 border-border-20 bg-muted-bg'>

                        <div className='flex items-center gap-2 md:gap-4 mb-4 w-full'>
                            <div className='border rounded-full border-border-10 h-10 flex items-center flex-1 px-3 md:w-sm bg-muted-bg'>
                                <i className="ph ph-magnifying-glass mr-2 text-lg cursor-pointer"></i>
                                <input className='outline-0 text-sm capitalize w-full ' type="text" placeholder='Name / Enrollment Number' />
                                {/* <i className="ph ph-x text-lg cursor-pointer text-muted-text hover:text-black/70"></i> */}
                            </div>

                            <div className='border rounded-full border-border-10 h-10 flex items-center px-4 bg-muted-bg gap-2'>
                                <h1 className='text-xs md:text-sm font-dot uppercase tracking-wide whitespace-nowrap text-muted-text'>Students</h1>
                                <h1 className='text-xs md:text-sm uppercase font-dot font-black whitespace-nowrap'>{leaderboard.length}</h1>
                            </div>
                        </div>

                        <div className='flex items-center gap-2 md:gap-4 mb-4 w-full'>
                            <div className='border rounded-full border-border-10 h-10 flex items-center flex-1 px-3 md:w-sm bg-muted-bg'>
                                <i className="ph ph-magnifying-glass mr-2 text-lg cursor-pointer"></i>
                                <input className='outline-0 text-sm capitalize w-full ' type="text" placeholder='All Colleges' />
                                <i className="ph ph-x text-lg cursor-pointer text-muted-text hover:text-black/70"></i>
                            </div>
                        </div>

                        <div className='flex gap-2 flex-wrap'>
                            {semOptions.map((item, i) => (
                                <div key={i} onClick={() => setSelect(item)}
                                    className={` w-fit group p-1 px-2 md:p-1 rounded-xl backdrop-blur-xs overflow-hidden md:px-2 cursor-pointer transition-all ease-in-out duration-250 hover:scale-110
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

                    <Accordion className='flex flex-col gap-2 md:w-5xl w-full'>
                        {leaderboard.map((std, i) => (
                            <AccordionItem
                                key={std.enrollmentNo}
                                value={std.enrollmentNo}
                                className={`border border-border-10 rounded-3xl w-full hover:scale-104 data-[expanded]:scale-104 data-[expanded]:my-1 pt-3 px-4 pl-2.5 md:px-4 transition-all ease-in-out duration-300 cursor-pointer group backdrop-blur-lg relative
                                ${i === 1 ? 'border-border-10 bg-muted-bg' : 'bg-muted-bg'}`}>

                                <AccordionTrigger className="w-full min-w-0 mb-4 cursor-pointer">
                                    <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 w-full min-w-0">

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
                                                        // <p className="text-[10px] font-dot md:hidden text-accen tracking-widest border border-border-10 rounded-lg bg-bg px-1 pt-0.5">YOU</p>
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
                                </AccordionTrigger>

                                <AccordionContent>
                                    <div className='w-full border-t border-border-20 dark:bg-[#161616] bg-[#E5E9F7] z-9999999999 relative grid grid-cols-4 gap-4 p-4 px-20 pl-30'>
                                        {getStdDetail(std).map((item, j) => (
                                            <div key={j} className='flex flex-col'>
                                                <p className='text-sm text-muted-text uppercase font-dot'>{item.name}</p>
                                                <p className='text-md uppercase tracking-tighter font'>
                                                    {item.name === 'Rank' ? `#${item.sub} of ${leaderboard.length}` : item.sub}
                                                </p>
                                            </div>
                                        ))}
                                    </div>
                                </AccordionContent>
                            </AccordionItem>
                        ))}
                    </Accordion>

                </div>
            </div >

            {/* <div className='fixed inset-0 bottom-0 left-0 flex items-center px-4 justify-center bg-bg/20 backdrop-blur-sm z-99999999'>
                <div className='border dark:border-border-20 border-border-10 rounded-4xl pb-6 w-full h-120 bg-bg p-6 relative flex flex-col items-center overflow-hidden overflow-scroll scrollbar-none'>
                    <i className='ph ph-x border-t border-l border-border-10 backdrop-blur-xs p-2 rounded-full bg-muted-bg text-muted-text fixed z-99999999 top-48 right-8'></i>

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

                        <div className='flex items-center justify-center mb-4'>
                            <div className='border-t border-l border-r text-[10px] bg-muted-bg p-0.5 px-1.5 border-border-10 dark:border-border-20 rounded-lg flex items-center gap-1'>
                                <i className='ph ph-git-diff'></i>
                                <p>Compare</p>
                            </div>
                        </div>

                        <div className='flex items-center justify-between'>
                            <div className="flex items-center gap-2 min-w-0 w-full">
                                <div className="w-14 shrink-0 flex items-center justify-center overflow-hidden relative">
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
                                    <h1 className="text leading-5 md:text-3xl font-dot font-bold uppercase tracking-tight" title={std.name}>Pratham Sharma</h1>
                                    <p className="text-sm font-dot text-muted-text hidden md:block">IITM | BCA</p>
                                </div>

                                <div className="w-14 shrink-0 flex items-center justify-center overflow-hidden relative">
                                    <img src='profile/girl-3.png' />
                                </div>
                            </div>
                        </div>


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
            </div> */}

            {/* <div className='fixed inset-0 bottom-0 left-0 flex items-end justify-center bg-bg/40 backdrop-blur-xs z-99999999'>
                <div className='border-t border-border-10 rounded-t-4xl h-130 w-full bg-bg p-6 py-4 relative flex flex-col items-center '>
                    <i className='ph ph-x border-t border-l border-border-10 p-2 rounded-full bg-muted-bg text-muted-text absolute top-4 right-4'></i>

                    <div className='flex items-center justify-center w-full mb-4 '>
                        <div className='w-18 border-t-3 border-muted-text rounded-2xl'></div>
                    </div>

                    <div className=''>
                        <div className="flex items-center gap-2 min-w-0 ">
                            <div className="w-10 h-10 shrink-0 hidden md:flex rounded-full border border-border-20 bg-bg items-center justify-center overflow-hidden relative">
                                <h1 className="text-[4.5vh] font-dot font-bold">1</h1>
                            </div>

                            <div className="w-20 shrink-0 flex items-center justify-center overflow-hidden relative">
                                <img src='profile/girl-3.png' />
                            </div>

                            <div className="flex-1 min-w-0 overflow-hidden text-left">
                                <div className='flex items-center gap-3'>
                                    <p className="relative tracking-tighter text-xs text-muted-text">Rank #1</p>
                                    <div className='border text-[10px] bg-muted-bg p-0.5 px-1.5 border-border-10 dark:border-border-20 rounded-lg'>
                                        <p>Compare</p>
                                    </div>
                                </div>
                                <h1 className="text-2xl md:text-3xl font-dot font-bold uppercase tracking-tight truncate" title={std.name}>Ananya Chakarvarty</h1>
                                <p className="text-sm font-dot text-muted-text hidden md:block">IITM | BCA</p>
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

                                    <span className='text-xs leading-3.5 tracking-tight md:text-lg md:leading-5 uppercase'>{item.value}</span>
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
            </div>  */}

            {/* STUDY RESOUCE */}
            < div className="w-full max-w-7xl min-w-0 px-4 mx-auto" >

                {/* Heading */}
                < div className='' >
                    <h1 className='font-bold text-6xl md:text-9xl tracking-tighter leading-13'>Study Resources</h1>
                    <p className='text-xs md:text-md tracking-tight mt-2 leading-3 md:leading-4 relative z-2 text-muted-text'>from Guru Gobind Singh Indraprastha University</p>
                </div >

                <div className='flex items-center justify-end mt-6 gap-2 md:gap-4'>
                    <div className='border rounded-full border-border-10 h-10 flex items-center px-3 md:w-sm bg-muted-bg'>
                        <i className="ph ph-magnifying-glass mr-2 text-lg cursor-pointer"></i>
                        <input className='outline-0 text-sm capitalize w-full ' type="text" placeholder='Search Subjects...' />
                        <i className="ph ph-x text-lg cursor-pointer text-muted-text hover:text-black/70"></i>
                    </div>

                    <div className='border rounded-full border-border-10 h-10 flex items-center px-4 bg-muted-bg gap-2'>
                        <h1 className='text-xs md:text-sm font-dot uppercase tracking-wide whitespace-nowrap'>Program</h1>
                        <h1 className='text-xs md:text-sm uppercase font-dot font-black whitespace-nowrap'>20</h1>
                    </div>
                </div>

                <div className="flex gap-2 md:gap-4 mt-10 w-full max-w-full overflow-x-auto scrollbar-none">
                    {streams.map((item, i) => (
                        <div key={i} className="border border-border-10 rounded-full shrink-0 bg-muted-bg py-1 px-2.5 md:px-3.5 flex items-start gap-1.5 cursor-pointer whitespace-nowrap">
                            <p className="text-xs md:text-sm">{item}</p>
                            <p className="text-[10px] text-muted-text">29</p>
                        </div>
                    ))}
                </div>

                <div className="mt-6 grid grid-cols-[repeat(auto-fill,minmax(min(100%,max(160px,calc((100%-40px)/5))),1fr))] gap-2.5">
                    {p.map((item, j) => (
                        <div
                            key={item.code}
                            className='overflow-hidden border border-border-10 md:dark:border-border-20/80 md:border-border-10 h-30 flex flex-col justify-between rounded-xl p-4 pb-3 bg-muted-bg relative backdrop-blur-lg cursor-pointer group animate-fade-in'>
                            <h1 className='text-3xl md:text-4xl font-dot font-bold relative z-2'>{item.code}</h1>
                            <p className='text-[12px] md:text-sm md:tracking-tighter text-muted-text leading-3 md:leading-4 transition-all ease-in-out duration-300 relative z-2'>{item.name}</p>
                            <div className="w-full aspect-square bg-accent fixed top-100 rounded-full left-0 z-1 blur-[3vh] group-hover:top-16 transition-all duration-350 ease-in-out"></div>
                        </div>
                    ))}
                </div>

            </div >

        </div >
    )
}
