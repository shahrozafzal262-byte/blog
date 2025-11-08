import express from 'express';
const router = express.Router();

// YEH ARRAY BANAYEIN JO DONO POSTS STORE KAREGA
let allBlogPosts = [
  // Existing public posts yahan rahenge
  {
    id: 1,
    category: "BUSINESS",
    title: "A detailed plan to play guide to manage your PayPal",
    description: "Progressively incentivize cooperative systems through technically sound functionalities.",
    image: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=400&h=250&fit=crop",
    author: "John Doe",
    readTime: "5 min read",
    createdAt: "2024-01-15"
  },
  {
    id: 2,
    category: "BUSINESS",
    title: "How to choose an effective and fast route to find clients",
    description: "Progressively incentivize cooperative systems through technically sound functionalities.",
    image: "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=400&h=250&fit=crop",
    author: "Jane Smith", 
    readTime: "4 min read",
    createdAt: "2024-01-10"
  }
  // ... aapke existing posts
];

// FUNCTION BANAYEIN JO ADMIN POSTS KO ADD KAREGA
export const addAdminPostToPublic = (post) => {
  allBlogPosts.unshift(post); // New post beginning mein add hoga
  console.log('✅ Admin post added to public:', post.title);
};

// Get all blog posts with optional category filter
router.get('/blogs', (req, res) => {
  const { category } = req.query;
  
  let filteredPosts = allBlogPosts;
  
  if (category && category !== 'All') {
    filteredPosts = allBlogPosts.filter(post => 
      post.category.toLowerCase() === category.toLowerCase()
    );
  }
  
  res.json({
    success: true,
    count: filteredPosts.length,
    posts: filteredPosts
  });
});

// Get single blog post by ID
router.get('/blogs/:id', (req, res) => {
  const { id } = req.params;
  const post = allBlogPosts.find(p => p.id === parseInt(id));
  
  if (!post) {
    return res.status(404).json({
      success: false,
      message: 'Blog post not found'
    });
  }
  
  res.json({
    success: true,
    post
  });
});

// Get all categories
router.get('/categories', (req, res) => {
  const categories = ['All', 'BUSINESS', 'TECHNOLOGY', 'FINANCE', 'LIFESTYLE', 'CAREERS', 'DESIGN'];
  
  res.json({
    success: true,
    categories
  });
});

export default router;
export { allBlogPosts }; // Export karein taki admin routes use kar sake