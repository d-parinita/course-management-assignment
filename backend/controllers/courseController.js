import Course from "../models/course.js";
import User from "../models/user.js";

// CREATE COURSE
export const createCourse = async (req, res) => {
    const { title, description, image, video } = req.body;
    const newCourse = new Course({
        title,
        description,
        image: image, 
        video: video,
        createdBy: req.userId 
    });
    await newCourse.save();
    res.status(201).json(newCourse);
};

// UPDATE COURSE
export const updateCourse = async (req, res) => {
    const { id } = req.params;
    const { title, description, imageUrl, videoUrl } = req.body;

    try {
        const course = await Course.findOne({ _id: id, createdBy: req.userId });
        
        if (!course) {
            return res.status(403).json({ message: "Unauthorized or course not found" });
        }

        const updatedCourse = await Course.findByIdAndUpdate(
            id, 
            { title, description, image: imageUrl, video: videoUrl }, 
            { new: true }
        );

        res.status(200).json(updatedCourse);
    } catch (error) {
        res.status(500).json({ message: "Update failed", error });
    }
};

// Delete course
export const deleteCourse = async (req, res) => {
    const { id } = req.params;

    try {
        const course = await Course.findById(id);

        if (!course) {
            return res.status(404).json({ message: "Course not found" });
        }

        if (course.createdBy.toString() !== req.userId) {
            return res.status(403).json({ message: "Unauthorized: You can only delete your own courses" });
        }

        await Course.findByIdAndDelete(id);

        res.status(200).json({ message: "Course deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: "Error deleting course", error: error.message });
    }
};

// GET MY COURSES
export const getMyCourses = async (req, res) => {
    const courses = await Course.find({ createdBy: req.userId });
    res.json(courses);
};

// GET ALL COURSES (Public)
export const getAllCourses = async (req, res) => {
    const courses = await Course.find().populate('createdBy', 'name');
    res.json(courses);
};

// APPLY TO COURSE (Public)
export const applyToCourse = async (req, res) => {
    const { courseId } = req.params;
    const { name, email } = req.body;
    
    await Course.findByIdAndUpdate(courseId, {
        $push: { applicants: { name, email } }
    });
    res.json({ message: 'Application submitted!' });
};

// This allows an owner to see all people who applied to their specific courses
export const getMyCourseApplicants = async (req, res) => {
    try {
        const coursesWithApplicants = await Course.find({ createdBy: req.userId })
            .select('title applicants')
            .sort({ createdAt: -1 });

        if (!coursesWithApplicants) {
            return res.status(404).json({ message: "No courses found." });
        }

        res.status(200).json(coursesWithApplicants);
    } catch (error) {
        res.status(500).json({ message: "Error fetching applicants", error: error.message });
    }
};

// They can only see the courses added by them only.
export const getMyAppliedCourses = async (req, res) => {
    try {
        const user = await User.findById(req.userId);
        
        const appliedCourses = await Course.find({
            "applicants.email": user.email
        }).populate('createdBy', 'name');

        res.status(200).json(appliedCourses);
    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
};