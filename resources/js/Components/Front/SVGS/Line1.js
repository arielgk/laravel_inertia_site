import * as React from "react"

const Line1 = React.forwardRef((props, pathRef) => {

    return (
        <svg
            id={"line-1"}
            width={609}
            height={287}
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            viewBox={`0 0 609 287`}
        >
            <path
                ref={pathRef}
                className="line-1"
                d="M305 0v163c0 26.51-21.49 48-48 48H49c-26.51 0-48 21.49-48 48v28"
                strokeDashoffset={props.normalizedPosition }
                strokeDasharray={props.pathLength}
                strokeWidth={2}
                stroke="#DEDDE2"
            />
        </svg>
    )
})

export default Line1
