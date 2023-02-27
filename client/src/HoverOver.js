import { useEffect } from 'react';

function HoverOver(ref, handler) {
    useEffect(() => {
        const listener = (event) => {
            if (!ref.current || ref.current.contains(event.target)) {
                return;
            }
            handler(event);
        };
        document.addEventListener("mouseover", listener);
        return () => {
            document.addEventListener("mouseout", listener);
        };
    },
        [ref, handler]
    );
}

export default HoverOver;