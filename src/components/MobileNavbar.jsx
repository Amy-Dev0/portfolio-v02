import { createPortal } from "react-dom";
import { RiCloseLargeFill } from "react-icons/ri";

function MobileNavbar({ isOpen, onClose, handleScroll }) {
  if (!isOpen) return null;
  return createPortal(
    <div className="fixed inset-0 z-[1000]">
      <div className="absolute inset-0 bg-secondary-color/95 backdrop-blur-md" />
      <button
        onClick={onClose}
        className="absolute top-5 right-4 z-20 text-main-text text-2xl"
      >
        <RiCloseLargeFill size={30} />
      </button>
      <div className="relative z-10 flex min-h-screen flex-col gap-10 justify-center items-center capitalize text-center text-3xl text-main-text">
        {["home", "about", "projects", "contact"].map((item) => (
          <a
            key={item}
            href={`#${item}`}
            onClick={(e) => handleScroll(e, `#${item}`)}
          >
            {item}
          </a>
        ))}
      </div>
    </div>,
    document.body,
  );
}

export default MobileNavbar;
