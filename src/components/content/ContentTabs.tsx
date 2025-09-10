
import { useState } from "react";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FileText, Camera, Video, Upload } from "lucide-react";
import MediaUploader from "@/components/blog/MediaUploader";
import VideoEmbed from "@/components/blog/VideoEmbed";

interface ContentTabsProps {
  mainContent: string;
  setMainContent: (value: string) => void;
  coverImage: string;
  setCoverImage: (value: string) => void;
  images: string[];
  setImages: (images: string[]) => void;
}

const ContentTabs = ({
  mainContent,
  setMainContent,
  coverImage,
  setCoverImage,
  images,
  setImages,
}: ContentTabsProps) => {
  const handleImagesSelected = (imageUrls: string[]) => {
    setImages(imageUrls);
  };

  return (
    <div className="space-y-4">
      <h3 className="text-xl font-semibold border-b pb-2">Content</h3>
      
      <Tabs defaultValue="text">
        <TabsList className="grid grid-cols-2">
          <TabsTrigger value="text" className="flex items-center gap-2">
            <FileText className="h-4 w-4" />
            Text
          </TabsTrigger>
          <TabsTrigger value="images" className="flex items-center gap-2">
            <Camera className="h-4 w-4" />
            Images
          </TabsTrigger>
        </TabsList>
        
        <TabsContent value="text" className="pt-4 space-y-4">
          <div className="space-y-2">
            <Label htmlFor="content">Main Article Content</Label>
            <Textarea
              id="content"
              placeholder="Write your educational content here..."
              rows={12}
              value={mainContent}
              onChange={(e) => setMainContent(e.target.value)}
              className="font-serif"
            />
            <p className="text-xs text-gray-500">
              Pro tip: Include relevant details, facts, and keep your content engaging and informative.
            </p>
          </div>
        </TabsContent>
        
        <TabsContent value="images" className="pt-4 space-y-4">
          <div className="space-y-4">
            <Label>Cover Image</Label>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
              {coverImage ? (
                <div className="relative">
                  <img
                    src={coverImage}
                    alt="Cover"
                    className="max-h-40 mx-auto rounded-lg"
                  />
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    className="absolute top-2 right-2"
                    onClick={() => setCoverImage("")}
                  >
                    Change
                  </Button>
                </div>
              ) : (
                <div className="space-y-2">
                  <Camera className="mx-auto h-12 w-12 text-gray-400" />
                  <p className="text-sm text-gray-500">
                    Enter the URL for your cover image or upload from your device
                  </p>
                  <div className="flex gap-2 max-w-md mx-auto">
                    <Input 
                      placeholder="Enter image URL (Pixabay, Unsplash, etc.)" 
                      value={coverImage}
                      onChange={(e) => setCoverImage(e.target.value)}
                    />
                    <Button type="button" className="whitespace-nowrap">
                      Add Cover
                    </Button>
                  </div>
                  <div className="mt-2">
                    <input
                      type="file"
                      accept="image/*"
                      id="cover-upload"
                      className="hidden"
                      onChange={(e) => {
                        if (e.target.files && e.target.files[0]) {
                          const reader = new FileReader();
                          reader.onload = (e) => {
                            if (e.target?.result) {
                              setCoverImage(e.target.result.toString());
                            }
                          };
                          reader.readAsDataURL(e.target.files[0]);
                        }
                      }}
                    />
                    <Button 
                      type="button" 
                      variant="outline"
                      onClick={() => document.getElementById('cover-upload')?.click()}
                    >
                      <Upload className="mr-2 h-4 w-4" />
                      Upload from device
                    </Button>
                  </div>
                </div>
              )}
            </div>
            
            <div className="space-y-2 mt-6">
              <Label>Additional Images</Label>
              <MediaUploader
                onImagesSelected={handleImagesSelected}
                onVideoSelected={() => {}}
                maxImages={10}
              />
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default ContentTabs;
