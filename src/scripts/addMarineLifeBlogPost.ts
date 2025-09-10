import { v4 as uuidv4 } from 'uuid';
import { mockData } from "@/data/blogData";
import { CategoryType } from "@/types/categoryTypes";

async function addMarineLifeBlogPost() {
  const postId = uuidv4();
  const category: CategoryType = "marinelife";
  const newPost = {
    id: postId,
    title: "Exploring the Wonders of Marine Life",
    excerpt: "Discover the fascinating creatures and ecosystems beneath the ocean's surface.",
    mainContentData: "Marine life includes a diverse range of organisms living in the ocean...",
    coverImage: "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
    category: category,
    author: {
      name: "Test User",
      avatar: "https://i.pravatar.cc/150?img=32",
    },
    publishedAt: new Date().toISOString(),
    subCategory: "marine",
    educationalContent: {
      difficulty: "beginner" as "beginner" | "intermediate" | "advanced",
      ageGroup: "All ages",
      learningObjectives: [],
    },
  };

  // Save to localStorage
  const existingPostsJSON = localStorage.getItem('earthLensUserPosts');
  let existingPosts = {};
  if (existingPostsJSON) {
    existingPosts = JSON.parse(existingPostsJSON);
  }
  existingPosts[postId] = newPost;
  localStorage.setItem('earthLensUserPosts', JSON.stringify(existingPosts));

  // Update mockData
  if (!mockData.byCategory[category]) {
    mockData.byCategory[category] = [];
  }
  mockData.byCategory[category].unshift(newPost);

  if (mockData.recent) {
    mockData.recent.unshift(newPost);
  }

  console.log("Marine life blog post added successfully.");
}

addMarineLifeBlogPost();
