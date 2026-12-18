import React, { useState, useEffect } from 'react'
import { ResponsiveBar } from '@nivo/bar'

const data = [
    { subject: 'BCA-101T', internal: 35, external: 28 },
    { subject: 'BCA-103T', internal: 31, external: 37 },
    { subject: 'BCA-105T', internal: 38, external: 45 },
    { subject: 'BCA-107T', internal: 37, external: 38 },
    { subject: 'BCA-141T', internal: 34, external: 32 },
    { subject: 'BCA-191T', internal: 0, external: 74 },
    { subject: 'BCA-101P', internal: 38, external: 56 },
    { subject: 'BCA-103P', internal: 32, external: 51 },
    { subject: 'BCA-105P', internal: 39, external: 51 },
]

export default function MyBar() {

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

    const colors = isDark
        ? ['#1447E6', '#7B98FF']
        : ['#FE330A', '#FF967D']

    return (
        <div className='w-full min-w-0 md:w-1/2 h-full'>

            {/* Heading */}
            <div>
                <h1 className='font-bold font-dot tracking-tight text-3xl capitalize'>Semester Statistics</h1>
                <p className='text-xs text-muted-text'>Subject-wise marks distribution</p>
            </div>

            {/* Chart */}
            <div className='w-full h-70 md:h-70'>
                <ResponsiveBar
                    data={data}
                    keys={['internal', 'external']}
                    indexBy="subject"
                    margin={{ top: 30, right: 20, bottom: 50, left: 40 }}
                    padding={0.20}
                    colors={colors}
                    colorBy="id"
                    borderRadius={100}
                    axisBottom={{ tickSize: 0, tickPadding: 10, tickRotation: -30, }}
                    axisLeft={{ tickSize: 0, tickValues: 5, }}
                    enableGridY={true}
                    enableGridX={true}
                    gridYValues={5}
                    gridXValues={5}
                    enableLabel={false}
                    animate={true}
                    motionConfig="gentle"
                    isInteractive={true}
                    tooltip={({ id, value, indexValue, color }) => (
                        <div className='bg-bg/70 text-text border border-border-20 rounded-xl px-3 py-2 shadow-lg backdrop-blur-sm flex items-center gap-2 w-max whitespace-nowrap'>
                            <div className='w-2 h-2 rounded-full shrink-0' style={{ backgroundColor: color }} />
                            <p className='text-xs'>{indexValue}</p>
                            <p className='text-xs text-muted-text capitalize'>{id}</p>
                            <p className='text-xs font-bold font-dot'>{value} Marks</p>
                        </div>
                    )}
                    theme={{
                        background: 'transparent',
                        text: { fill: isDark ? '#aaa' : '#555', fontSize: 12, fontFamily: 'dot', },
                        axis: { ticks: { text: { fill: isDark ? '#888' : '#666', }, }, },
                        grid: { line: { stroke: isDark ? '#ffffff20' : '#00000020', strokeDasharray: '3 3', }, },
                    }}
                />
            </div>

            {/* Legend */}
            <div className='flex items-center justify-center gap-4 mb-4'>
                {['Internal', 'External'].map((item, i) => (
                    <div key={item} className='flex items-center gap-1.5'>
                        <div className='w-2 h-2 rounded-full shrink-0' style={{ backgroundColor: colors[i] }} />
                        <p className='text-xs text-muted-text'>{item}</p>
                    </div>
                ))}
            </div>

            {/* Statistics */}
            <div className='flex items-center justify-between gap-4'>
                <div className='w-full border rounded-2xl border-border-20 p-4 py-3 bg-muted-bg flex items-center gap-2 justify-between'>
                    <h1 className='text-muted-text text-xs'>Theory Average</h1>
                    <p className='font-bold font-dot text-sm text-accent'>71.8</p>
                </div>

                <div className='w-full border rounded-2xl border-border-20 p-4 py-3 bg-muted-bg flex items-center gap-2 justify-between'>
                    <h1 className='text-muted-text text-xs'>Practical Average</h1>
                    <p className='font-bold font-dot text-sm text-accent'>71.8</p>
                </div>
            </div>

        </div>
    )
}