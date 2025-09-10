import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Index from "./pages/Index";
import PostDetail from "./pages/PostDetail";
import CategoryPage from "./pages/CategoryPage";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import NewPost from "./pages/NewPost";
import AddPost from "./pages/AddPost";
import AddContent from "./pages/AddContent";
import NotFound from "./pages/NotFound";
import VideosPage from "./pages/VideosPage";
import AudiosPage from "./pages/AudiosPage";
import JoinCommunity from "./pages/JoinCommunity";
import ImageSearchEngine from "./components/ImageSearchEngine/ImageSearchEngine";
import ImageSearchEngineWithMediaV2 from "./components/ImageSearchEngine/ImageSearchEngineWithMediaV2";
import MagazinePage from "./pages/MagazinePage";
import ShareAThought from "./pages/ShareAThought";
import KidsZone from "./pages/KidsZone";
import ForgotPassword from "./pages/ForgotPassword";
const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/home" element={<Index />} />
          <Route path="/post/:postId" element={<PostDetail />} />
          <Route path="/category/:category" element={<CategoryPage />} />
          <Route path="/category/videos" element={<VideosPage />} />
          <Route path="/category/audios" element={<AudiosPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/new-post" element={<NewPost />} />
          <Route path="/add-post" element={<AddPost />} />
          <Route path="/add-content" element={<AddContent />} />
          <Route path="/edit-content/:postId" element={<AddContent />} />
          <Route path="/join-community" element={<JoinCommunity />} />
          <Route path="/image-search" element={<ImageSearchEngine />} />
          <Route path="/image-search-v2" element={<ImageSearchEngineWithMediaV2 />} />
          <Route path="/magazine" element={<MagazinePage />} />
          <Route path="/shareathought" element={<ShareAThought />} />
          <Route path="/kidszone" element={<KidsZone />} />
          <Route path="*" element={<NotFound />} />
         
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
