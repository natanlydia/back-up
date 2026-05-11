import geometricPattern from "@/assets/geometric-pattern.png";

const IslamicPattern = () => (
  <div
    className="fixed inset-0 pointer-events-none opacity-[0.04] z-0"
    style={{
      backgroundImage: `url(${geometricPattern})`,
      backgroundRepeat: "repeat",
      backgroundSize: "300px 300px",
    }}
  />
);

export default IslamicPattern;
