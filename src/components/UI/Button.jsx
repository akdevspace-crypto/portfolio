import React from 'react';

const Button = React.forwardRef(({
    children,
    variant = 'primary',
    onClick,
    type = 'button',
    id,
    disabled = false,
    className = '',
    href
}, ref) => {
    const classNames = `btn btn--${variant} ${className}`;

    if (href) {
        return (
            <a ref={ref} href={href} className={classNames} id={id}>
                {children}
            </a>
        );
    }

    return (
        <button
            ref={ref}
            type={type}
            className={classNames}
            onClick={onClick}
            id={id}
            disabled={disabled}
        >
            {children}
        </button>
    );
});

export default Button;
