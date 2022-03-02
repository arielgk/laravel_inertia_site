import * as React from "react"

const SvgComponent = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={30} height={21.5} {...props}>
        <g fill="#adabb9" id={"hamb-lines"}>
            <path data-name="Rectangle 92" d="M0 0h30v1.5H0z" />
            <path data-name="Rectangle 93" d="M0 10h30v1.5H0z" />
            <path data-name="Rectangle 94" d="M0 20h30v1.5H0z" />
        </g>
    </svg>
)

export default SvgComponent
