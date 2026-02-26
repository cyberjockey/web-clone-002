import { p as t, g as i, s } from "./app-xdznotNO.js";
import { A as e } from "./AnimationContext-CP5ToJZ_.js";
customElements.define(
  "c-stack-vision",
  class StackVision extends t {
    mount() {
      ((this.context = new e()), this.getElems());
    }
    unmount() {
      this.context.kill();
    }
    getElems() {
      ((this.$cards = this.$All(".stack-vision-card")),
        (this.$overlay = this.$All(".stack-vision-card-overlay")));
    }
    ready() {
      this.initTriggers();
    }
    initTriggers() {
      this.$cards.forEach((t, e) => {
        if (e < this.$cards.length - 1) {
          const o = i.timeline({ defaults: { ease: "none" } });
          o.to(t, {
            scale: s.isMobile ? 0.85 : 0.95,
            y: s.isMobile ? -s.remToPixel(3) : s.remToPixel(5),
          }).to(this.$overlay[e], { opacity: 0.7 }, 0);
          const r = s.scrollTrigger.create({
            trigger: t,
            start: "top top",
            end: "top+=100% top",
            scrub: 0.2,
            animation: o,
          });
          this.context.add(r);
        }
      });
    }
    resizeX() {
      (this.context.kill(),
        setTimeout(() => {
          this.initTriggers();
        }, 100));
    }
  },
);
