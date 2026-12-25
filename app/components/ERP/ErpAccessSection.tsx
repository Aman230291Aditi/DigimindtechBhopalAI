"use client";
import { MotionConfig, motion } from "motion/react";
import AccessIntro from "../AccessIntro";
import AccessForm, { type AccessFormProps } from "../AccessForm";

/** Page = exactly two sections: <AccessIntro /> (left) and <AccessForm /> (right). */
export default function ErpAccessSection({ onSubmit, privacyHref }: AccessFormProps) {
  return (
    <MotionConfig reducedMotion="user">
      <section className="relative overflow-hidden bg-[#f2f2f2] font-sans text-[#1a1a1a] dark:bg-[#0b1020] dark:text-[#eef1fb]">
        <motion.div aria-hidden
          animate={{ x: [0, 60, 0], y: [0, -40, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -bottom-40 -left-32 size-[460px] rounded-full bg-[#2d56d7]/15 blur-3xl" />

        <div className="relative mx-auto grid max-w-[1400px] gap-12 px-6 py-16 sm:px-10 lg:grid-cols-[1fr_minmax(0,720px)] lg:gap-20 lg:px-12 lg:py-24">
          <AccessIntro />
          <AccessForm onSubmit={onSubmit} privacyHref={privacyHref} />
        </div>
      </section>
    </MotionConfig>
  );
}
