import React, { useState, useEffect } from 'react';


interface Comment {
  id: number;
  text: string;
  username: string;
  avatarUrl: string;
  timestamp: string;
}

interface Post {
  id: number;
  content: string;
  comments: Comment[];
  username: string;
  avatarUrl: string;
  timestamp: string;
  liked: boolean;
  likesCount: number;
}

const dummyUsernames = ['alice', 'bob', 'charlie', 'dave', 'eve'];
const dummyAvatars = [
  'https://i.pravatar.cc/40?img=1',
  'https://i.pravatar.cc/40?img=2',
  'https://i.pravatar.cc/40?img=3',
  'https://i.pravatar.cc/40?img=4',
  'https://i.pravatar.cc/40?img=5',
];

const fixedUsers = [
  { username: 'Bhargavi', avatarUrl: 'https://i.pravatar.cc/40?img=10' },
  { username: 'Poorvika', avatarUrl: 'https://i.pravatar.cc/40?img=11' },
  { username: 'Harshith', avatarUrl: 'https://i.pravatar.cc/40?img=12' },
  { username: 'Mythri', avatarUrl: 'https://i.pravatar.cc/40?img=13' },
];

const getRandomUser = () => {
  const index = Math.floor(Math.random() * dummyUsernames.length);
  return { username: dummyUsernames[index], avatarUrl: dummyAvatars[index] };
};

const getCurrentTimestamp = () => {
  return 'just now';
};

const ShareAThought = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [newPostContent, setNewPostContent] = useState('');
  const [commentInputs, setCommentInputs] = useState<{ [key: number]: string }>({});

  // Load posts from localStorage on mount
  useEffect(() => {
    const storedPosts = localStorage.getItem('shareAThoughtPosts');
    if (storedPosts) {
      try {
        setPosts(JSON.parse(storedPosts));
      } catch (error) {
        console.error('Failed to parse posts from localStorage', error);
      }
    }
  }, []);

  // Save posts to localStorage whenever posts change
  useEffect(() => {
    localStorage.setItem('shareAThoughtPosts', JSON.stringify(posts));
  }, [posts]);

  const handleAddPost = () => {
    if (newPostContent.trim() === '') return;
    const user = fixedUsers[Math.floor(Math.random() * fixedUsers.length)];
    const newPost: Post = {
      id: Date.now(),
      content: newPostContent.trim(),
      comments: [],
      username: user.username,
      avatarUrl: user.avatarUrl,
      timestamp: getCurrentTimestamp(),
      liked: false,
      likesCount: 0,
    };
    setPosts([newPost, ...posts]);
    setNewPostContent('');
  };


  const handleAddComment = (postId: number) => {
    const commentText = commentInputs[postId];
    if (!commentText || commentText.trim() === '') return;
    const user = fixedUsers[Math.floor(Math.random() * fixedUsers.length)];
    setPosts(posts.map(post => {
      if (post.id === postId) {
        const newComment: Comment = {
          id: Date.now(),
          text: commentText.trim(),
          username: user.username,
          avatarUrl: user.avatarUrl,
          timestamp: getCurrentTimestamp(),
        };
        return { ...post, comments: [...post.comments, newComment] };
      }
      return post;
    }));
    setCommentInputs({ ...commentInputs, [postId]: '' });
  };

  const toggleLike = (postId: number) => {
    setPosts(posts.map(post => {
      if (post.id === postId) {
        const liked = !post.liked;
        const likesCount = liked ? post.likesCount + 1 : post.likesCount - 1;
        return { ...post, liked, likesCount };
      }
      return post;
    }));
  };

  return (
    <div className="container mx-auto p-6 max-w-3xl">
      <h1 className="text-3xl font-bold mb-6 text-center">Share a Thought Discussion Forum</h1>

      <div className="mb-8">
        <textarea
          className="w-full p-3 border border-gray-300 rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 text-lg"
          rows={4}
          placeholder="What's happening?"
          value={newPostContent}
          onChange={(e) => setNewPostContent(e.target.value)}
        />
        <button
          onClick={handleAddPost}
          className="mt-3 px-6 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition font-semibold"
        >
          Tweet
        </button>
      </div>

      <div>
        {posts.length === 0 && (
          <p className="text-center text-gray-500">No posts yet. Be the first to share your thought!</p>
        )}

        {posts.map(post => (
          <div key={post.id} className="mb-6 p-4 border border-gray-200 rounded-2xl shadow hover:shadow-lg bg-white transition">
            <div className="flex items-start space-x-4">
              <img src={post.avatarUrl} alt={post.username} className="w-12 h-12 rounded-full" />
              <div className="flex-1">
                <div className="flex items-center space-x-2">
                  <span className="font-bold text-gray-900">@{post.username}</span>
                  <span className="text-gray-500 text-sm">· {post.timestamp}</span>
                </div>
                <p className="mt-1 mb-3 whitespace-pre-wrap text-gray-800 text-lg">{post.content}</p>

                <div className="flex items-center space-x-6 text-gray-500">
                  <button
                    onClick={() => toggleLike(post.id)}
                    className={`flex items-center space-x-1 hover:text-red-500 transition ${post.liked ? 'text-red-500' : ''}`}
                    aria-label="Like"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill={post.liked ? "red" : "none"} viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 016.364 0L12 7.636l1.318-1.318a4.5 4.5 0 116.364 6.364L12 21l-7.682-7.682a4.5 4.5 0 010-6.364z" />
                    </svg>
                    <span>{post.likesCount}</span>
                  </button>
                  <button
                    className="flex items-center space-x-1 hover:text-blue-500 transition"
                    aria-label="Comment"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-6l-4 4v-4H7a2 2 0 01-2-2v-2a2 2 0 012-2h2" />
                    </svg>
                    <span>{post.comments.length}</span>
                  </button>
                  <button
                    className="flex items-center space-x-1 hover:text-green-500 transition"
                    aria-label="Share"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 8a3 3 0 11-6 0 3 3 0 016 0zM12 14v7m0 0l-3-3m3 3l3-3" />
                    </svg>
                    <span>Share</span>
                  </button>
                </div>

                <div className="mt-4">
                  <h4 className="font-semibold mb-2 text-gray-700">Comments</h4>
                  {post.comments.length === 0 && (
                    <p className="text-gray-400 text-sm">No comments yet.</p>
                  )}
                  {post.comments.map(comment => (
                    <div key={comment.id} className="mb-2 flex items-start space-x-3">
                      <img src={comment.avatarUrl} alt={comment.username} className="w-8 h-8 rounded-full" />
                      <div>
                        <div className="flex items-center space-x-2">
                          <span className="font-semibold text-gray-900">@{comment.username}</span>
                          <span className="text-gray-500 text-xs">· {comment.timestamp}</span>
                        </div>
                        <p className="text-gray-700">{comment.text}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex space-x-2 mt-3">
                  <input
                    type="text"
                    placeholder="Add a comment..."
                    className="flex-grow p-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500"
                    value={commentInputs[post.id] || ''}
                    onChange={(e) =>
                      setCommentInputs({ ...commentInputs, [post.id]: e.target.value })
                    }
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        handleAddComment(post.id);
                      }
                    }}
                  />
                  <button
                    onClick={() => handleAddComment(post.id)}
                    className="px-4 py-2 bg-green-600 text-white rounded-full hover:bg-green-700 transition"
                  >
                    Comment
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ShareAThought;