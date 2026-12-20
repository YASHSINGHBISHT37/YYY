import React, { useState, useEffect } from 'react'
import { ResponsiveLine } from '@nivo/line'

export default function OverAllGD() {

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

    const accent = isDark ? '#1447E6' : '#FE330A'

    const GD = [
        { name: 'Subjects Counted', is: '38' },
        { name: 'Pass Rate', is: '77.7' },
        { name: 'Top Grades (O/A+)', is: '100%' },
        { name: 'Most Common', is: 'A+ (4)' },
    ]

    const grade = [
        { name: 'A+', sub: 22, perc: 38 },
        { name: 'B', sub: 22, perc: 80 },
        { name: 'C', sub: 22, perc: 80 },
        { name: 'D', sub: 7, perc: 47 },
    ]

    const data = [
        {
            id: 'Subjects',
            data: grade.map((item) => ({
                x: item.name,
                y: item.sub,
            })),
        },
    ]

    const [btn, setBtn] = useState('SGPA')

    return (
        <div className='w-full md:w-1/2 min-w-0 h-full'>

            {/* Heading */}
            <div className='mb-4'>
                <h1 className='font-bold font-dot tracking-tight text-3xl capitalize'>Overall Grade</h1>
                <p className='text-xs md:text-sm text-muted-text'>Breakdown of grades for this semester</p>
            </div>

            {/* Statistics */}
            {/* <div className='grid grid-cols-2 gap-3'>
                {GD.map((item, i) => (
                    <div key={i} className='px-4 text-sm border border-border-20 p-3 rounded-2xl bg-bg gap-1 flex flex-col bg-muted-bg'>
                        <h1 className='text-muted-text text-xs capitalize'>{item.name}</h1>
                        <p className='font-bold font-dot'>{item.is}</p>
                    </div>
                ))}
            </div> */}

            <div className='border border-border-20 p-[0.5px] rounded-full bg-accent flex w-fit items-center'>
                <div onClick={() => setBtn('SGPA')} className={`border border-border-20 p-1 px-3 rounded-xl transition-alle ease-in-out duration-150 ${btn === 'SGPA' ? 'bg-bg' : 'border-transparent'}`}>
                    <h1 className='text-xs'>SGPA</h1>
                </div>

                <div onClick={() => setBtn('%')} className={`border border-border-20 p-1 px-3 rounded-xl transition-alle ease-in-out duration-150 ${btn === '%' ? 'bg-bg' : 'border-transparent'}`}>
                    <h1 className='text-xs'>Percentage</h1>
                </div>
            </div>

            {/* Line Chart */}
            <div className='w-full h-55 md:h-65 mt-4'>
                <ResponsiveLine
                    data={data}
                    margin={{ top: 20, right: 20, bottom: 30, left: 30 }}
                    colors={[accent]}
                    xScale={{ type: 'point' }}
                    yScale={{
                        type: 'linear',
                        min: 0,
                        max: 'auto',
                        stacked: false,
                        reverse: false,
                    }}

                    curve="monotoneX"
                    lineWidth={2.5}

                    enableArea={true}
                    areaOpacity={1}

                    defs={[
                        {
                            id: 'gradeAreaGradient',
                            type: 'linearGradient',
                            colors: [
                                { offset: 0, color: accent, opacity: 0.5 },
                                { offset: 50, color: accent, opacity: 0.15 },
                                { offset: 100, color: accent, opacity: 0 },
                            ],
                        },
                    ]}

                    fill={[
                        { match: '*', id: 'gradeAreaGradient' },
                    ]}

                    enablePoints={true}
                    pointSize={8}
                    pointColor={accent}
                    pointBorderWidth={2}
                    pointBorderColor={isDark ? '#121212' : '#ffffff'}

                    enableGridX={false}
                    enableGridY={true}
                    gridYValues={5}

                    axisBottom={{
                        tickSize: 0,
                        tickPadding: 10,
                    }}

                    axisLeft={{
                        tickSize: 0,
                        tickPadding: 8,
                        tickValues: 5,
                    }}

                    axisTop={null}
                    axisRight={null}

                    enableCrosshair={true}
                    crosshairType="x"
                    enableTouchCrosshair={true}
                    useMesh={true}

                    animate={true}
                    motionConfig="gentle"

                    tooltip={({ point }) => (
                        <div className='bg-bg/70 text-text border border-border-20 rounded-xl px-3 py-2 shadow-lg backdrop-blur-sm flex items-center gap-2 w-max whitespace-nowrap'>
                            <div className='w-2 h-2 rounded-full shrink-0' style={{ backgroundColor: accent }} />
                            <p className='text-sm'>Grade - {point.data.xFormatted}</p>
                            <p className='text-sm text-muted-text'>{point.data.yFormatted} Papers</p>
                        </div>
                    )}

                    theme={{
                        background: 'transparent',
                        text: {
                            fill: isDark ? '#aaa' : '#555',
                            fontSize: 12,
                            fontFamily: 'dot',
                        },
                        axis: {
                            ticks: {
                                text: {
                                    fill: isDark ? '#888' : '#666',
                                },
                            },
                        },
                        grid: {
                            line: {
                                stroke: isDark ? '#ffffff15' : '#00000015',
                                strokeDasharray: '3 3',
                            },
                        },
                        crosshair: {
                            line: {
                                stroke: accent,
                                strokeWidth: 1,
                                strokeDasharray: '5 5',
                            },
                        },
                    }}
                />
            </div>

        </div>
    )
}