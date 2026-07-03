import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Play, BookOpen, Search, Download, ExternalLink, Youtube } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { useSearchParams } from "react-router";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface Tutorial {
  id: string;
  titleKey: string;
  descriptionKey: string;
  category: "cropYield" | "homeFarming" | "fertilizerIrrigation" | "marketSelling";
  duration: string;
  views: string;
  thumbnailUrl: string;
  youtubeUrl: string;
}

export function TutorialsHub() {
  const { t } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");

  // Update category based on URL parameter
  useEffect(() => {
    const categoryParam = searchParams.get("category");
    if (categoryParam) {
      setSelectedCategory(categoryParam);
    }
  }, [searchParams]);

  const tutorials: Tutorial[] = [
    {
      id: "1",
      titleKey: "tutorials.tutorials.organicVegetables.title",
      descriptionKey: "tutorials.tutorials.organicVegetables.description",
      category: "homeFarming",
      duration: "15:30",
      views: "2.5K",
      thumbnailUrl: "https://images.unsplash.com/photo-1631337902392-b4bb679fbfdb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvcmdhbmljJTIwdmVnZXRhYmxlcyUyMGZhcm1pbmd8ZW58MXx8fHwxNzc2MzIxMzgxfDA&ixlib=rb-4.1.0&q=80&w=1080",
      youtubeUrl: "https://youtube.com/results?search_query=organic+vegetable+farming+tutorial",
    },
    {
      id: "2",
      titleKey: "tutorials.tutorials.wheatYield.title",
      descriptionKey: "tutorials.tutorials.wheatYield.description",
      category: "cropYield",
      duration: "22:15",
      views: "5.2K",
      thumbnailUrl: "https://images.unsplash.com/photo-1688320243376-69b68a8f656f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aGVhdCUyMGZpZWxkJTIwaGFydmVzdHxlbnwxfHx8fDE3NzYyMzgzMzN8MA&ixlib=rb-4.1.0&q=80&w=1080",
      youtubeUrl: "https://youtube.com/results?search_query=wheat+yield+maximization",
    },
    {
      id: "3",
      titleKey: "tutorials.tutorials.dripIrrigation.title",
      descriptionKey: "tutorials.tutorials.dripIrrigation.description",
      category: "fertilizerIrrigation",
      duration: "18:45",
      views: "3.8K",
      thumbnailUrl: "https://images.unsplash.com/photo-1721980537549-ceddce56ea5d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkcmlwJTIwaXJyaWdhdGlvbiUyMHN5c3RlbXxlbnwxfHx8fDE3NzYzMjEzODF8MA&ixlib=rb-4.1.0&q=80&w=1080",
      youtubeUrl: "https://youtube.com/results?search_query=drip+irrigation+setup+guide",
    },
    {
      id: "4",
      titleKey: "tutorials.tutorials.marketPricing.title",
      descriptionKey: "tutorials.tutorials.marketPricing.description",
      category: "marketSelling",
      duration: "12:30",
      views: "4.1K",
      thumbnailUrl: "https://images.unsplash.com/photo-1690934164598-99267828e900?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXJtZXJzJTIwbWFya2V0JTIwdmVnZXRhYmxlc3xlbnwxfHx8fDE3NzYyODk0OTJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
      youtubeUrl: "https://youtube.com/results?search_query=agricultural+market+pricing",
    },
    {
      id: "5",
      titleKey: "tutorials.tutorials.homeGarden.title",
      descriptionKey: "tutorials.tutorials.homeGarden.description",
      category: "homeFarming",
      duration: "20:00",
      views: "6.3K",
      thumbnailUrl: "https://images.unsplash.com/photo-1611511449908-4835bf24a62c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob21lJTIwdmVnZXRhYmxlJTIwZ2FyZGVufGVufDF8fHx8MTc3NjMyMTM4Mnww&ixlib=rb-4.1.0&q=80&w=1080",
      youtubeUrl: "https://youtube.com/results?search_query=home+vegetable+garden+beginners",
    },
    {
      id: "6",
      titleKey: "tutorials.tutorials.soilTesting.title",
      descriptionKey: "tutorials.tutorials.soilTesting.description",
      category: "cropYield",
      duration: "14:20",
      views: "2.9K",
      thumbnailUrl: "https://images.unsplash.com/photo-1537255343027-6dc64e09f781?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2lsJTIwdGVzdGluZyUyMGFncmljdWx0dXJlfGVufDF8fHx8MTc3NjI3ODg3Mnww&ixlib=rb-4.1.0&q=80&w=1080",
      youtubeUrl: "https://youtube.com/results?search_query=soil+testing+analysis+tutorial",
    },
    {
      id: "7",
      titleKey: "tutorials.tutorials.compostMaking.title",
      descriptionKey: "tutorials.tutorials.compostMaking.description",
      category: "fertilizerIrrigation",
      duration: "16:40",
      views: "3.5K",
      thumbnailUrl: "https://images.unsplash.com/photo-1631337902392-b4bb679fbfdb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvcmdhbmljJTIwdmVnZXRhYmxlcyUyMGZhcm1pbmd8ZW58MXx8fHwxNzc2MzIxMzgxfDA&ixlib=rb-4.1.0&q=80&w=1080",
      youtubeUrl: "https://youtube.com/results?search_query=organic+compost+making",
    },
    {
      id: "8",
      titleKey: "tutorials.tutorials.pestManagement.title",
      descriptionKey: "tutorials.tutorials.pestManagement.description",
      category: "cropYield",
      duration: "19:10",
      views: "4.7K",
      thumbnailUrl: "https://images.unsplash.com/photo-1688320243376-69b68a8f656f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aGVhdCUyMGZpZWxkJTIwaGFydmVzdHxlbnwxfHx8fDE3NzYyMzgzMzN8MA&ixlib=rb-4.1.0&q=80&w=1080",
      youtubeUrl: "https://youtube.com/results?search_query=natural+pest+management",
    },
    {
      id: "9",
      titleKey: "tutorials.tutorials.waterConservation.title",
      descriptionKey: "tutorials.tutorials.waterConservation.description",
      category: "fertilizerIrrigation",
      duration: "13:55",
      views: "3.2K",
      thumbnailUrl: "https://images.unsplash.com/photo-1721980537549-ceddce56ea5d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkcmlwJTIwaXJyaWdhdGlvbiUyMHN5c3RlbXxlbnwxfHx8fDE3NzYzMjEzODF8MA&ixlib=rb-4.1.0&q=80&w=1080",
      youtubeUrl: "https://youtube.com/results?search_query=water+conservation+farming",
    },
    {
      id: "10",
      titleKey: "tutorials.tutorials.cropRotation.title",
      descriptionKey: "tutorials.tutorials.cropRotation.description",
      category: "cropYield",
      duration: "17:25",
      views: "2.8K",
      thumbnailUrl: "https://images.unsplash.com/photo-1611511449908-4835bf24a62c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob21lJTIwdmVnZXRhYmxlJTIwZ2FyZGVufGVufDF8fHx8MTc3NjMyMTM4Mnww&ixlib=rb-4.1.0&q=80&w=1080",
      youtubeUrl: "https://youtube.com/results?search_query=crop+rotation+strategies",
    },
    {
      id: "11",
      titleKey: "tutorials.tutorials.fertilizerApplication.title",
      descriptionKey: "tutorials.tutorials.fertilizerApplication.description",
      category: "fertilizerIrrigation",
      duration: "15:00",
      views: "4.3K",
      thumbnailUrl: "https://images.unsplash.com/photo-1537255343027-6dc64e09f781?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2lsJTIwdGVzdGluZyUyMGFncmljdWx0dXJlfGVufDF8fHx8MTc3NjI3ODg3Mnww&ixlib=rb-4.1.0&q=80&w=1080",
      youtubeUrl: "https://youtube.com/results?search_query=fertilizer+application+best+practices",
    },
    {
      id: "12",
      titleKey: "tutorials.tutorials.sellingStrategies.title",
      descriptionKey: "tutorials.tutorials.sellingStrategies.description",
      category: "marketSelling",
      duration: "21:30",
      views: "5.6K",
      thumbnailUrl: "https://images.unsplash.com/photo-1690934164598-99267828e900?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXJtZXJzJTIwbWFya2V0JTIwdmVnZXRhYmxlc3xlbnwxfHx8fDE3NzYyODk0OTJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
      youtubeUrl: "https://youtube.com/results?search_query=direct+selling+farmers",
    },
  ];

  const categories = [
    { key: "all", label: t("tutorials.filters.all") },
    { key: "cropYield", label: t("tutorials.filters.cropYield") },
    { key: "homeFarming", label: t("tutorials.filters.homeFarming") },
    { key: "fertilizerIrrigation", label: t("tutorials.filters.fertilizerIrrigation") },
    { key: "marketSelling", label: t("tutorials.filters.marketSelling") },
  ];

  const filteredTutorials = tutorials.filter((tutorial) => {
    const matchesCategory = selectedCategory === "all" || tutorial.category === selectedCategory;
    const matchesSearch =
      searchQuery === "" ||
      t(tutorial.titleKey).toLowerCase().includes(searchQuery.toLowerCase()) ||
      t(tutorial.descriptionKey).toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });



  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50 p-6">
      {/* Header with Language Switcher */}
      <div className="max-w-7xl mx-auto mb-6">
        <div className="flex justify-between items-start">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-4xl font-bold text-green-900 mb-2 flex items-center gap-3">
              <div className="bg-green-600 p-3 rounded-xl">
                <BookOpen className="w-8 h-8 text-white" />
              </div>
              {t("tutorials.title")}
            </h1>
            <p className="text-lg text-green-700">{t("tutorials.subtitle")}</p>
          </motion.div>
          <LanguageSwitcher />
        </div>
      </div>

      {/* Search Bar */}
      <div className="max-w-7xl mx-auto mb-6">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="relative"
        >
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-green-600 w-5 h-5" />
          <input
            type="text"
            placeholder={t("tutorials.searchPlaceholder")}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-4 rounded-xl border-2 border-green-200 focus:border-green-500 focus:outline-none text-lg bg-white"
          />
        </motion.div>
      </div>

      {/* Category Filters */}
      <div className="max-w-7xl mx-auto mb-8">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap gap-3"
        >
          {categories.map((category, index) => (
            <motion.button
              key={category.key}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 + index * 0.05 }}
              onClick={() => setSelectedCategory(category.key)}
              className={`px-6 py-3 rounded-xl font-semibold transition-all text-lg ${
                selectedCategory === category.key
                  ? "bg-green-600 text-white shadow-lg scale-105"
                  : "bg-white text-green-700 hover:bg-green-100 border-2 border-green-200"
              }`}
            >
              {category.label}
            </motion.button>
          ))}
        </motion.div>
      </div>

      {/* Tutorials Grid */}
      <div className="max-w-7xl mx-auto">
        {filteredTutorials.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTutorials.map((tutorial, index) => (
              <motion.div
                key={tutorial.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + index * 0.05 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all"
              >
                {/* Thumbnail */}
                <div className="relative h-48 overflow-hidden">
                  <ImageWithFallback
                    src={tutorial.thumbnailUrl}
                    alt={t(tutorial.titleKey)}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-20 flex items-center justify-center">
                    <Youtube className="w-16 h-16 text-white opacity-90" />
                  </div>
                  <div className="absolute bottom-3 right-3 bg-black bg-opacity-75 text-white px-3 py-1 rounded-lg text-sm font-semibold">
                    {tutorial.duration}
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3 className="text-xl font-bold text-green-900 mb-2 line-clamp-2">
                    {t(tutorial.titleKey)}
                  </h3>
                  <p className="text-green-700 text-base mb-4 line-clamp-3">
                    {t(tutorial.descriptionKey)}
                  </p>

                  <div className="flex items-center gap-2 text-sm text-green-600 mb-4">
                    <Play className="w-4 h-4" />
                    <span>{tutorial.views} {t("tutorials.views")}</span>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-2">
                    <a
                      href={tutorial.youtubeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 bg-green-600 hover:bg-green-700 text-white px-4 py-3 rounded-xl font-semibold transition-colors flex items-center justify-center gap-2 text-base"
                    >
                      <ExternalLink className="w-4 h-4" />
                      {t("tutorials.watchNow")}
                    </a>
                    <button
                      className="bg-green-100 hover:bg-green-200 text-green-700 p-3 rounded-xl transition-colors"
                      title={t("tutorials.download")}
                    >
                      <Download className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <BookOpen className="w-16 h-16 text-green-400 mx-auto mb-4" />
            <p className="text-2xl text-green-700">{t("tutorials.noResults")}</p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
