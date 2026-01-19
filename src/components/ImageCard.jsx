// src/components/ImageCard.jsx

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button.jsx";
import { Card, CardContent } from "@/components/ui/card.jsx";
import { Heart, Eye } from "lucide-react";
import { ImageWithFallback } from "./ImageWithFallback.jsx";

const truncatePrompt = (text, maxLength = 120) => {
  return text.length > maxLength ? text.substring(0, maxLength) + "..." : text;
};

const getRandomTransform = () => {
  const x = Math.random() * 400 - 200;
  const y = Math.random() * 400 - 200;
  const rotate = Math.random() * 60 - 30;
  return { x, y, rotate };
};

export function ImageCard({
  image,
  stats,
  isLiked,
  onImageClick,
  onLikeClick,
}) {
  return (
    <motion.div
      key={image.id}
      initial={{ opacity: 0, ...getRandomTransform() }}
      whileInView={{ opacity: 1, x: 0, y: 0, rotate: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ type: "spring", stiffness: 50, damping: 15 }}
      whileHover={{ y: -5 }}
    >
      <Card
        className="group cursor-pointer transition-all duration-300 hover:shadow-2xl hover:shadow-violet-200/50 overflow-hidden border-0 bg-transparent"
        onClick={() => onImageClick(image)}
      >
        <div className="relative">
          <ImageWithFallback
            src={image.imageUrl}
            alt={image.title}
            className="w-full h-auto object-cover transition-all duration-500 group-hover:scale-105"
          />
          <div className="absolute top-3 left-3 flex h-6 w-6 items-center justify-center rounded-full bg-black/40 text-xs font-bold text-white backdrop-blur-sm">
            {image.id}
          </div>
          <Button
            variant="ghost"
            size="icon"
            className={`absolute top-3 right-3 transition-all duration-300 ${
              isLiked
                ? "bg-white/90"
                : "text-white bg-black/20 hover:bg-white/90 hover:text-red-500"
            }`}
            onClick={(e) => onLikeClick(image.id, e)}
          >
            <motion.div
              whileTap={{ scale: 1.4, rotate: 15 }}
              transition={{ duration: 0.2 }}
            >
              <Heart
                className={`h-4 w-4 ${
                  isLiked ? "fill-current text-red-500" : ""
                }`}
              />
            </motion.div>
          </Button>
        </div>
        <CardContent className="p-6">
          <h3 className="text-xl font-semibold mb-3 text-card-foreground text-center">
            {image.title}
          </h3>
          <p className="text-sm leading-relaxed text-muted-foreground h-12">
            {" "}
            {/* Ajout d'une hauteur fixe pour l'alignement */}
            {truncatePrompt(image.prompt)}
          </p>
          <div className="flex justify-between items-center mt-4 text-xs text-gray-500">
            <span className="flex items-center gap-1">
              <Heart className="h-3 w-3" />
              {stats?.likes || 0}
            </span>
            <span className="flex items-center gap-1">
              <Eye className="h-3 w-3" />
              {stats?.views || 0}
            </span>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
