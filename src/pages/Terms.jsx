import React from 'react'

export default function Terms() {
    const terms = [
        {
            number: '01',
            title: 'Independent Student Utility',
            points: [
                'SemCheck is an independent academic analytics tool built for GGSIPU students.',
                'It is not officially affiliated with, operated by, or endorsed by Guru Gobind Singh Indraprastha University.',
            ],
        },
        {
            number: '02',
            title: 'Accuracy & Official Verification',
            points: [
                'All marks, credits, SGPA, CGPA, and percentage values are derived directly from your live examweb.ggsipu.ac.in session.',
                'Printable marksheets and share cards are provisional reference copies only and should always be verified against official university transcripts.',
            ],
        },
        {
            number: '03',
            title: 'Responsible Account Use',
            points: [
                'Use SemCheck strictly to fetch results for accounts you are authorized to access.',
                'GGSIPU may temporarily lock an account after 3 consecutive wrong password attempts; always double-check credentials before submitting.',
            ],
        },
        {
            number: '04',
            title: 'Leaderboard & Study Resources',
            points: [
                'Fetched academic results are published to the shared cohort leaderboard for peer rankings and semester comparison.',
                'Study syllabi, notes, lab lists, and PYQs are provided strictly for personal exam preparation and academic reference.',
            ],
        },
        {
            number: '05',
            title: 'Service Availability & Liability',
            points: [
                'Live fetching depends on the uptime and response format of the official GGSIPU examination portal.',
                'SemCheck is provided “as is” without warranty for university server outages, delayed declarations, or upstream formatting changes.',
            ],
        },
        {
            number: '06',
            title: 'Updates to These Terms',
            points: [
                'These terms may be updated as features or university portal requirements change.',
                'Continued use of SemCheck after updates constitutes acceptance of the revised terms.',
            ],
        },
    ]

    return (
        < div className="w-full max-w-6xl min-w-0 px-4 mx-auto" >

            {/* Heading */}
            < div className='md:flex items-end justify-between' >
                <h1 className='font-bold text-6xl md:text-9xl tracking-tighter leading-14 md:leading-26'>Terms of Use</h1>
                <p className='text-xs md:text-md tracking-tight mt-2 leading-3 md:leading-4 relative z-2 text-muted-text md:text-sm'>Updated December 2026</p>
            </div >

            <p className='text-xs md:text-sm tracking-tight mt-4 leading-3 md:leading-4 relative z-2 text-muted-text'>Please review these terms before using Myresult to look up results, explore study resources, or view cohort rankings.</p>

            <div className='mt-16 flex flex-col gap-4 divide-y divide-border-20'>

                {terms.map((item, i) => (
                    <ul className='pb-3 px-2'>
                        <div className='flex items-center text-sm gap-1 font-bold md:text-2xl md'>
                            {/* <p>{item.number}</p> */}
                            <h1 className='md:text-'>{item.title}</h1>
                        </div>
                        <ol className='pl- mt-1 md:mt-4'>
                            {item.points.map((point, i) => (
                                <li className='text-muted-text text-xs md:text-base md:leading-5 list-dic leading-4'>{point}</li>
                            ))}
                        </ol>
                    </ul>
                ))}
            </div>

        </div>
    )
}
