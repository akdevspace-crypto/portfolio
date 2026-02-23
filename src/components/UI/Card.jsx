import React from 'react';

const Card = React.forwardRef(({ children, className = '', hover = true, variant = 'default' }, ref) => {
    const classNames = `card card--${variant} ${hover ? 'card--hover' : ''} ${className}`;
    return (
        <div ref={ref} className={classNames}>
            {children}
        </div>
    );
});

export default Card;
