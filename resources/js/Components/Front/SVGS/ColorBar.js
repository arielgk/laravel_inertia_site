import * as React from "react"

const SvgComponent = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={161} height={19} {...props} viewBox={'0 0 161 19'}>
        <path
            style={{
                fill: "#f01384",
                stroke: "none",
            }}
            d="M0 0v19h23V0H0z"
        />
        <path
            style={{
                fill: "#ad1d99",
                stroke: "none",
            }}
            d="M23 0v19h12V0H23z"
        />
        <path
            style={{
                fill: "#4f26a6",
                stroke: "none",
            }}
            d="M35 0v19h34V0H35z"
        />
        <path
            style={{
                fill: "#3645c2",
                stroke: "none",
            }}
            d="M69 0v19h36V0H69z"
        />
        <path
            style={{
                fill: "#55cbec",
                stroke: "none",
            }}
            d="M105 0v19h56V0h-56z"
        />
    </svg>
)

export default SvgComponent
