import React from 'react';

const SectionHeader = React.forwardRef(({ label, title, subtitle, align = 'left', className = '' }, ref) => {
    return (
        <div ref={ref} className={`section-header section-header--${align} ${className}`}>
            {label && <p className="section__label">{label}</p>}
            {title && (
                <h2 className="section__title" dangerouslySetInnerHTML={{ __html: title }}></h2>
            )}
            {subtitle && <p className="section__subtitle">{subtitle}</p>}
        </div>
    );
});

export default SectionHeader;
