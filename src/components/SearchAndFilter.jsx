import { useState } from "react";
import { Search, Filter, X } from "lucide-react";
import { Button } from "@/components/ui/button.jsx";
import { Input } from "@/components/ui/input.jsx";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select.jsx";
import { Badge } from "@/components/ui/badge.jsx";

export function SearchAndFilter({
  searchTerm,
  onSearchChange,
  selectedTool,
  onToolChange,
  availableTools,
  totalImages,
  filteredCount,
}) {
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const clearFilters = () => {
    onSearchChange("");
    onToolChange("all");
    setIsFilterOpen(false);
  };

  const hasActiveFilters = searchTerm || selectedTool !== "all";

  return (
    <div className="mb-8 space-y-4">
      {/* Barre de recherche principale */}
      <div className="relative max-w-2xl mx-auto">
        <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
        <Input
          type="text"
          placeholder="Rechercher par titre ou prompt..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          className="pl-12 pr-4 py-3 text-lg border-2 border-gray-200 rounded-xl focus:border-violet-400 focus:ring-violet-400 bg-white/80 backdrop-blur-sm"
        />
      </div>
      {/* Filtres et statistiques */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            onClick={() => setIsFilterOpen(!isFilterOpen)}
            className="flex items-center gap-2 hover:bg-violet-50 hover:border-violet-300"
          >
            <Filter className="h-4 w-4" />
            Filtres
            {hasActiveFilters && (
              <Badge
                variant="secondary"
                className="ml-1 bg-violet-100 text-violet-800"
              >
                {(searchTerm ? 1 : 0) + (selectedTool !== "all" ? 1 : 0)}
              </Badge>
            )}
          </Button>

          {hasActiveFilters && (
            <Button
              variant="ghost"
              size="sm"
              onClick={clearFilters}
              className="text-gray-500 hover:text-gray-700"
            >
              <X className="h-4 w-4 mr-1" />
              Effacer
            </Button>
          )}
        </div>

        <div className="text-sm text-gray-600">
          {filteredCount === totalImages ? (
            <span>{totalImages} images au total</span>
          ) : (
            <span>
              {filteredCount} sur {totalImages} images
            </span>
          )}
        </div>
      </div>
      Panneau de filtres
      {isFilterOpen && (
        <div className="bg-white/90 backdrop-blur-sm border border-gray-200 rounded-xl p-6 space-y-4">
          <h3 className="font-semibold text-gray-800 mb-4">
            Filtrer par outil IA
          </h3>

          <Select value={selectedTool} onValueChange={onToolChange}>
            <SelectTrigger className="w-full sm:w-64">
              <SelectValue placeholder="Sélectionner un outil" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Tous les outils</SelectItem>
              {availableTools.map((tool) => (
                <SelectItem key={tool} value={tool}>
                  {tool}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* Filtres actifs */}
          {hasActiveFilters && (
            <div className="flex flex-wrap gap-2 pt-2">
              <span className="text-sm text-gray-600">Filtres actifs :</span>
              {searchTerm && (
                <Badge
                  variant="outline"
                  className="bg-blue-50 text-blue-700 border-blue-200"
                >
                  Recherche: "{searchTerm}"
                  <button
                    onClick={() => onSearchChange("")}
                    className="ml-2 hover:text-blue-900"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              )}
              {selectedTool !== "all" && (
                <Badge
                  variant="outline"
                  className="bg-violet-50 text-violet-700 border-violet-200"
                >
                  Outil: {selectedTool}
                  <button
                    onClick={() => onToolChange("all")}
                    className="ml-2 hover:text-violet-900"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
