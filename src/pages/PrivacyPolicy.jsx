import React from 'react'

export default function PrivacyPolicy() {
    const pp = [
        {
            head: 'Information you provide',
            sub: 'When you contact us or report an issue, we receive your name, email address, subject, message and page path so we can respond and maintain the site. Please do not include passwords or sensitive information in messages.'
        },
        {
            head: 'Result tools',
            sub: 'When you use the result tool, the credentials and CAPTCHA you enter are sent through our server to the university portal to retrieve your result. Your password and CAPTCHA are not stored by Semestrix. The university portal applies its own policies.'
        },
        {
            head: 'Local storage and technical data',
            sub: 'Your browser stores preferences, recently viewed subjects and syllabus progress locally. Hosting and security providers may process technical information such as IP address, request details and browser information to operate and protect the service.'
        },
        {
            head: 'Advertising and third parties',
            sub: 'When you contact us or report an issue, we receive your name, email address, subject, message and page path so we can respond and maintain the site. Please do not include passwords or sensitive information in messages.'
        },
    ]
    return (
        <div className='w-full min-h-screen py-30 flex justify-center'>
            <div className='w-4xl'>

                {/* Heading */}
                <div className=''>
                    <h1 className='font-bold text-9xl tracking-tighter'>Privacy Policy</h1>
                    <p className='text-md tracking-tight text-muted-text leading-4 relative z-2'>Last updated: November 8, 2026</p>
                </div>


                <div className='flex flex-col gap-10 mt-12'>
                    {pp.map((item) => (
                        <div className='flex flex-col gap-3'>
                            <h1 className='text-xl font-bold tracking-wide'>{item.head}</h1>
                            <p className=' tracking-wide'>When you contact us or report an issue, we receive your name, email address, subject, message and page path so we can respond and maintain the site. Please do not include passwords or sensitive information in messages.</p>
                        </div>
                    ))}
                </div>

            </div>
        </div>
    )
}
