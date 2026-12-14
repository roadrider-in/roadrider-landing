import { ReactNode, useRef } from "react";
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";

export const EDITORIAL_EASE: [number, number, number, number] = [
  0.22, 1, 0.36, 1,
];

interface AnimatedSectionProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  yOffset?: number;
}

export function AnimatedSection({
  children,
  className = "",
  delay = 0,
  yOffset = 24,
}: AnimatedSectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const isInView = useInView(ref, { once: true, amount: "some" });

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: yOffset }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: yOffset }}
      transition={{
        duration: 0.68,
        delay,
        ease: EDITORIAL_EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface MaskedHeadingProps {
  lines: string[];
  className?: string;
  lineClassName?: string;
  as?: "h1" | "h2" | "h3";
  delay?: number;
  immediate?: boolean;
}

export function MaskedHeading({
  lines,
  className = "",
  lineClassName = "",
  as = "h2",
  delay = 0,
  immediate = false,
}: MaskedHeadingProps) {
  const containerRef = useRef<HTMLHeadingElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const isInView = useInView(containerRef, { once: true, amount: "some" });
  const visible = immediate || isInView;
  const Tag = as;

  return (
    <Tag ref={containerRef} className={className}>
      {lines.map((line, index) => (
        <span
          key={`${line}-${index}`}
          className="block overflow-hidden pb-[0.12em] -mb-[0.12em]"
        >
          {shouldReduceMotion ? (
            <span className={`block ${lineClassName}`}>{line}</span>
          ) : (
            <motion.span
              className={`block ${lineClassName}`}
              initial={{ y: "105%", opacity: 0 }}
              animate={
                visible ? { y: "0%", opacity: 1 } : { y: "105%", opacity: 0 }
              }
              transition={{
                duration: 0.78,
                delay: delay + index * 0.09,
                ease: EDITORIAL_EASE,
              }}
            >
              {line}
            </motion.span>
          )}
        </span>
      ))}
    </Tag>
  );
}

interface RevealImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  delay?: number;
  priority?: boolean;
}

export function RevealImage({
  src,
  alt,
  className = "",
  imgClassName = "",
  delay = 0.06,
  priority = false,
}: RevealImageProps) {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const isInView = useInView(ref, { once: true, amount: "some" });

  if (shouldReduceMotion) {
    return (
      <div className={`overflow-hidden ${className}`}>
        <img
          src={src}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          className={`h-full w-full object-cover ${imgClassName}`}
        />
      </div>
    );
  }

  return (
    <motion.div
      ref={ref}
      initial={{ clipPath: "inset(10% 0% 0% 0%)", opacity: 0 }}
      animate={
        isInView
          ? { clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }
          : { clipPath: "inset(10% 0% 0% 0%)", opacity: 0 }
      }
      transition={{
        duration: 0.84,
        delay,
        ease: EDITORIAL_EASE,
      }}
      className={`overflow-hidden ${className}`}
    >
      <motion.img
        src={src}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        initial={{ scale: 1.07 }}
        animate={isInView ? { scale: 1 } : { scale: 1.07 }}
        transition={{
          duration: 1.0,
          delay,
          ease: EDITORIAL_EASE,
        }}
        className={`h-full w-full object-cover ${imgClassName}`}
      />
    </motion.div>
  );
}

interface ParallaxFrameProps {
  children: ReactNode;
  className?: string;
  offset?: number;
}

export function ParallaxFrame({
  children,
  className = "",
  offset = 36,
}: ParallaxFrameProps) {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [-offset, offset]);

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      {shouldReduceMotion ? (
        <div className="h-full w-full">{children}</div>
      ) : (
        <motion.div style={{ y }} className="h-full w-full will-change-transform">
          {children}
        </motion.div>
      )}
    </div>
  );
}
