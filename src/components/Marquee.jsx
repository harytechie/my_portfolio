import { Icon } from "@iconify/react/dist/iconify.js";
import gsap from "gsap";
import { Observer } from "gsap/all";
import { useEffect, useRef } from "react";

gsap.registerPlugin(Observer);

const Marquee = ({
  items,
  className = "text-white bg-black",
  icon = "mdi:star-four-points",
  iconClassName = "",
  reverse = false,
}) => {
  const trackRef = useRef(null);

  useEffect(() => {
    if (!trackRef.current) return;

    // Calculate duration based on width for consistent speed (approx 50px/sec)
    const halfWidth = trackRef.current.scrollWidth / 2;
    const duration = halfWidth > 0 ? halfWidth / 50 : 20;

    const tl = gsap.timeline({
      repeat: -1,
      defaults: { ease: "none" },
    });

    if (reverse) {
      tl.fromTo(
        trackRef.current,
        { xPercent: -50 },
        { xPercent: 0, duration: duration }
      );
    } else {
      tl.fromTo(
        trackRef.current,
        { xPercent: 0 },
        { xPercent: -50, duration: duration }
      );
    }

    const obs = Observer.create({
      type: "wheel,touch",
      onChangeY(self) {
        let factor = 2.5;
        if ((!reverse && self.deltaY < 0) || (reverse && self.deltaY > 0)) {
          factor *= -1;
        }
        gsap
          .timeline({ defaults: { ease: "none" } })
          .to(tl, { timeScale: factor * 2.5, duration: 0.2, overwrite: true })
          .to(tl, { timeScale: factor / 2.5, duration: 1 }, "+=0.3");
      },
    });

    return () => {
      tl.kill();
      obs.kill();
    };
  }, [reverse, items]);

  const content = (
    <>
      {items.map((text, index) => (
        <div
          key={index}
          className="flex items-center gap-x-16 pr-16 md:gap-x-32 md:pr-32"
        >
          <span>{text}</span>
          <Icon icon={icon} className={iconClassName} />
        </div>
      ))}
    </>
  );

  return (
    <div
      className={`overflow-hidden w-full h-20 md:h-[100px] flex items-center marquee-text-responsive font-light uppercase whitespace-nowrap ${className}`}
    >
      <div
        ref={trackRef}
        className="flex w-max whitespace-nowrap will-change-transform"
      >
        <div className="flex shrink-0">
          {content}
        </div>
        <div className="flex shrink-0">
          {content}
        </div>
      </div>
    </div>
  );
};

export default Marquee;
