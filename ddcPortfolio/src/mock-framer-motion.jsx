import React from 'react';

// Define a safe forwardRef component for motion tags
const createMockMotionComponent = (Tag) => {
    return React.forwardRef((props, ref) => {
        // Filter out typical framer-motion props to avoid React warnings in DOM
        const {
            initial,
            animate,
            exit,
            transition,
            variants,
            whileHover,
            whileTap,
            whileInView,
            viewport,
            layout,
            layoutId,
            style,
            onAnimationStart,
            onAnimationComplete,
            onViewportEnter,
            onViewportLeave,
            custom,
            ...domProps
        } = props;

        return <Tag ref={ref} {...domProps} style={style} />;
    });
};

const domElements = [
    'a', 'article', 'aside', 'audio', 'b', 'base', 'bdi', 'bdo', 'blockquote', 'body', 'br', 'button', 'canvas', 'caption', 'cite', 'code', 'col', 'colgroup', 'data', 'datalist', 'dd', 'del', 'details', 'dfn', 'dialog', 'div', 'dl', 'dt', 'em', 'embed', 'fieldset', 'figcaption', 'figure', 'footer', 'form', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'head', 'header', 'hgroup', 'hr', 'html', 'i', 'iframe', 'img', 'input', 'ins', 'kbd', 'label', 'legend', 'li', 'link', 'main', 'map', 'mark', 'menu', 'meta', 'meter', 'nav', 'noscript', 'object', 'ol', 'optgroup', 'option', 'output', 'p', 'picture', 'pre', 'progress', 'q', 'rp', 'rt', 'ruby', 's', 'samp', 'script', 'section', 'select', 'slot', 'small', 'source', 'span', 'strong', 'style', 'sub', 'summary', 'sup', 'table', 'tbody', 'td', 'template', 'textarea', 'tfoot', 'th', 'thead', 'time', 'title', 'tr', 'track', 'u', 'ul', 'var', 'video', 'wbr',
    'circle', 'clipPath', 'defs', 'desc', 'ellipse', 'feBlend', 'feColorMatrix', 'feComponentTransfer', 'feComposite', 'feConvolveMatrix', 'feDiffuseLighting', 'feDisplacementMap', 'feDistantLight', 'feDropShadow', 'feFlood', 'feFuncA', 'feFuncB', 'feFuncG', 'feFuncR', 'feGaussianBlur', 'feImage', 'feMerge', 'feMergeNode', 'feMorphology', 'feOffset', 'fePointLight', 'feSpecularLighting', 'feSpotLight', 'feTile', 'feTurbulence', 'filter', 'foreignObject', 'g', 'image', 'line', 'linearGradient', 'marker', 'mask', 'metadata', 'path', 'pattern', 'polygon', 'polyline', 'radialGradient', 'rect', 'stop', 'svg', 'switch', 'symbol', 'text', 'textPath', 'tspan', 'use', 'view'
];

export const motion = {};

domElements.forEach((el) => {
    motion[el] = createMockMotionComponent(el);
});

export const AnimatePresence = ({ children }) => {
    return <>{children}</>;
};

export const useScroll = () => ({ scrollYProgress: { onChange: () => { } } });
export const useTransform = () => ({});
export const useSpring = () => ({});
export const useMotionValue = () => ({ set: () => { }, get: () => 0 });
export const useAnimation = () => ({ start: () => { }, stop: () => { } });
export const useMotionTemplate = () => "";
export const useAnimationFrame = () => { };
export const useInView = () => true;

export default motion;
