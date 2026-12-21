import React, { useState } from 'react'

export default function Login({ showToggle = true, type = 'password' }) {
    const [showPassword, setShowPassword] = useState(false)

    return (
        <div className=' min-h-full flex flex-col gap-6 items-center relative px-4 bg-bg'>
            <div className=' flex items-center flex-col'>
                <h1 className='text-[6.5vh] md:text-8xl md:leading-24 text-center leading-14 tracking-tighter font-dot [word-spacing:-12px] font-bold text-transparent bg-linear-to-tr from-accent to-text bg-clip-text'>One Click Alway <br /> From Your Result.</h1>
                <p className='md:w-xl md:leading-4.5 text-center tracking-tight text-xs md:text-sm text-muted-text mt-2 mb-10 md:mb-12'>Connected to Firebase Firestore — enter a synced enrollment number to load the real record, or browse Leaderboard.</p>
            </div>

            <div className='md:w-md flex flex-col gap-4 borde bg-muted-b px-4 md:p-0 rounded-4xl border-border-20 backdrop-blur-3xl'>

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

                            {/* <div className='text-xs overflow-hidden text-text absolute w-xl z-9999 bg-muted-bg backdrop-blur-xl rounded-xl border py-3.5 px-10 border-border-20 bottom-4 left-0 opacity-100 select-none group-active/pass:opacity-100  group-hover/pass:opacity-100 transition-all ease-in-out duration-300 pointer-events-none'>
                                    <li>Default password is your <b>Father's Full Name</b> in <b>CAPITAL LETTERS</b> with <b>Spaces</b></li>
                                    <li>Ensure space between words as per registered father's name</li>
                                    <li>3 Wrong attempts will lead to temporary account lockout. If locked, contact your college examination cell.</li>

                                    <div className="w-full aspect-square bg-[#fe330a]/86 fixed top-17 rounded-full left-0 -z-1 blur-[2vh] group-focus-within:top-0 transition-all duration-900 ease-in-out"></div>
                                </div> */}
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
        </div >
    )
}
