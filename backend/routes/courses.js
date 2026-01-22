import express from 'express';
import { 
    getAllCourses, 
    createCourse, 
    updateCourse, 
    deleteCourse, 
    getMyCourses, 
    applyToCourse, 
    getMyCourseApplicants,
    getMyAppliedCourses
} from '../controllers/courseController.js';
import { isSignedIn } from '../middlewares/auth.js';

const router = express.Router();

router.get('/public', getAllCourses); 
router.post('/apply/:courseId', applyToCourse); 

router.get('/my-courses', isSignedIn, getMyCourses);
router.get('/my-applicants', isSignedIn, getMyCourseApplicants);
router.get('/my-applications', isSignedIn, getMyAppliedCourses);
router.post('/', isSignedIn, createCourse);
router.put('/:id', isSignedIn, updateCourse);
router.delete('/:id', isSignedIn, deleteCourse);

export default router;