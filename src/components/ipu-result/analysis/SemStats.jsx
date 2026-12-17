import React from 'react'
import { ResponsiveRadialBar } from '@nivo/radial-bar'

export default function SemStats({ subjects }) {
    // Each grade = one ring. 'y' controls how far the arc extends (0-100 scale here)
    const defaultData = [
        {
            id: 'D',
            data: [{ x: 'count', y: 15 }],
        },
        {
            id: 'A+',
            data: [{ x: 'count', y: 45 }],
        },
        {
            id: 'A',
            data: [{ x: 'count', y: 70 }],
        },
        {
            id: 'B+',
            data: [{ x: 'count', y: 100 }],
        },
    ]

    const data = subjects && subjects.length > 0 ? subjects : defaultData

    // Green shades, innermost = darkest ring, outermost = lightest (matches image)
    const colors = ['#4d7c0f', '#65a30d', '#84cc16', '#a3e635']

    return (
        <div className='border border-border-20 w-1/2 rounded-3xl bg-bg p-5 px-6 h-full'>
            <div>
                <h1 className='font-bold font-dot tracking-tighter text-3xl capitalize text-white'>Semester Statistics</h1>
                <p className='tracking-tight text-sm text-white/50'>Grade-wise subject distribution</p>
            </div>

            <div style={{ height: '340px' }}>
                <ResponsiveRadialBar
                    data={data}
                    valueFormat=">-.0f"
                    padding={0.35}
                    cornerRadius={12}
                    margin={{ top: 30, right: 30, bottom: 30, left: 30 }}
                    colors={colors}
                    startAngle={-90}
                    endAngle={270}
                    enableTracks={true}
                    tracksColor="#2a2a2a"
                    enableRadialGrid={false}
                    enableCircularGrid={false}
                    radialAxisStart={null}
                    circularAxisOuter={null}
                    isInteractive={true}
                    theme={{
                        text: {
                            fill: '#ffffff',
                        },
                        tooltip: {
                            container: {
                                background: '#1f1f1f',
                                color: '#ffffff',
                            },
                        },
                    }}
                    legends={[]}
                />
            </div>

            {/* Custom labels since Nivo doesn't support in-arc badges natively */}
            <div className='flex flex-wrap gap-2 justify-center -mt-4'>
                {data.map((d, i) => (
                    <span
                        key={d.id}
                        className='text-xs font-bold px-2 py-0.5 rounded'
                        style={{ backgroundColor: colors[i % colors.length], color: '#111' }}
                    >
                        {d.id}
                    </span>
                ))}
            </div>
        </div>
    )
}