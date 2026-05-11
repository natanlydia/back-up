import goldDivider from "@/assets/gold-divider.png";

const GoldDivider = ({ className = "" }: { className?: string }) => (
  <div className={`flex justify-center my-6 ${className}`}>
    <img
      src={goldDivider}
      alt=""
      loading="lazy"
      className="w-48 md:w-64 opacity-80"
      width={1024}
      height={512}
    />
  </div>
);

export default GoldDivider;
