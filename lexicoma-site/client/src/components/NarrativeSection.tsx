interface NarrativeSectionProps {
  title: string;
  content: string;
  image: string;
  imageAlt: string;
  imagePosition?: "left" | "right";
  backgroundColor?: string;
}

export default function NarrativeSection({
  title,
  content,
  image,
  imageAlt,
  imagePosition = "right",
  backgroundColor = "bg-background",
}: NarrativeSectionProps) {
  const isImageLeft = imagePosition === "left";

  return (
    <section className={`py-20 md:py-32 ${backgroundColor}`}>
      <div className="container max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div
            className={`${isImageLeft ? "md:order-1" : "md:order-2"} overflow-hidden rounded-lg`}
          >
            <img
              src={image}
              alt={imageAlt}
              className="w-full h-auto object-cover rounded-lg hover-lift transition-transform duration-500"
            />
          </div>

          {/* Text Content */}
          <div className={isImageLeft ? "md:order-2" : "md:order-1"}>
            <h2 className="font-display text-4xl md:text-5xl text-foreground mb-6">
              {title}
            </h2>
            <div className="divider-line w-16 mb-6" />
            <p className="text-lg text-foreground/80 leading-relaxed whitespace-pre-line">
              {content}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
