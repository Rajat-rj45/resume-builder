const Resume = require("../models/Resume");

async function createResume(req, res, next) {
  try {
    const resume = await Resume.create({
      ...req.body,
      userId: req.user.userId
    });

    return res.status(201).json(resume);
  } catch (error) {
    return next(error);
  }
}

async function getResumes(req, res, next) {
  try {
    const resumes = await Resume.find({ userId: req.user.userId }).sort({ updatedAt: -1 });
    return res.json(resumes);
  } catch (error) {
    return next(error);
  }
}

async function getResumeById(req, res, next) {
  try {
    const resume = await Resume.findOne({ _id: req.params.id, userId: req.user.userId });
    if (!resume) {
      return res.status(404).json({ message: "Resume not found" });
    }

    return res.json(resume);
  } catch (error) {
    return next(error);
  }
}

async function updateResume(req, res, next) {
  try {
    const resume = await Resume.findOneAndUpdate(
      { _id: req.params.id, userId: req.user.userId },
      req.body,
      { new: true, runValidators: true }
    );

    if (!resume) {
      return res.status(404).json({ message: "Resume not found" });
    }

    return res.json(resume);
  } catch (error) {
    return next(error);
  }
}

async function deleteResume(req, res, next) {
  try {
    const resume = await Resume.findOneAndDelete({ _id: req.params.id, userId: req.user.userId });
    if (!resume) {
      return res.status(404).json({ message: "Resume not found" });
    }

    return res.json({ message: "Resume deleted" });
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  createResume,
  getResumes,
  getResumeById,
  updateResume,
  deleteResume
};
