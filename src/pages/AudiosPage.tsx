import React from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Music, DownloadCloud } from "lucide-react";
import { motion } from "framer-motion";

const AudiosPage = () => {
  // Sample audio data with additional fields for author and categories
  const audios = [
    {
      id: "a1",
      title: "Jeeya",
      author: "DIMMYSAD",
      description: "Drum&Bass Electronic Instrumental",
      src: "/Audio2.mp3",
      duration: "2:11",
      categories: ["Drum n bass", "Breakbeat", "Discovery"]
    },
    {
      id: "a2",
      title: "Prem's Theme",
      author: "Papon",
      description: "Abstract, Background",
      src: "/Audio1.mp3",
      duration: "1:14",
      categories: ["Future bass", "Abstract", "Background"]
    },
    {
      id: "a3",
      title: "Garaj Garaj",
      author: "Pandit Radhe Mohan",
      description: "Action, Trailer",
      src: "/audio10.mp3",
      duration: "3:48",
      categories: ["Indian", "Raga", "Malhar"]
    },
    {
      id: "a4",
      title: "Chankya",
      author: "Rishab Rikiram Sharma",
      description: "Sitar, Indian Classical",
      src: "/audio12.mp3",
      duration: "2:00",
      categories: ["Classical", "Indian", "Sitar"]
    },
    {
      id: "a5",
      title: "Alabela Sajana",
      author: "Pandit Jas Raj",
      description: "Sitar, Indian Classical",
      src: "/audio5.mp3",
      duration: "2:00",
      categories: ["Classical", "Indian", "Sitar"]
    },
     {
      id: "a6",
      title: "Jai Bhavani",
      author: "Marathi Flock",
      description: "Marathi, Devotional",
      src: "/audio8.mp3",
      duration: "2:00",
      categories: ["Devotional", "Marathi", "Folk"]
    },
     {
      id: "a7",
      title: "Ek Onkar",
      author: "Gurbani",
      description: "Sikh, Spiritual",
      src: "/audio9.mp3",
      duration: "2:00",
      categories: ["Spiritual", "Sikh", "Gurbani"]
    },
     {
      id: "a8",
      title: "Tajdar-e-Haram",
      author: "Qwalli",
      description: "Qwalli, Sufi",
      src: "/audio11.mp3",
      duration: "2:00",
      categories: ["Sufi", "Qwalli", "Spiritual"]
    },
     {
      id: "a10",
      title: "Chamba Kitani Door",
      author: "Himachali Folk",
      description: "Himachali, Folk",
      src: "/audio14.mp3",
      duration: "2:00",
      categories: ["Folk", "Himachali", "Traditional"]
    },
     {
      id: "a11",
      title: "When I will grow up",
      author: "Singer",
      description: "When i will grow up, English",
      src: "/audio15.mp3",
      duration: "2:00",
      categories: ["English", "Childhood", "Discovery"]
    },
     {
      id: "a12",
      title: "Rajyabhishek",
      author: "Sanskriti",
      description: "Rajyabhishek, Sanskrit",
      src: "/audio16.mp3",
      duration: "2:00",
      categories: ["Sanskrit", "Rajyabhishek", "Traditional"]
    },
     {
      id: "a13",
      title: "Chudhary",
      author: "Amit Trivedi",
      description: "Chudhary, Hindi",
      src: "/audio17.mp3",
      duration: "2:33",
      categories: ["Hindi", "Folk", "Traditional"]
    },
     {
      id: "a14",
      title: "Ekla Chalo Re",
      author: "Rabindranath Tagore",
      description: "Ekla Chalo Re, Bengali",
      src: "/audio18.mp3",
      duration: "3:00",
      categories: ["Classical", "Indian", "Sitar"]
    },
     {
      id: "a15",
      title: "Hold On",
      author: "Adele",
      description: "Hold On, English",
      src: "/audio19.mp3",
      duration: "4:11",
      categories: ["English", "Pop", "Ballad"]
    },
     {
      id: "a16",
      title: "Yea Ishq Hai",
      author: "Arijit Singh",
      description: "Yea Ishq Hai, Hindi",
      src: "/audio20.mp3",
      duration: "4:00",
      categories: ["Hindi", "Romantic", "Bollywood"]
    },
     {
      id: "a17",
      title: "Shape of You",
      author: "Ed Sheeran",
      description: "Shape of You, English",
      src: "/audio22.mp3",
      duration: "3:53",
      categories: ["English", "Pop", "Dance"]
    },
     {
      id: "a18",
      title: "Kamalakuch Chuchuk ",
      author: "Sanskrt",
      description: "Kamalakuch Chuchuk, Sanskrit",
      src: "/audio24.mp3",
      duration: "3:00",
      categories: ["Sanskrit", "Classical", "Traditional"]
    },
     {
      id: "a19",
      title: "Instumentala",
      author: "Instrumental",
      description: "Instrumental, Background",
      src: "/audio25.mp3",
      duration: "6:00",
      categories: ["Instrumental", "Background", "Relaxing"]
    },
     {
      id: "a20",
      title: "Doni sagali",
      author: "Kannada Flok",
      description: "Doni sagali, Kannada",
      src: "/audio26.mp3",
      duration: "4:00",
      categories: ["Kannada", "Folk", "Traditional"]
    },
     {
      id: "a21",
      title: "Marathi Spiritual",
      author: "Bhimsen Joshi",
      description: "Marathi Spiritual, Bhajan",
      src: "/audio28.mp3",
      duration: "4:00",
      categories: ["Spiritual", "Marathi", "Bhajan"]
    },
    
     
     
    

  ];

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-900">
      <Navbar />
      <main className="flex-1 container py-6">
        <div className="mb-10">
          <div className="flex items-center gap-2 mb-4">
            <Music className="h-6 w-6 text-sky-500" />
            <h1 className="text-3xl font-bold">Audios</h1>
          </div>
          <p className="text-gray-500 dark:text-gray-400 max-w-3xl mb-6">
            Discover and listen to our curated collection of audio tracks.
          </p>
        </div>

        <motion.div
          className="space-y-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          {audios.map((audio) => (
            <motion.div
              key={audio.id}
              className="flex items-center justify-between bg-white dark:bg-gray-800 rounded-lg p-4 shadow"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="flex items-center space-x-4 flex-1 min-w-0">
                <div className="w-12 h-12 bg-sky-200 dark:bg-sky-700 rounded-md flex items-center justify-center text-sky-600 dark:text-sky-300">
                  <Music className="w-6 h-6" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-lg font-semibold truncate">{audio.title}</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 truncate">{audio.author}</p>
                  <p className="text-xs text-gray-400 dark:text-gray-500 truncate">{audio.description}</p>
                </div>
              </div>

              <div className="flex items-center space-x-6">
                <audio controls preload="none" className="w-48">
                  <source src={audio.src} type="audio/mpeg" />
                  <source src={audio.src} type="audio/mp4" />
                  Your browser does not support the audio element.
                </audio>
                <div className="text-xs text-gray-500 dark:text-gray-400 text-right min-w-[60px]">
                  {audio.duration}
                </div>
                <div className="flex space-x-2 min-w-[120px]">
                  {audio.categories.map((cat, idx) => (
                    <span
                      key={idx}
                      className="text-xs bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded-full truncate"
                      title={cat}
                    >
                      {cat}
                    </span>
                  ))}
                </div>
                <button
                  aria-label={`Download ${audio.title}`}
                  className="text-gray-500 hover:text-sky-500 dark:hover:text-sky-400"
                  onClick={() => {
                    // Trigger download
                    const link = document.createElement('a');
                    link.href = audio.src;
                    link.download = audio.title + audio.src.substring(audio.src.lastIndexOf('.'));
                    document.body.appendChild(link);
                    link.click();
                    document.body.removeChild(link);
                  }}
                >
                  <DownloadCloud className="w-6 h-6" />
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </main>
      <Footer />
    </div>
  );
};

export default AudiosPage;
