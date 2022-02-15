import * as React from "react"

const SvgComponent = (props) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        xmlnsXlink="http://www.w3.org/1999/xlink"
        width={1920}
        height={774}
        viewBox="0 0 1920 774"
        {...props}
    >
        <defs>
            <radialGradient
                id="a"
                cx={0.5}
                cy={1.263}
                r={0.671}
                gradientUnits="objectBoundingBox"
            >
                <stop offset={0} stopColor="#5a95e8" />
                <stop offset={1} stopColor="#191822" />
            </radialGradient>
            <radialGradient id="c" cy={-0.263} r={0.671} xlinkHref="#a" />
            <clipPath id="b">
                <path
                    data-name="Rectangle 103"
                    transform="translate(0 948)"
                    fill="none"
                    stroke="#707070"
                    d="M0 0h1920v774H0z"
                />
            </clipPath>
        </defs>
        <g transform="translate(0 -948)" clipPath="url(#b)">
            <path
                data-name="Rectangle 82"
                transform="translate(0 948)"
                opacity={0.4}
                fill="url(#a)"
                d="M0 0h1920v339H0z"
            />
            <path
                data-name="Rectangle 102"
                transform="translate(0 1287)"
                opacity={0.4}
                fill="url(#c)"
                d="M0 0h1920v944H0z"
            />
            <path
                data-name="Path 36"
                d="M960 1000.141c552 0 999.478 447.482 999.478 999.478s-1998.956 551.996-1998.956 0S408.004 1000.141 960 1000.141Z"
                fill="#191822"
            />
        </g>
    </svg>
)

export default SvgComponent
