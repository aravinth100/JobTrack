import mongoose from 'mongoose';
import Application, { APPLICATION_STATUSES } from '../models/Application.js';

const ALLOWED_FIELDS = [
  'companyName',
  'jobTitle',
  'location',
  'jobType',
  'workMode',
  'applicationDate',
  'status',
  'jobUrl',
  'notes',
];

const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const ensureValidObjectId = (id, res) => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    res.status(400);
    throw new Error('Invalid application ID format');
  }
};

const pickAllowedFields = (body) => {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return {};
  }

  return ALLOWED_FIELDS.reduce((acc, field) => {
    if (Object.prototype.hasOwnProperty.call(body, field) && body[field] !== undefined) {
      acc[field] = body[field];
    }
    return acc;
  }, {});
};

/**
 * @desc    Create a new job application
 * @route   POST /api/applications
 */
export const createApplication = async (req, res, next) => {
  try {
    const data = pickAllowedFields(req.body);
    data.userId = req.user._id;

    if (!data.companyName || !data.jobTitle || !data.applicationDate) {
      res.status(400);
      throw new Error('companyName, jobTitle, and applicationDate are required');
    }

    const application = await Application.create(data);
    res.status(201).json(application);
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get all job applications with optional search & status filter
 * @route   GET /api/applications
 */
export const getApplications = async (req, res, next) => {
  try {
    const { search, status } = req.query;
    const filter = { userId: req.user._id };

    if (status) {
      if (!APPLICATION_STATUSES.includes(status)) {
        res.status(400);
        throw new Error(`Invalid status filter. Must be one of: ${APPLICATION_STATUSES.join(', ')}`);
      }
      filter.status = status;
    }

    if (search && search.trim()) {
      const regex = new RegExp(escapeRegex(search.trim()), 'i');
      filter.$or = [{ companyName: regex }, { jobTitle: regex }];
    }

    const applications = await Application.find(filter).sort({
      applicationDate: -1,
      createdAt: -1,
    });

    res.status(200).json(applications);
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get a single job application by ID
 * @route   GET /api/applications/:id
 */
export const getApplicationById = async (req, res, next) => {
  try {
    ensureValidObjectId(req.params.id, res);

    const application = await Application.findOne({
      _id: req.params.id,
      userId: req.user._id,
    });
    if (!application) {
      res.status(404);
      throw new Error('Application not found');
    }

    res.status(200).json(application);
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Update a job application by ID
 * @route   PUT /api/applications/:id
 */
export const updateApplication = async (req, res, next) => {
  try {
    ensureValidObjectId(req.params.id, res);

    const updates = pickAllowedFields(req.body);
    if (Object.keys(updates).length === 0) {
      res.status(400);
      throw new Error('No valid fields provided for update');
    }

    const application = await Application.findOneAndUpdate(
      { _id: req.params.id, userId: req.user._id },
      updates,
      { new: true, runValidators: true }
    );

    if (!application) {
      res.status(404);
      throw new Error('Application not found');
    }

    res.status(200).json(application);
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Delete a job application by ID
 * @route   DELETE /api/applications/:id
 */
export const deleteApplication = async (req, res, next) => {
  try {
    ensureValidObjectId(req.params.id, res);

    const application = await Application.findOneAndDelete({
      _id: req.params.id,
      userId: req.user._id,
    });
    if (!application) {
      res.status(404);
      throw new Error('Application not found');
    }

    res.status(200).json({ message: 'Application deleted successfully' });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get application statistics grouped by status
 * @route   GET /api/applications/stats
 */
export const getApplicationStats = async (req, res, next) => {
  try {
    const grouped = await Application.aggregate([
      { $match: { userId: req.user._id } },
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 },
        },
      },
    ]);

    const stats = {
      total: 0,
      Applied: 0,
      Interview: 0,
      Offer: 0,
      Rejected: 0,
      Withdrawn: 0,
    };

    for (const item of grouped) {
      if (Object.prototype.hasOwnProperty.call(stats, item._id)) {
        stats[item._id] = item.count;
        stats.total += item.count;
      }
    }

    res.status(200).json(stats);
  } catch (error) {
    next(error);
  }
};
