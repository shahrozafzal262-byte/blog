// // server.js
// import express from "express";
// import dotenv from "dotenv";
// import cors from "cors";
// import connectDB from "./config/database.js";

// // Load environment variables
// dotenv.config();

// // Create app
// const app = express();

// // Middleware
// app.use(express.json());
// app.use(cors());

// // Connect to MongoDB
// connectDB();

// // Port
// const PORT = process.env.PORT || 5000;

// // Test route
// app.get("/", (req, res) => {
//   res.send("Server is running successfully!");
// });

// // Health check route
// app.get("/api/health", (req, res) => {
//   res.json({
//     success: true,
//     message: "Server is healthy!",
//     timestamp: new Date().toISOString(),
//   });
// });

// //  Global error handler (for unexpected errors)
// app.use((err, req, res, next) => {
//   console.error("🔥 Server Error:", err.stack);
//   res.status(500).json({
//     success: false,
//     message: "Something went wrong on the server",
//     error: err.message,
//   });
// });

// //  Express 5 compatible 404 route (no '*')
// app.use((req, res) => {
//   res.status(404).json({
//     success: false,
//     message: `Route ${req.originalUrl} not found`,
//   });
// });

// // Start server
// app.listen(PORT, () => {
//   console.log(`🚀 Server running on http://localhost:${PORT}`);
// });






// import express from 'express';
// import cors from 'cors';
// import dotenv from 'dotenv';
// import mongoose from 'mongoose';
// import connectDB from './config/database.js';

// // Load environment variables
// dotenv.config();import express from 'express';
// import cors from 'cors';
// import dotenv from 'dotenv';
// import mongoose from 'mongoose';
// import connectDB from './config/database.js';

// // Load environment variables
// dotenv.config();

// const app = express();
// const PORT = process.env.PORT || 5000;

// // Connect to MongoDB
// connectDB();

// // Import models
// import User from './models/User.js';
// import Admin from './models/Admin.js';
// import BlogPost from './models/BlogPost.js';

// // ==================== CORS SETUP ====================
// const allowedOrigins = [
//   'http://localhost:5173',
//   'http://127.0.0.1:5173',
//   'http://localhost:3000',
//   'http://localhost:5174'
// ];

// app.use(cors({
//   origin: function(origin, callback){
//     if (!origin) return callback(null, true);
//     if (allowedOrigins.indexOf(origin) === -1) {
//       const msg = 'The CORS policy for this site does not allow access from the specified Origin.';
//       return callback(new Error(msg), false);
//     }
//     return callback(null, true);
//   },
//   credentials: true,
//   methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
//   allowedHeaders: ['Content-Type', 'Authorization', 'Accept']
// }));

// // ==================== MIDDLEWARE ====================
// app.use(express.json());

// // ==================== INITIAL SETUP ====================
// const createDefaultAdmin = async () => {
//   try {
//     const adminExists = await Admin.findOne({ username: 'admin' });
//     if (!adminExists) {
//       const defaultAdmin = new Admin({
//         username: 'admin',
//         password: 'admin123', // Model hashes automatically
//         email: 'admin@blog.com',
//         role: 'superadmin'
//       });
//       await defaultAdmin.save();
//       console.log('✅ Default admin account created: admin / admin123');
//     } else {
//       console.log('✅ Admin account already exists');
//     }
//   } catch (error) {
//     console.error('❌ Error creating default admin:', error);
//   }
// };

// createDefaultAdmin();

// // ==================== ROUTES ====================

// // AUTH ROUTES
// app.post('/api/auth/signup', async (req, res) => {
//   try {
//     const { name, email, password } = req.body;
//     if (!name || !email || !password) {
//       return res.status(400).json({ success: false, message: 'Name, email and password are required' });
//     }

//     const existingUser = await User.findOne({ email });
//     if (existingUser) return res.status(400).json({ success: false, message: 'User already exists with this email' });

//     const newUser = await User.create({ name, email, password });
//     const token = 'user-token-' + Date.now();

//     res.status(201).json({
//       success: true,
//       message: 'User registered successfully!',
//       user: { id: newUser._id, name: newUser.name, email: newUser.email, createdAt: newUser.createdAt },
//       token
//     });
//   } catch (error) {
//     res.status(500).json({ success: false, message: 'Internal server error: ' + error.message });
//   }
// });

// app.post('/api/auth/signin', async (req, res) => {
//   try {
//     const { email, password } = req.body;
//     if (!email || !password) return res.status(400).json({ success: false, message: 'Email and password are required' });

//     const user = await User.findOne({ email }).select('+password');
//     if (!user) return res.status(404).json({ success: false, message: 'User not found' });

//     const isPasswordValid = await user.comparePassword(password);
//     if (!isPasswordValid) return res.status(400).json({ success: false, message: 'Invalid password' });

//     const token = 'user-token-' + Date.now();
//     res.json({ success: true, message: 'Login successful!', user: { id: user._id, name: user.name, email: user.email, createdAt: user.createdAt }, token });
//   } catch (error) {
//     res.status(500).json({ success: false, message: 'Internal server error: ' + error.message });
//   }
// });

// // BLOG ROUTES
// app.get('/api/blogs', async (req, res) => {
//   try {
//     const { category } = req.query;
//     let query = {};
//     if (category && category !== 'All') query.category = category.toUpperCase();

//     const posts = await BlogPost.find(query).sort({ createdAt: -1 });
//     res.json({ success: true, count: posts.length, posts });
//   } catch (error) {
//     res.status(500).json({ success: false, message: 'Error fetching blogs: ' + error.message });
//   }
// });

// // SINGLE BLOG
// app.get('/api/blogs/:id', async (req, res) => {
//   try {
//     const { id } = req.params;
//     if (!id || !mongoose.Types.ObjectId.isValid(id)) return res.status(400).json({ success: false, message: 'Blog ID is required or invalid' });

//     const post = await BlogPost.findById(id);
//     if (!post) return res.status(404).json({ success: false, message: 'Blog post not found' });

//     res.json({ success: true, post });
//   } catch (error) {
//     res.status(500).json({ success: false, message: 'Error fetching blog: ' + error.message });
//   }
// });

// // ADMIN LOGIN
// app.post('/api/admin/login', async (req, res) => {
//   try {
//     const { username, password } = req.body;
//     if (!username || !password) return res.status(400).json({ success: false, message: 'Username and password are required' });

//     const admin = await Admin.findOne({ username }).select('+password');
//     if (!admin) return res.status(401).json({ success: false, message: 'Invalid admin credentials' });

//     const isPasswordValid = await admin.comparePassword(password);
//     if (!isPasswordValid) return res.status(401).json({ success: false, message: 'Invalid admin credentials' });

//     const token = 'admin-token-' + Date.now();
//     res.json({ success: true, message: 'Admin login successful!', token, admin: { username: admin.username, role: 'admin' } });
//   } catch (error) {
//     res.status(500).json({ success: false, message: 'Internal server error: ' + error.message });
//   }
// });

// // ==================== HEALTH CHECK ====================
// app.get('/api/health', async (req, res) => {
//   try {
//     const postsCount = await BlogPost.countDocuments();
//     const usersCount = await User.countDocuments();
//     const adminsCount = await Admin.countDocuments();
//     res.json({ success: true, message: 'Server running!', timestamp: new Date(), postsCount, usersCount, adminsCount, database: 'MongoDB Connected' });
//   } catch (error) {
//     res.status(500).json({ success: false, message: 'Server error: ' + error.message, database: 'MongoDB Connection Failed' });
//   }
// });

// // 404 HANDLER
// app.use('*', (req, res) => res.status(404).json({ success: false, message: `Route ${req.originalUrl} not found` }));

// // ==================== START SERVER ====================
// app.listen(PORT, () => {
//   console.log(`🚀 Backend running on http://localhost:${PORT}`);
//   console.log(`🌐 CORS enabled for: ${allowedOrigins.join(', ')}`);
// });


// const app = express();
// const PORT = process.env.PORT || 5000;

// // Connect to MongoDB
// connectDB();

// // Import models
// import User from './models/User.js';
// import Admin from './models/Admin.js';
// import BlogPost from './models/BlogPost.js';

// // ==================== CORS SETUP ====================
// const allowedOrigins = [
//   'http://localhost:5173',
//   'http://127.0.0.1:5173',
//   'http://localhost:3000',
//   'http://localhost:5174'
// ];

// app.use(cors({
//   origin: function(origin, callback){
//     // allow requests with no origin (like Postman)
//     if (!origin) return callback(null, true);
//     if (allowedOrigins.indexOf(origin) === -1) {
//       const msg = 'The CORS policy for this site does not allow access from the specified Origin.';
//       return callback(new Error(msg), false);
//     }
//     return callback(null, true);
//   },
//   credentials: true,
//   methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
//   allowedHeaders: ['Content-Type', 'Authorization', 'Accept']
// }));

// // Handle preflight OPTIONS requests
// app.options('*', cors({
//   origin: allowedOrigins,
//   credentials: true,
// }));

// // ==================== MIDDLEWARE ====================
// app.use(express.json());

// // ==================== INITIAL SETUP ====================
// const createDefaultAdmin = async () => {
//   try {
//     const adminExists = await Admin.findOne({ username: 'admin' });
//     if (!adminExists) {
//       const defaultAdmin = new Admin({
//         username: 'admin',
//         password: 'admin123', // Model hashes automatically
//         email: 'admin@blog.com',
//         role: 'superadmin'
//       });
//       await defaultAdmin.save();
//       console.log('✅ Default admin account created: admin / admin123');
//     } else {
//       console.log('✅ Admin account already exists');
//     }
//   } catch (error) {
//     console.error('❌ Error creating default admin:', error);
//   }
// };

// createDefaultAdmin();

// // ==================== ROUTES ====================

// // AUTH ROUTES
// app.post('/api/auth/signup', async (req, res) => {
//   try {
//     const { name, email, password } = req.body;
//     if (!name || !email || !password) {
//       return res.status(400).json({ success: false, message: 'Name, email and password are required' });
//     }

//     const existingUser = await User.findOne({ email });
//     if (existingUser) return res.status(400).json({ success: false, message: 'User already exists with this email' });

//     const newUser = await User.create({ name, email, password });
//     const token = 'user-token-' + Date.now();

//     res.status(201).json({
//       success: true,
//       message: 'User registered successfully!',
//       user: { id: newUser._id, name: newUser.name, email: newUser.email, createdAt: newUser.createdAt },
//       token
//     });
//   } catch (error) {
//     res.status(500).json({ success: false, message: 'Internal server error: ' + error.message });
//   }
// });

// app.post('/api/auth/signin', async (req, res) => {
//   try {
//     const { email, password } = req.body;
//     if (!email || !password) return res.status(400).json({ success: false, message: 'Email and password are required' });

//     const user = await User.findOne({ email }).select('+password');
//     if (!user) return res.status(404).json({ success: false, message: 'User not found' });

//     const isPasswordValid = await user.comparePassword(password);
//     if (!isPasswordValid) return res.status(400).json({ success: false, message: 'Invalid password' });

//     const token = 'user-token-' + Date.now();
//     res.json({ success: true, message: 'Login successful!', user: { id: user._id, name: user.name, email: user.email, createdAt: user.createdAt }, token });
//   } catch (error) {
//     res.status(500).json({ success: false, message: 'Internal server error: ' + error.message });
//   }
// });

// // BLOG ROUTES
// app.get('/api/blogs', async (req, res) => {
//   try {
//     const { category } = req.query;
//     let query = {};
//     if (category && category !== 'All') query.category = category.toUpperCase();

//     const posts = await BlogPost.find(query).sort({ createdAt: -1 });
//     res.json({ success: true, count: posts.length, posts });
//   } catch (error) {
//     res.status(500).json({ success: false, message: 'Error fetching blogs: ' + error.message });
//   }
// });

// // SINGLE BLOG
// app.get('/api/blogs/:id', async (req, res) => {
//   try {
//     const { id } = req.params;
//     if (!id || !mongoose.Types.ObjectId.isValid(id)) return res.status(400).json({ success: false, message: 'Blog ID is required or invalid' });

//     const post = await BlogPost.findById(id);
//     if (!post) return res.status(404).json({ success: false, message: 'Blog post not found' });

//     res.json({ success: true, post });
//   } catch (error) {
//     res.status(500).json({ success: false, message: 'Error fetching blog: ' + error.message });
//   }
// });

// // ADMIN LOGIN
// app.post('/api/admin/login', async (req, res) => {
//   try {
//     const { username, password } = req.body;
//     if (!username || !password) return res.status(400).json({ success: false, message: 'Username and password are required' });

//     const admin = await Admin.findOne({ username }).select('+password');
//     if (!admin) return res.status(401).json({ success: false, message: 'Invalid admin credentials' });

//     const isPasswordValid = await admin.comparePassword(password);
//     if (!isPasswordValid) return res.status(401).json({ success: false, message: 'Invalid admin credentials' });

//     const token = 'admin-token-' + Date.now();
//     res.json({ success: true, message: 'Admin login successful!', token, admin: { username: admin.username, role: 'admin' } });
//   } catch (error) {
//     res.status(500).json({ success: false, message: 'Internal server error: ' + error.message });
//   }
// });

// // ==================== HEALTH CHECK ====================
// app.get('/api/health', async (req, res) => {
//   try {
//     const postsCount = await BlogPost.countDocuments();
//     const usersCount = await User.countDocuments();
//     const adminsCount = await Admin.countDocuments();
//     res.json({ success: true, message: 'Server running!', timestamp: new Date(), postsCount, usersCount, adminsCount, database: 'MongoDB Connected' });
//   } catch (error) {
//     res.status(500).json({ success: false, message: 'Server error: ' + error.message, database: 'MongoDB Connection Failed' });
//   }
// });

// // 404 HANDLER
// app.use('*', (req, res) => res.status(404).json({ success: false, message: `Route ${req.originalUrl} not found` }));

// // ==================== START SERVER ====================
// app.listen(PORT, () => {
//   console.log(`🚀 Backend running on http://localhost:${PORT}`);
//   console.log(`🌐 CORS enabled for: ${allowedOrigins.join(', ')}`);
// });


// ==================== IMPORTS ====================
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import connectDB from './config/database.js';

// Load environment variables
dotenv.config();

// ==================== INIT ====================
const app = express();
const PORT = process.env.PORT || 5000;

// ==================== DATABASE ====================
connectDB();

// ==================== MODELS ====================
import User from './models/User.js';
import Admin from './models/Admin.js';
import BlogPost from './models/BlogPost.js';

// ==================== CORS SETUP ====================
const allowedOrigins = [
  'http://localhost:5173',
  'http://127.0.0.1:5173',
  'http://localhost:3000',
  'http://localhost:5174',
  'https://backend-llg1.vercel.app' // Vercel backend URL
];

app.use(cors({
  origin: function(origin, callback){
    // Allow requests with no origin (like mobile apps, Postman, or same-origin)
    if (!origin) return callback(null, true);
    
    if (allowedOrigins.indexOf(origin) === -1) {
      const msg = 'The CORS policy for this site does not allow access from the specified Origin.';
      return callback(new Error(msg), false);
    }
    return callback(null, true);
  },
  credentials: true,
  methods: ['GET','POST','PUT','DELETE','OPTIONS'],
  allowedHeaders: ['Content-Type','Authorization','Accept']
}));

// ==================== MIDDLEWARE ====================
app.use(express.json());

// ==================== INITIAL SETUP ====================
const createDefaultAdmin = async () => {
  try {
    const adminExists = await Admin.findOne({ username: 'admin' });
    if (!adminExists) {
      const defaultAdmin = new Admin({
        username: 'admin',
        password: 'admin123', // Model should hash automatically
        email: 'admin@blog.com',
        role: 'superadmin'
      });
      await defaultAdmin.save();
      console.log('✅ Default admin account created: admin / admin123');
    } else {
      console.log('✅ Admin account already exists');
    }
  } catch (error) {
    console.error('❌ Error creating default admin:', error);
  }
};

createDefaultAdmin();

// ==================== ROUTES ====================

// --- AUTH ROUTES ---
app.post('/api/auth/signup', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) return res.status(400).json({ success: false, message: 'Name, email and password are required' });

    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ success: false, message: 'User already exists with this email' });

    const newUser = await User.create({ name, email, password });
    const token = 'user-token-' + Date.now();

    res.status(201).json({
      success: true,
      message: 'User registered successfully!',
      user: { id: newUser._id, name: newUser.name, email: newUser.email, createdAt: newUser.createdAt },
      token
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Internal server error: ' + error.message });
  }
});

app.post('/api/auth/signin', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ success: false, message: 'Email and password are required' });

    const user = await User.findOne({ email }).select('+password');
    if (!user) return res.status(404).json({ success: false, message: 'User not found' });

    const isPasswordValid = await user.comparePassword(password);
    if (!isPasswordValid) return res.status(400).json({ success: false, message: 'Invalid password' });

    const token = 'user-token-' + Date.now();
    res.json({ success: true, message: 'Login successful!', user: { id: user._id, name: user.name, email: user.email, createdAt: user.createdAt }, token });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Internal server error: ' + error.message });
  }
});

// --- BLOG ROUTES ---
app.get('/api/blogs', async (req, res) => {
  try {
    const { category } = req.query;
    let query = {};
    if (category && category !== 'All') query.category = category.toUpperCase();

    const posts = await BlogPost.find(query).sort({ createdAt: -1 });
    res.json({ success: true, count: posts.length, posts });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching blogs: ' + error.message });
  }
});

app.get('/api/blogs/:id', async (req, res) => {
  try {
    const { id } = req.params;
    if (!id || !mongoose.Types.ObjectId.isValid(id)) return res.status(400).json({ success: false, message: 'Blog ID is required or invalid' });

    const post = await BlogPost.findById(id);
    if (!post) return res.status(404).json({ success: false, message: 'Blog post not found' });

    res.json({ success: true, post });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching blog: ' + error.message });
  }
});

// --- ADMIN LOGIN ---
app.post('/api/admin/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) return res.status(400).json({ success: false, message: 'Username and password are required' });

    const admin = await Admin.findOne({ username }).select('+password');
    if (!admin) return res.status(401).json({ success: false, message: 'Invalid admin credentials' });

    const isPasswordValid = await admin.comparePassword(password);
    if (!isPasswordValid) return res.status(401).json({ success: false, message: 'Invalid admin credentials' });

    const token = 'admin-token-' + Date.now();
    res.json({ success: true, message: 'Admin login successful!', token, admin: { username: admin.username, role: 'admin' } });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Internal server error: ' + error.message });
  }
});

// --- ADMIN BLOG MANAGEMENT ROUTES ---

// Get all blogs (for admin dashboard)
app.get('/api/admin/blogs', async (req, res) => {
  try {
    const posts = await BlogPost.find().sort({ createdAt: -1 });
    res.json({ 
      success: true, 
      count: posts.length, 
      posts 
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: 'Error fetching blogs: ' + error.message 
    });
  }
});

// Create new blog post
app.post('/api/admin/blogs', async (req, res) => {
  try {
    const { title, description, content, category, author, image, tags } = req.body;
    
    // Title aur category required hain
    if (!title || !category) {
      return res.status(400).json({ 
        success: false, 
        message: 'Title and category are required' 
      });
    }

    // Description ya content mein se koi ek hona chahiye
    const finalContent = content || description || '';
    const finalDescription = description || content?.substring(0, 200) || '';

    const newPost = await BlogPost.create({
      title,
      description: finalDescription,
      content: finalContent,
      category: category.toUpperCase(),
      author: author || 'Admin',
      image: image || 'https://via.placeholder.com/800x400',
      tags: typeof tags === 'string' ? tags.split(',').map(t => t.trim()) : (tags || []),
      readTime: `${Math.ceil(finalContent.split(' ').length / 200)} min read`
    });

    res.status(201).json({ 
      success: true, 
      message: 'Blog post created successfully!', 
      post: newPost 
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: 'Error creating blog post: ' + error.message 
    });
  }
});

// Update blog post
app.put('/api/admin/blogs/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, content, category, author, image, tags } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ success: false, message: 'Invalid blog ID' });
    }

    const updateData = {
      updatedAt: Date.now()
    };

    // Only update fields that are provided
    if (title) updateData.title = title;
    if (description) updateData.description = description;
    if (content) updateData.content = content;
    if (category) updateData.category = category.toUpperCase();
    if (author) updateData.author = author;
    if (image) updateData.image = image;
    if (tags) updateData.tags = typeof tags === 'string' ? tags.split(',').map(t => t.trim()) : tags;

    const updatedPost = await BlogPost.findByIdAndUpdate(
      id,
      updateData,
      { new: true, runValidators: true }
    );

    if (!updatedPost) {
      return res.status(404).json({ success: false, message: 'Blog post not found' });
    }

    res.json({ 
      success: true, 
      message: 'Blog post updated successfully!', 
      post: updatedPost 
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: 'Error updating blog post: ' + error.message 
    });
  }
});

// Delete blog post
app.delete('/api/admin/blogs/:id', async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ success: false, message: 'Invalid blog ID' });
    }

    const deletedPost = await BlogPost.findByIdAndDelete(id);

    if (!deletedPost) {
      return res.status(404).json({ success: false, message: 'Blog post not found' });
    }

    res.json({ 
      success: true, 
      message: 'Blog post deleted successfully!', 
      post: deletedPost 
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: 'Error deleting blog post: ' + error.message 
    });
  }
});

// --- HEALTH CHECK ---
app.get('/api/health', async (req, res) => {
  try {
    const postsCount = await BlogPost.countDocuments();
    const usersCount = await User.countDocuments();
    const adminsCount = await Admin.countDocuments();
    res.json({ success: true, message: 'Server running!', timestamp: new Date(), postsCount, usersCount, adminsCount, database: 'MongoDB Connected' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error: ' + error.message, database: 'MongoDB Connection Failed' });
  }
});

// --- 404 HANDLER (Fixed for Express v5) ---
app.use((req, res) => {
  res.status(404).json({ success: false, message: `Route ${req.originalUrl} not found` });
});

// ==================== START SERVER ====================
app.listen(PORT, () => {
  console.log(`🚀 Backend running on http://localhost:${PORT}`);
  console.log(`🌐 CORS enabled for: ${allowedOrigins.join(', ')}`);
});