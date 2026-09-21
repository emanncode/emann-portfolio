import { motion } from "framer-motion";
import { ExternalLink, ArrowRight } from "lucide-react";

export default function PortfolioRedirectModal({ onContinue }: { onContinue: () => void }) {
  return (
    <div className="fixed inset-0 z-[99999] flex items-center justify-center bg-bg/90 p-4 backdrop-blur-md">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-md overflow-hidden rounded-2xl border border-border bg-surface p-8 shadow-2xl relative"
      >
        <div className="flex flex-col items-center text-center">
          <div className="mb-6 rounded-full bg-primary/10 p-4 text-primary">
            <ExternalLink size={32} />
          </div>
          
          <h2 className="mb-3 font-display text-3xl tracking-wide text-text">New Portfolio Available</h2>
          
          <p className="mb-8 text-white/50 text-sm leading-relaxed">
            I have a new, updated portfolio available at{" "}
            <span className="text-white font-medium">emanncode.work</span>.
            Would you like to view the new site or continue exploring this one?
          </p>
          
          <div className="flex w-full flex-col gap-3">
            <a
              href="https://emanncode.work"
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary py-3 px-4 font-bold text-bg transition-transform hover:scale-[1.02] active:scale-[0.98]"
            >
              Go to New Portfolio
              <ArrowRight size={18} />
            </a>
            
            <button
              onClick={onContinue}
              className="flex w-full items-center justify-center gap-2 rounded-lg border border-border bg-transparent py-3 px-4 text-white/50 transition-colors hover:bg-white/5 hover:text-text"
            >
              Continue Here
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
