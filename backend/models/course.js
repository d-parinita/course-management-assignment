import mongoose from 'mongoose';

const courseSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    image: { type: String }, 
    video: { type: String }, 
    createdBy: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'User', 
        required: true 
    },
    applicants: [{
        name: { type: String, required: true },
        email: { type: String, required: true },
        appliedAt: { type: Date, default: Date.now }
    }]
}, { timestamps: true });

const Course = mongoose.model('Course', courseSchema);
export default Course;