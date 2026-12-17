import React from 'react'
import { ResponsiveRadialBar } from '@nivo/radial-bar'

export default function GradeDistribution({ subjects }) {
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
            data: [{ x: 'count', y: 10 }],
        },
    ]

    const data = subjects && subjects.length > 0 ? subjects : defaultData

    // Green shades, innermost = darkest ring, outermost = lightest (matches image)
    const colors = ['#fe330a', '#65a30d', '#84cc16', '#a3e635']

    return (
        <div className='border border-border-20 rounded-3xl h-full bg-muted-bg p-5 px-6 w-1/2'>
            <div className='mb-4'>
                <h1 className='font-bold font-dot tracking-tighter text-3xl capitalize'>Grade Distribution</h1>
                <p className='tracking-tight text-sm text-muted-text'>Breakdown of grades for this semester</p>
            </div>

            <div className='flex gap-4 justify-between items-center'>
                <div className='w-full flex items-center justify-center'>
                    <div className='w-65 h-65'>
                        <ResponsiveRadialBar
                            data={data}
                            valueFormat=">-.0f"
                            padding={0.30}
                            cornerRadius={6}
                            colors={colors}
                            startAngle={180}
                            endAngle={-180}
                            enableTracks={true}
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
                        />
                    </div>
                </div>

                <div className='w-2xl flex flex-col justify-between'>
                    <div>
                        {GD.map((item, i) => (
                            <div key={i} className='flex items-center justify-between text-sm'>
                                <h1 className='text-muted-text capitalize'>{item.name}</h1>
                                <p className='font-bold font-dot'>{item.is}</p>
                            </div>
                        ))}
                    </div>

                    <div className='border-t border-border-20 pt-2 mt-3'>
                        <p className='font-bold font-dot text-sm pb-2'>Grade Breakdown</p>

                        <div className='grid grid-cols-2 gap-x-6'>
                            {grade.map((item, i) => (
                                <div key={i} className='flex items-center justify-between text-sm'>
                                    <h1 className='text-muted-text capitalize'>{item.name}</h1>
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