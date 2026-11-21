interface CustomObjectProps {
  variants:
  | "full"
  | "green"
  | "orange-half-circle-lines"
  | "circle-3"
  | "blue-short-line-left"
  | "green-disk"
  | "orange-disk"
  | "line-teal-up"
  | "half-dash-yellow"
  | "text-rotate"
  | "yellow-doted";

  className: string;
  priority?: boolean;
}

function CustomObject({
  variants,
  className,
  priority = false,
}: CustomObjectProps) {

  const objectVariants = {
    "circle-3":
      "/images/objects/circle-3.webp",

    "half-dash-yellow":
      "/images/objects/half-dash-yellow.gif",

    "full":
      "/images/objects/hero-background.webp",

    "green":
      "/images/objects/green.gif",

    "orange-half-circle-lines":
      "/images/objects/orange-half-circle-lines.webp",

    "green-disk":
      "/images/objects/green-disk.webp",

    "orange-disk":
      "/images/objects/orange-right.webp",

    "line-teal-up":
      "/images/objects/line-up-teal.webp",

    "blue-short-line-left":
      "/images/objects/blue-short-line-left.gif",

    "text-rotate":
      "/images/objects/text-rotate.webp",

    "yellow-doted":
      "/images/objects/yellow-doted.webp",
  };

  // Only Lighthouse warning images
  const objectSizes = {

    "circle-3": {
      width: 431,
      height: 431,
    },

    "text-rotate": {
      width: 1100,
      height: 1000,
    },

    "orange-disk": {
      width: 70,
      height: 70,
    },

    "yellow-doted": {
      width: 250,
      height: 1000,
    },

    "green-disk": {
      width: 70,
      height: 70,
    },

    "blue-short-line-left": {
      width: 500,
      height: 500,
    },

    "orange-half-circle-lines": {
      width: 150,
      height: 1000,
    },

    "green": {
      width: 500,
      height: 500,
    },

    "line-teal-up": {
      width: 500,
      height: 500,
    },

    "half-dash-yellow": {
      width: 600,
      height: 600,
    },
  };

  const imageSrc: string = objectVariants[variants];

  const size = objectSizes[
    variants as keyof typeof objectSizes
  ];

  return (
    // eslint-disable-next-line @next/next/no-img-element -- decorative variant image, dimensions not always known
    <img
      className={className}
      src={imageSrc}
      alt=""
      aria-hidden="true"
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding={priority ? "sync" : "async"}
      {...(size && {
        width: size.width,
        height: size.height,
      })}
    />
  );
}

export default CustomObject;