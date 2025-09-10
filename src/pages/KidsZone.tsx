import React from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { motion } from "framer-motion";
import { Film, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const KidsZone = () => {
  // Sample kid-friendly video data
  const videos = [
    {
      id: "k1",
      title: "Lion King",
      description: "Watch the story of the Lion King.",
      thumbnail: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800",
      embedId: "LnqikN644lM",
      duration: "5:00",
      category: "Animals"
    },
    {
      id: "k2",
      title: "Lavender Blue Dilly Dilly",
      description: "Watch the story of Dilly Dilly from cinderlla.",
      thumbnail: "https://i.pinimg.com/736x/04/79/6d/04796d4b858bcd8221a341ba4fe57026.jpg?auto=format&fit=crop&w=800",
      embedId: "eg9mjDeDaBQ",
      duration: "6:30",
      category: "Fantasy"
    },
    {
      id: "k3",
      title: "Doremon",
      description: "Doremon title track.",
      thumbnail: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800",
      embedId: "pwmaRKtCa20",
      duration: "4:45",
      category: "Cartoon"
    },
    {
      id: "k4",
      title: "Aasman Ko Chukar Dekha",
      description: "Aasman Ko Chukar Dekha song from the movie Taare Zameen Par.",
      thumbnail: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800",
      embedId: "Abk7L9zmbG4",
      duration: "3:20",
      category: "Fantasy"
    },
    {
      id: "k5",
      title: "You are my honey bunch , cuppy cake song,sugar plum song with lyrics",
      description: "You are my honey bunch , cuppy cake song.",
      thumbnail: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800",
      embedId: "x55A69SSvsg",
      duration: "2:50",
      category: "Kids Songs"
    },
    {
      id: "k6",
      title: "Lakdiki ki Kathi",
      description: "Motu Patlu title track.",
      thumbnail: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800",
      embedId: "wSs2n5abdmg",
      duration: "3:15",
      category: "Song"
    }


  ];

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-r from-pink-300 via-purple-300 to-indigo-400">
      <Navbar />
      <main className="flex-1 container py-6">
        <div className="mb-10 text-center text-white">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Film className="h-8 w-8 text-yellow-300" />
            <h1 className="text-4xl font-extrabold">Kids Zone Videos</h1>
          </div>
          <p className="max-w-xl mx-auto text-lg">
            Enjoy our collection of fun and educational videos specially curated for kids!
          </p>
        </div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, staggerChildren: 0.1 }}
        >
          {videos.map((video) => (
            <motion.div 
              key={video.id}
              className="bg-white rounded-lg shadow-lg flex flex-col overflow-hidden"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="relative">
                <div className="aspect-video w-full">
                  <iframe
                    src={`https://www.youtube.com/embed/${video.embedId}`}
                    title={video.title}
                    className="w-full h-full"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
                <div className="absolute bottom-2 right-2 bg-yellow-400 text-black text-xs px-2 py-1 rounded">
                  {video.duration}
                </div>
              </div>
              <div className="p-4 flex-1 flex flex-col">
                <h3 className="font-bold text-lg mb-1 text-purple-700">{video.title}</h3>
                <p className="text-purple-600 flex-1">{video.description}</p>
                <div className="flex justify-between items-center mt-3">
                  <span className="text-xs bg-purple-200 px-2 py-1 rounded-full text-purple-800">
                    {video.category}
                  </span>
                  <Button 
                    variant="link" 
                    size="sm" 
                    className="text-purple-700 p-0"
                    asChild
                  >
                    <Link to={`/kidszone/video/${video.id}`}>
                      Watch Now
                    </Link>
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </main>
      <Footer />
    </div>
  );
};

export default KidsZone;
