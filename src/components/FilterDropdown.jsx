// Dans src/components/FilterDropdown.jsx

import { Button } from "@/components/ui/button.jsx";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu.jsx";
// On importe les icônes dont on a besoin
import {
  Filter,
  Shirt,
  Dumbbell,
  Building2,
  Clapperboard,
  Paintbrush,
  Contrast,
  Bot,
  Sun,
  Glasses,
  Briefcase,
  Trees,
  Film,
  User,
} from "lucide-react";

// On crée un dictionnaire pour associer chaque tag à une icône
const tagIcons = {
  All: <Filter className="h-4 w-4 mr-2" />,
  Suit: <Briefcase className="h-4 w-4 mr-2" />,
  Casual: <Shirt className="h-4 w-4 mr-2" />,
  Urban: <Building2 className="h-4 w-4 mr-2" />,
  Cinematic: <Clapperboard className="h-4 w-4 mr-2" />,
  Creative: <Paintbrush className="h-4 w-4 mr-2" />,
  Monochrome: <Contrast className="h-4 w-4 mr-2" />,
  Avatar: <Bot className="h-4 w-4 mr-2" />,
  Gym: <Dumbbell className="h-4 w-4 mr-2" />,
  Summer: <Sun className="h-4 w-4 mr-2" />,
  Fashion: <Glasses className="h-4 w-4 mr-2" />,
  Formal: <Briefcase className="h-4 w-4 mr-2" />,
  Nature: <Trees className="h-4 w-4 mr-2" />,
  Noir: <Film className="h-4 w-4 mr-2" />,
  Office: <Briefcase className="h-4 w-4 mr-2" />,
  Professional: <Briefcase className="h-4 w-4 mr-2" />,
  Titanic: <User className="h-4 w-4 mr-2" />,
};

export function FilterDropdown({ tags, selectedTag, onTagChange }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          className="rounded-full w-full sm:w-auto flex-shrink-0"
        >
          {tagIcons[selectedTag] || <Filter className="h-4 w-4 mr-2" />}
          {selectedTag === "All" ? "Catégories" : selectedTag}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56 bg-white/80 dark:bg-gray-800/80 backdrop-blur-md border-gray-200 dark:border-gray-700">
        <DropdownMenuLabel>Filtrer par catégorie</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuRadioGroup value={selectedTag} onValueChange={onTagChange}>
          {tags.map((tag) => (
            <DropdownMenuRadioItem
              key={tag}
              value={tag}
              className="flex items-center"
            >
              {/* On affiche l'icône correspondante */}
              {tagIcons[tag] || <Filter className="h-4 w-4 mr-2" />}
              <span>{tag}</span>
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
