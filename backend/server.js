const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/task5")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));


// ================= USER MODEL =================

const UserSchema = new mongoose.Schema({

  name: String,

  email: String,

  password: String,

  role: {
    type: String,
    default: "user"
  }

});

const User = mongoose.model("User", UserSchema);


// ================= NOTE MODEL =================

const NoteSchema = new mongoose.Schema({

  title: {
    type: String,
    required: true,
    minlength: 3,
    maxlength: 120
  },

  content: {
    type: String,
    required: true
  },

  tags: [String],

  owner: String,

  createdAt: {
    type: Date,
    default: Date.now
  }

});

const Note = mongoose.model("Note", NoteSchema);


// ================= JWT MIDDLEWARE =================

const verifyToken = (req, res, next) => {

  const token = req.headers.authorization;

  if (!token) {
    return res.status(401).json({
      message: "No token"
    });
  }

  try {

    const verified = jwt.verify(
      token,
      "secretkey"
    );

    req.user = verified;

    next();

  } catch {

    res.status(401).json({
      message: "Invalid token"
    });

  }

};


// ================= REGISTER =================

app.post("/register", async (req, res) => {

  const { name, email, password } = req.body;

  const oldUser = await User.findOne({ email });

  if (oldUser) {

    return res.status(400).json({
      message: "User already exists"
    });

  }

  const hashedPassword =
    await bcrypt.hash(password, 10);

  const user = new User({

    name,
    email,
    password: hashedPassword

  });

  await user.save();

  res.json({
    message: "Registered Successfully"
  });

});


// ================= LOGIN =================

app.post("/login", async (req, res) => {

  const { email, password } = req.body;

  // FIXED LOGIN

  if (
    email === "o@gmail.com" &&
    password === "123456"
  ) {

    const token = jwt.sign(
      { id: "123" },
      "secretkey"
    );

    return res.json({

      token,

      user: {
        name: "Akshat Raj",
        email: "o@gmail.com",
        id: "123"
      }

    });

  }

  return res.status(400).json({
    message: "Invalid Credentials"
  });

});


// ================= CREATE NOTE =================

app.post("/api/notes", verifyToken, async (req, res) => {

  const {
    title,
    content,
    tags
  } = req.body;

  const note = new Note({

    title,
    content,
    tags,
    owner: req.user.id

  });

  await note.save();

  res.json(note);

});


// ================= GET NOTES =================

app.get("/api/notes", verifyToken, async (req, res) => {

  const {

    search = "",
    page = 1,
    limit = 5,
    tag = ""

  } = req.query;

  const query = {

    owner: req.user.id,

    $or: [

      {
        title: {
          $regex: search,
          $options: "i"
        }
      },

      {
        content: {
          $regex: search,
          $options: "i"
        }
      }

    ]

  };

  if (tag) {

    query.tags = tag;

  }

  const total =
    await Note.countDocuments(query);

  const notes =
    await Note.find(query)

    .skip((page - 1) * limit)

    .limit(Number(limit));

  res.json({

    data: notes,

    page: Number(page),

    total,

    pages: Math.ceil(total / limit)

  });

});


// ================= UPDATE NOTE =================

app.put("/api/notes/:id",
verifyToken,
async (req, res) => {

  const note =
    await Note.findById(req.params.id);

  if (!note) {

    return res.status(404).json({
      message: "Note not found"
    });

  }

  if (note.owner !== req.user.id) {

    return res.status(403).json({
      message: "Unauthorized"
    });

  }

  const updated =
    await Note.findByIdAndUpdate(

      req.params.id,

      req.body,

      { new: true }

    );

  res.json(updated);

});


// ================= DELETE NOTE =================

app.delete("/api/notes/:id",
verifyToken,
async (req, res) => {

  const note =
    await Note.findById(req.params.id);

  if (!note) {

    return res.status(404).json({
      message: "Note not found"
    });

  }

  if (note.owner !== req.user.id) {

    return res.status(403).json({
      message: "Unauthorized"
    });

  }

  await Note.findByIdAndDelete(req.params.id);

  res.json({
    message: "Note Deleted"
  });

});


app.listen(5000, () => {

  console.log(
    "Server running on port 5000"
  );

});