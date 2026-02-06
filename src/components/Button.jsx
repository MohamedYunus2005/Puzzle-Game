import React from 'react';
import classNames from 'classnames';

const Button = ({ children, onClick, active, className, ...props }) => {
    return (
        <button
            onClick={onClick}
            className={classNames(
                "btn-wood relative overflow-hidden",
                {
                    "opacity-100 ring-2 ring-cream ring-offset-2 ring-offset-wood-dark": active,
                    "opacity-90": !active
                },
                className
            )}
            {...props}
        >
            <span className="relative z-10">{children}</span>
            {/* Glossy overlay effect */}
            <div className="absolute top-0 left-0 w-full h-1/2 bg-white opacity-10 pointer-events-none"></div>
        </button>
    );
};

export default Button;
