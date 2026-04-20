import { motion } from "framer-motion";

export default function PageBanner({ image, title, subtitle, align = "left" }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      className="section-space"
    >
      <div className="container-shell">
        <div className="panel overflow-hidden">
          <div className="grid items-stretch gap-0 md:grid-cols-[1.2fr_0.8fr]">
            <div className="relative z-10 p-8 md:p-12">
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-amber-300/80">
                Guildbound
              </p>
              <h1 className="page-title">{title}</h1>
              <p className="mt-4 page-subtitle">{subtitle}</p>
            </div>

            <div className="relative min-h-[280px] md:min-h-full">
              <img
                src={image}
                alt={title}
                className={`h-full w-full object-cover ${align === "right" ? "object-right" : "object-center"}`}
              />
              <div className="absolute inset-0 bg-gradient-to-l from-transparent via-[#0b0a12]/15 to-[#0b0a12]/75" />
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}