import React from 'react'
import CountUp from 'react-countup'

export const NumberCounter = ({
    start,
    end,
    duration
}: {
    start: number
    end: number
    duration: number
}) => {
  return (
    <div>
        <CountUp start={start} end={end} duration={duration} />
    </div>
  )
}
