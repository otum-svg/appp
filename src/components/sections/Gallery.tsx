import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Maximize2, X } from "lucide-react";

const images = [
  { id: 1, category: "Strength", src: "/images/gallery-2.png", colSpan: "col-span-1 md:col-span-2", rowSpan: "row-span-2" },
  { id: 2, category: "Weight Loss", src: "/images/gallery-1.png", colSpan: "col-span-1", rowSpan: "row-span-1" },
  { id: 3, category: "CrossFit", src: "/images/gallery-3.png", colSpan: "col-span-1", rowSpan: "row-span-1" },
  { id: 4, category: "Strength", src: "/images/program-strength.png", colSpan: "col-span-1", rowSpan: "row-span-1" },
  { id: 5, category: "CrossFit", src: "/images/program-crossfit.png", colSpan: "col-span-1", rowSpan: "row-span-1" },
  { id: 6, category: "Weight Loss", src: "/images/program-cardio.png", colSpan: "col-span-1 md:col-span-2", rowSpan: "row-span-1" },
];

const filters = ["All", "Strength", "Weight Loss", "CrossFit"];

export function Gallery() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const filteredImages = activeFilter === "All" 
    ? images 
    : images.filter(img => img.category === activeFilter);

  return (
    <section id="gallery" className="py-24 bg-[#0B0B0B]">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="h-[2px] w-8 bg-primary"></div>
            <span className="text-primary font-subheading uppercase tracking-widest text-sm">Results</span>
            <div className="h-[2px] w-8 bg-primary"></div>
          </div>
          <h2 className="text-5xl font-heading text-white">TRANSFORMATION <span className="text-primary">GALLERY</span></h2>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-6 py-2 rounded-sm font-subheading text-sm uppercase tracking-wider transition-all duration-300 ${
                activeFilter === filter
                  ? "bg-primary text-white"
                  : "border border-white/20 text-white/70 hover:border-primary hover:text-primary"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Masonry Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-4 grid-rows-auto gap-4 auto-rows-[250px]">
          <AnimatePresence>
            {filteredImages.map((img) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.4 }}
                key={img.id}
                className={`relative group overflow-hidden rounded-lg cursor-pointer ${img.colSpan} ${img.rowSpan}`}
                onClick={() => setSelectedImage(img.src)}
              >
                <img 
                  src={img.src} 
                  alt={`Transformation ${img.id}`} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-primary/20 mix-blend-overlay opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 bg-black/40">
                  <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-white transform scale-50 group-hover:scale-100 transition-transform duration-300">
                    <Maximize2 size={20} />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4 backdrop-blur-sm"
          >
            <button 
              className="absolute top-6 right-6 text-white/50 hover:text-white transition-colors"
              onClick={() => setSelectedImage(null)}
            >
              <X size={40} />
            </button>
            <motion.img
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              src={selectedImage}
              alt="Expanded"
              className="max-w-full max-h-[90vh] object-contain rounded-sm"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
