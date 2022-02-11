// import React, {useEffect, useRef} from 'react';
//
// import Portal from './portal';
// import {connectElements} from './utils';
//
//
// const ReactConnectElements = ({selector, overlay, strokeWidth, color, elements}) => {
//
//
//     const [currentOverlay, setOverlay] = React.useState(overlay || 0);
//
//     const [currentStrokeWidth, setStrokeWidth] = React.useState(strokeWidth || 5);
//     const [currentColor, setColor] = React.useState(color || '#ccc');
//     const [querySelector, setQuerySelector] = React.useState(selector);
//
//     const svgContainer = useRef();
//
//     const svg = useRef();
//
//
//     useEffect(() => {
//         // if (document.querySelector(selector)) {
//         //     console.log(selector, "aca")
//         //     setQuerySelector(selector);
//         //         connectAll();
//
//         // }
//     }, [selector]);
//
//
//     const connectAll = () => {
//
//
//         elements.map((element, index) => {
//             const start = document.querySelector(element.from);
//             const end = document.querySelector(element.to);
//             const path = document.querySelector(`#path${index + 1}`);
//
//             console.log(svgContainer)
//             return connectElements(svgContainer.current, svg.current, path, start, end);
//         });
//     };
//
//     return (
//         document.querySelector(selector) &&
//         <Portal query={querySelector}>
//             <div
//                 id="react-connect-elements-container"
//                 style={{zIndex: currentOverlay, position: 'absolute'}}
//                 ref={svgContainer}
//             >
//                 <svg
//                     width="0"
//                     height="0"
//                     ref={svg}
//                 >
//                     {elements.map((element, index) => (
//                         <path
//                             key={`${element.from}-${element.to}`}
//                             id={`path${index + 1}`}
//                             d="M0 0"
//                             stroke={element.color || currentColor}
//                             fill="none"
//                             strokeWidth={`${currentStrokeWidth}px`}
//                         />
//                     ))}
//                 </svg>
//             </div>
//         </Portal>
//     );
//
// }
//
//
// export default ReactConnectElements;
import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import Portal from './portal';
import { connectElements } from './utils';

export default class ReactConnectElements extends PureComponent {
    static propTypes = {
        elements: PropTypes.array.isRequired,
        overlay: PropTypes.number,
        selector: PropTypes.string.isRequired,
        // strokeWidth: PropTypes.number,
        color: PropTypes.string,
        off: PropTypes.bool,
    };

    static defaultProps = {
        overlay: 0,
        strokeWidth: 5,
        color: '#666',
    };

    state = {
        querySelector: 'body',
    };

    componentDidMount() {
        this.checkSelector();
    }
    componentDidUpdate(prevProps, prevState, snapshot) {
        // if (prevProps.off !== this.props.off) {
            this.checkSelector();
            console.log('selector changed');
        // }
    }

    checkSelector = () => {
        if (document.querySelector(this.props.selector)) {
            this.setState({ querySelector: this.props.selector }, () =>
                this.connectAll()
            );
        }
    };

    connectAll = () => {
        const { elements } = this.props;

        elements.map((element, index) => {
            const start = document.querySelector(element.from);
            const end = document.querySelector(element.to);
            const path = document.querySelector(`#path${index + 1}`);

            return connectElements(this.svgContainer, this.svg, path, start, end);
        });
    };

    render() {
        const { elements, overlay, strokeWidth, color } = this.props;

        return (
            this.state.querySelector && (
                <Portal query={this.state.querySelector}>
                    <div
                        id="react-connect-elements-container"
                        style={{ zIndex: overlay, position: 'absolute' }}
                        ref={svg => {
                            this.svgContainer = svg;
                        }}
                    >
                        <svg
                            width="0"
                            height="0"
                            ref={svg => {
                                this.svg = svg;
                            }}
                        >
                            {elements.map((element, index) => (
                                <path
                                    key={`${element.from}-${element.to}`}
                                    id={`path${index + 1}`}
                                    d="M0 0"
                                    stroke={element.color || color}
                                    fill="none"
                                    strokeWidth={`${strokeWidth}px`}
                                />
                            ))}
                        </svg>
                    </div>
                </Portal>
            )
        );
    }
}
