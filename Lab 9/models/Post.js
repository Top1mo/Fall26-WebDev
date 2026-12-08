const mongoose = require("mongoose");

const commentSchema = new mongoose.Schema({
    text: {
        type: String,
        required: [true, "Comment text is required"],
        trim: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

const postSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, "Post title is required"],
            trim: true
        },
        content: {
            type: String,
            required: [true, "Post content is required"]
        },
        comments: [commentSchema]
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Post", postSchema);
