import { motion } from 'framer-motion';
import { Image, Heart, Eye, Sparkles } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card.jsx';

export function GalleryStats({ images, likedImages }) {
  const totalLikes = images.reduce((sum, img) => sum + img.likes, 0);
  const totalViews = images.reduce((sum, img) => sum + img.views, 0);
  const userLikes = likedImages.size;
  const toolsUsed = [...new Set(images.map(img => img.tool))].length;

  const stats = [
    {
      icon: Image,
      label: 'Images',
      value: images.length,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
    },
    {
      icon: Heart,
      label: 'Likes Total',
      value: totalLikes,
      color: 'text-red-600',
      bgColor: 'bg-red-50',
    },
    {
      icon: Eye,
      label: 'Vues Total',
      value: totalViews,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
    },
    {
      icon: Sparkles,
      label: 'Outils IA',
      value: toolsUsed,
      color: 'text-violet-600',
      bgColor: 'bg-violet-50',
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {stats.map((stat, index) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
        >
          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-sm hover:shadow-md transition-shadow duration-300">
            <CardContent className="p-4 text-center">
              <div className={`inline-flex items-center justify-center w-12 h-12 rounded-full ${stat.bgColor} mb-3`}>
                <stat.icon className={`h-6 w-6 ${stat.color}`} />
              </div>
              <div className="text-2xl font-bold text-gray-800 mb-1">
                {stat.value.toLocaleString()}
              </div>
              <div className="text-sm text-gray-600">{stat.label}</div>
            </CardContent>
          </Card>
        </motion.div>
      ))}
    </div>
  );
}
