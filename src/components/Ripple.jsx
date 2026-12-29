function Ripple({ fill = "#0F172A" }) {
  return (
    <div className="absolute bottom-0 left-0 z-20 w-full leading-none pointer-events-none">
      <svg
        viewBox="0 0 1440 180"
        preserveAspectRatio="none"
        className="block w-full h-[100px] md:h-[120px]"
      >
        <path
          d="M0 40 Q180 120 360 50 T720 50 T1080 80 T1440 40 L1440 180 L0 180 Z"
          fill={fill}
        />
      </svg>
    </div>
  );
}

export default Ripple;
