import React, { useEffect, useRef, useState } from "react";

interface ImageItem {
  id: string;
  src: string;
  alt: string;
  title?: string;
}

interface InfiniteCarouselProps {
  images: ImageItem[];
  speed?: number; // Animation speed in seconds
  direction?: "left" | "right";
  pauseOnHover?: boolean;
  className?: string;
  imageClassName?: string;
}

export function InfiniteCarousel({
  images,
  speed = 20,
  direction = "left",
  pauseOnHover = true,
  className = "",
  imageClassName = "",
}: InfiniteCarouselProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);

  // Duplicate images for seamless loop
  const duplicatedImages = [...images, ...images];

  useEffect(() => {
    if (!containerRef.current || images.length === 0) return;

    const container = containerRef.current;

    // Wait for images to load before calculating dimensions
    const calculateAndAnimate = () => {
      const firstChild = container.firstElementChild as HTMLElement;

      if (!firstChild || firstChild.offsetWidth === 0) {
        // Retry after a short delay if dimensions aren't ready
        setTimeout(calculateAndAnimate, 100);
        return;
      }

      // Calculate the width of one set of images (including margins)
      const childWidth = firstChild.offsetWidth;
      const childMargin = 12; // 0.75rem = 12px
      const singleSetWidth = (childWidth + childMargin) * images.length;

      // Create animation keyframes based on direction
      const keyframes =
        direction === "right"
          ? [
              { transform: "translateX(0)" },
              { transform: `translateX(${singleSetWidth}px)` },
            ]
          : [
              { transform: "translateX(0)" },
              { transform: `translateX(-${singleSetWidth}px)` },
            ];

      const animation = container.animate(keyframes, {
        duration: speed * 1000,
        iterations: Infinity,
        easing: "linear",
      });

      if (isPaused) {
        animation.pause();
      } else {
        animation.play();
      }

      // Store animation reference for cleanup
      (container as any)._animation = animation;
    };

    calculateAndAnimate();

    return () => {
      if ((container as any)._animation) {
        (container as any)._animation.cancel();
      }
    };
  }, [speed, isPaused, images, direction]);

  const handleMouseEnter = () => {
    if (pauseOnHover && containerRef.current) {
      const animation = (containerRef.current as any)._animation;
      if (animation) {
        animation.pause();
      }
      setIsPaused(true);
    }
  };

  const handleMouseLeave = () => {
    if (pauseOnHover && containerRef.current) {
      const animation = (containerRef.current as any)._animation;
      if (animation) {
        animation.play();
      }
      setIsPaused(false);
    }
  };

  return (
    <div className={`w-full overflow-hidden ${className}`}>
      <div
        ref={containerRef}
        className={`flex ${
          isPaused ? "opacity-80" : "opacity-100"
        } transition-opacity duration-300`}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={{
          width: "max-content",
        }}
      >
        {duplicatedImages.map((image, index) => (
          <div
            key={`${image.id}-${index}`}
            className="flex-shrink-0 relative group"
            style={{ marginRight: "0.75rem" }}
          >
            <img
              src={image.src}
              alt={image.alt}
              className={`
                w-72 h-56 object-cover rounded-lg shadow-md
                transition-transform duration-300 hover:scale-105
                ${imageClassName}
              `}
              loading="lazy"
              onError={(e) => {
                console.error(`Failed to load image: ${image.src}`);
                e.currentTarget.style.display = "none";
              }}
            />
            {image.title && (
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all duration-300 rounded-lg flex items-center justify-center">
                <p className="text-white text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-center px-2">
                  {image.title}
                </p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

// Example usage component for demonstration
export function InfiniteCarouselDemo() {
  const sampleImages: ImageItem[] = [
    {
      id: "1",
      src: "/images/Frame 4.jpg",
      alt: "Design Frame 4",
      title: "Frame Design 4",
    },
    {
      id: "2",
      src: "/images/Frame 5.jpg",
      alt: "Design Frame 5",
      title: "Frame Design 5",
    },
    {
      id: "3",
      src: "/images/Frame 6.jpg",
      alt: "Design Frame 6",
      title: "Frame Design 6",
    },
    {
      id: "4",
      src: "/images/Frame 7.jpg",
      alt: "Design Frame 7",
      title: "Frame Design 7",
    },
    {
      id: "5",
      src: "/images/Frame 8.jpg",
      alt: "Design Frame 8",
      title: "Frame Design 8",
    },
  ];

  return (
    <div className="w-full">
      <h2 className="text-2xl font-bold mb-6 text-center">
        Infinite Image Carousel Demo
      </h2>

      {/* Basic carousel */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold mb-4">
          Basic Carousel (Left Direction)
        </h3>
        <InfiniteCarousel
          images={sampleImages}
          speed={15}
          direction="left"
          className="bg-gray-50 p-6 rounded-xl shadow-sm"
        />
      </div>

      {/* Right direction carousel */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold mb-4">Right Direction Carousel</h3>
        <InfiniteCarousel
          images={sampleImages}
          speed={20}
          direction="right"
          className="bg-gray-50 p-6 rounded-xl shadow-sm"
        />
      </div>

      {/* Faster carousel without pause on hover */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold mb-4">
          Fast Carousel (No Pause on Hover)
        </h3>
        <InfiniteCarousel
          images={sampleImages}
          speed={8}
          direction="left"
          pauseOnHover={false}
          className="bg-gray-50 p-6 rounded-xl shadow-sm"
          imageClassName="w-64 h-48"
        />
      </div>
    </div>
  );
}
