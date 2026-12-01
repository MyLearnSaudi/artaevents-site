interface BrandLogoProps {
  alt: string;
  size?: 'sm' | 'md';
}

export const BRAND_LOGO_SRC = '/assets/aistudio/Screenshot_20261130_152415_328c4ef1.jpg';

export function BrandLogo({ alt, size = 'sm' }: BrandLogoProps) {
  const dimensions =
    size === 'md' ? 'w-[120px] h-[50px]' : 'w-[96px] h-[40px]';

  return (
    <span
      className={`inline-flex items-center justify-center overflow-hidden select-none shrink-0 ${dimensions}`}
    >
      <img
        src={BRAND_LOGO_SRC}
        alt={alt}
        loading="eager"
        decoding="async"
        className="h-[138%] w-auto max-w-none shrink-0 object-center mix-blend-multiply"
      />
    </span>
  );
}
