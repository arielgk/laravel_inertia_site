import * as React from "react"

const SvgComponent = (props) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width={1575.059}
        height={1105.083}
        {...props}
        viewBox={`0 0 1575.059 1105.083`}
    >
        <defs>
            <radialGradient
                id="a"
                cx={0.5}
                cy={1.263}
                r={0.424}
                gradientUnits="objectBoundingBox"
            >
                <stop offset={0} stopColor="#5a95e8" />
                <stop offset={1} stopColor="#191822" />
            </radialGradient>
        </defs>
        <path
            transform="rotate(-30 1514.28 405.75)"
            opacity={0.2}
            fill="url(#a)"
            d="M0 0h1623v339H0z"
        />
    </svg>
)

export default SvgComponent
