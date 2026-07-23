// components/WorkButton.tsx
import React from "react";

interface WorkButtonProps {
  /** Link destination (default: '/contact') */
  href?: string;
  /** Button label (default: 'Work with us') */
  label?: string;
  /** Accessible label (defaults to label) */
  ariaLabel?: string;
  /** Link target (default: '_self') */
  target?: "_self" | "_blank" | "_parent" | "_top" | string;
  /** Additional CSS classes to merge with the root element */
  className?: string;
  /** Click handler (if provided, the button acts as a <button>) */
  onClick?: () => void;
  /** If true, renders a <button> instead of an <a> (useful for actions) */
  asButton?: boolean;
}

const Button: React.FC<WorkButtonProps> = ({
  href = "/contact",
  label = "Work with us",
  ariaLabel,
  target = "_self",
  className = "",
  onClick,
  asButton = false,
}) => {
  const sharedClasses = `group inline-flex h-12 items-stretch bg-transparent no-underline w-fit ${className}`;

  const content = (
    <>
      {/* ---------- Label ---------- */}
      <span
        className="relative inline-flex items-center justify-start overflow-visible px-5 py-2 pr-2 mr-4 
                   text-xs uppercase tracking-[1px]
                   leading-none rounded-l-xl font-bold 
                   transition-[background-color,color,margin-right,padding-right] duration-600 
                   ease-[cubic-bezier(.25,1,.5,1)]
                   bg-[#06a5e7] text-white
                   group-hover:bg-[#12e408] group-hover:text-[#ffffff] 
                   group-hover:mr-3 group-hover:pr-3.5"
      >
        {label}

        {/* Corner SVG */}
        <span className="absolute top-0 right-[-16px] bottom-0 block w-[18px] h-full bg-transparent">
          <svg
            className="absolute top-0 left-0 w-full h-full z-10"
            xmlns="http://www.w3.org/2000/svg"
            width="18"
            height="48"
            fill="none"
            viewBox="0 0 18 48"
          >
            <path
              d="M0 0h5.63c7.808 0 13.536 7.337 11.642 14.91l-6.09 24.359A11.527 11.527 0 0 1 0 48V0Z"
              className="transition-colors duration-600 ease-[cubic-bezier(.25,1,.5,1)] 
                         fill-[#06a5e7] group-hover:fill-[#12e408]"
            />
          </svg>
        </span>
      </span>

      {/* ---------- Icon / Blob ---------- */}
      <i
        className="btn-icon relative inline-flex overflow-hidden p-2.5 w-[51px] h-full bg-transparent 
                    transition-transform duration-600 ease-[cubic-bezier(.25,1,.5,1)] 
                    origin-right scale-100 group-hover:scale-[0.875]"
      >
        <svg
          className="absolute top-0 left-0 w-full h-full z-10"
          xmlns="http://www.w3.org/2000/svg"
          width="51"
          height="48"
          fill="none"
          viewBox="0 0 51 48"
        >
          <path
            d="M6.728 9.09A12 12 0 0 1 18.369 0H39c6.627 0 12 5.373 12 12v24c0 6.627-5.373 12-12 12H12.37C4.561 48-1.167 40.663.727 33.09l6-24Z"
            className="transition-colors duration-600 ease-[cubic-bezier(.25,1,.5,1)] 
                       fill-[#12e408] group-hover:fill-[#06a5e7]"
          />

         
        </svg>
      </i>
    </>
  );

  // Decide between <a> and <button>
  const Element = asButton ? "button" : "a";
  const commonProps = {
    className: sharedClasses,
    "aria-label": ariaLabel || label,
    onClick: onClick,
    ...(asButton ? {} : { href, target }),
  };

  return (
    <>
      <Element {...commonProps}>{content}</Element>
    </>
  );
};

export default Button;
