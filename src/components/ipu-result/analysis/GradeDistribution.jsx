import React, { useState, useEffect } from 'react'
import { ResponsiveRadialBar } from '@nivo/radial-bar'

export default function GradeDistribution({ subjects }) {

    const [isDark, setIsDark] = useState(() =>
        document.documentElement.classList.contains('dark')
    )

    useEffect(() => {
        const observer = new MutationObserver(() => {
            setIsDark(document.documentElement.classList.contains('dark'))
        })

        observer.observe(document.documentElement, {
            attributes: true,
            attributeFilter: ['class'],
        })

        return () => observer.disconnect()
    }, [])

    const GD = [
        { name: 'Total Subjects', is: '0' },
        { name: 'Pass Rate', is: '100%' },
        { name: 'Average Marks', is: '77.7' },
        { name: 'Highest Marks', is: '94.0' },
        { name: 'Lowest Marks', is: '63.0' },
        { name: 'Failed Subjects', is: '0' },
        { name: 'Most Common Grade', is: 'A+ (4)' },
    ]

    const grade = [
        { name: 'O', is: '2' },
        { name: 'A+', is: '2' },
        { name: 'A', is: '2' },
        { name: 'B+', is: '2' },
    ]

    const defaultData = [
        { id: 'O', data: [{ x: 'count', y: 15 }] },
        { id: 'A+', data: [{ x: 'count', y: 45 }] },
        { id: 'A', data: [{ x: 'count', y: 70 }] },
        { id: 'B+', data: [{ x: 'count', y: 10 }] },
    ]

    const data = subjects?.length > 0 ? subjects : defaultData

    const colors = isDark
        ? {
            'O': '#1447E6',
            'A+': '#4770F5',
            'A': '#7B98FF',
            'B+': '#B5C6FF',
        }
        : {
            'O': '#FE330A',
            'A+': '#FF633F',
            'A': '#FF967D',
            'B+': '#FFC5B7',
        }

    const accent = isDark ? '#1447E6' : '#FE330A'

    return (
        <div className='h-full w-full min-w-0 md:w-1/2'>

            <div className='mb-4'>
                <h1 className='font-bold font-dot tracking-tight text-3xl capitalize'>Grade Distribution</h1>
                <p className='text-xs md:text-sm text-muted-text'>Breakdown of grades for this semester</p>
            </div>

            <div className='flex flex-col md:flex-row gap-4 justify-between items-center'>

                <div className='w-full flex items-center justify-center'>
                    <div className='w-65 h-65'>
                        <ResponsiveRadialBar
                            data={data}
                            valueFormat=">-.0f"
                            colors={(bar) => colors[bar.groupId] || accent}
                            padding={0.30}
                            cornerRadius={6}
                            borderWidth={0}
                            startAngle={180}
                            endAngle={-180}
                            enableTracks={true}
                            tracksColor={`${accent}15`}
                            enableRadialGrid={false}
                            enableCircularGrid={false}
                            radialAxisStart={null}
                            radialAxisEnd={null}
                            circularAxisOuter={null}
                            circularAxisInner={null}
                            isInteractive={true}
                            animate={true}
                            motionConfig="gentle"
                            tooltip={({ bar }) => (
                                <div className='bg-bg/10 text-text border border-border-20 rounded-xl px-3 py-2 shadow-lg backdrop-blur-sm flex items-center gap-2 w-max whitespace-nowrap'>
                                    <div className='w-2 h-2 rounded-full shrink-0' style={{ backgroundColor: bar.color }} />
                                    <p className='text-sm'>Grade - {bar.groupId}</p>
                                    <p className='text-sm text-muted-text'>4 Papers</p>
                                </div>
                            )}
                            theme={{
                                text: { fill: isDark ? '#ffffff' : '#121212', },
                                tooltip: { container: { background: isDark ? '#161616' : '#ffffff', color: isDark ? '#ffffff' : '#121212', }, },
                            }}
                        />
                    </div>
                </div>

                <div className='md:w-2xl flex flex-col justify-between w-full border rounded-3xl border-border-10 darK:border-border-20 p-4 px-3 bg-muted-bg md:bg-bg md:border-0 md:p-0'>

                    <div className='px-2'>
                        {GD.map((item, i) => (
                            <div key={i} className='flex items-center justify-between gap-2 text-sm'>
                                <h1 className='text-muted-text capitalize'>{item.name}</h1>
                                <p className='font-bold font-dot'>{item.is}</p>
                            </div>
                        ))}
                    </div>

                    <div className='border-t border-border-20 pt-2 mt-3 px-2'>
                        <p className='font-bold font-dot text-sm pb-2'>Grade Breakdown</p>

                        <div className='grid grid-cols-2 gap-1.5'>
                            {grade.map((item, i) => (
                                <div key={i} className='flex items-center justify-between gap-2 text-sm border border-border-10 p-1.5 px-2.5 rounded-xl bg-bg cursor-default'>
                                    <div className='flex items-center gap-2.5'>
                                        <div className='w-2 h-2 rounded-full shrink-0' style={{ backgroundColor: colors[item.name] || accent }} />
                                        <h1 className='text-muted-text'>{item.name}</h1>
                                    </div>

                                    <p className='font-bold font-dot text-xs'>{item.is} (10.00%)</p>
                                </div>
                            ))}
                        </div>

                    </div>
                </div>
            </div>
        </div>
    )
}