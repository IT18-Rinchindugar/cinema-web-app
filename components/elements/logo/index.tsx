import Image from "next/image";

interface IProps {
  size?: number;
}

export default function Logo({ size = 48 }: IProps) {
  const height = size;
  const h2_px = height + "px";

  return (
    <div className="flex items-center">
      <div className="flex items-center" style={{ height: h2_px }}>
        <Image height={size} width={320} src="/logo.png" alt="wbc logo" />
      </div>
    </div>
  );
}
