import { AnimatePresence, motion } from "framer-motion";

interface Props {
  message?: string | null;
  type?: "success" | "error";
}

const AnimateMessage = ({ message = "", type = "success" }: Props) => {
  return (
    <div className="flex items-center justify-end h-4 mb-4">
      <AnimatePresence mode="wait">
        {message && (
          <motion.p
            key={message} // IMPORTANT for animation on change
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            transition={{ duration: 0.3 }}
            className={`text-xs font-normal ${
              type === "success" ? "text-green" : "text-red"
            }`}
            dir="ltr"
          >
            {message}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AnimateMessage;
