import Opportunity from '../models/Opportunity.js';

// @desc Get all opportunities for user
export const getOpportunities = async (req, res) => {
  try {
    const opportunities = await Opportunity.find({ user: req.user.id }).sort({
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      count: opportunities.length,
      data: opportunities,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc Get single opportunity
export const getOpportunity = async (req, res) => {
  try {
    const opportunity = await Opportunity.findById(req.params.id);

    if (!opportunity) {
      return res.status(404).json({
        success: false,
        message: 'Opportunity not found',
      });
    }

    // Check if user owns this opportunity
    if (opportunity.user.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized',
      });
    }

    res.status(200).json({
      success: true,
      data: opportunity,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc Create opportunity
export const createOpportunity = async (req, res) => {
  try {
    const { title, description, link, deadline, category, status, notes } =
      req.body;

    // Validation
    if (!title || !description || !deadline || !category) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields',
      });
    }

    const opportunity = await Opportunity.create({
      user: req.user.id,
      title,
      description,
      link,
      deadline,
      category,
      status: status || 'wishlist',
      notes,
    });

    res.status(201).json({
      success: true,
      data: opportunity,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc Update opportunity
export const updateOpportunity = async (req, res) => {
  try {
    let opportunity = await Opportunity.findById(req.params.id);

    if (!opportunity) {
      return res.status(404).json({
        success: false,
        message: 'Opportunity not found',
      });
    }

    // Check if user owns this opportunity
    if (opportunity.user.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized',
      });
    }

    opportunity = await Opportunity.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({
      success: true,
      data: opportunity,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc Delete opportunity
export const deleteOpportunity = async (req, res) => {
  try {
    const opportunity = await Opportunity.findById(req.params.id);

    if (!opportunity) {
      return res.status(404).json({
        success: false,
        message: 'Opportunity not found',
      });
    }

    // Check if user owns this opportunity
    if (opportunity.user.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized',
      });
    }

    await Opportunity.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: 'Opportunity deleted',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc Get analytics
export const getAnalytics = async (req, res) => {
  try {
    const opportunities = await Opportunity.find({ user: req.user.id });

    const statuses = {
      wishlist: opportunities.filter((o) => o.status === 'wishlist').length,
      applied: opportunities.filter((o) => o.status === 'applied').length,
      shortlisted: opportunities.filter((o) => o.status === 'shortlisted').length,
      selected: opportunities.filter((o) => o.status === 'selected').length,
      rejected: opportunities.filter((o) => o.status === 'rejected').length,
    };

    const categories = {
      internship: opportunities.filter((o) => o.category === 'internship').length,
      hackathon: opportunities.filter((o) => o.category === 'hackathon').length,
      job: opportunities.filter((o) => o.category === 'job').length,
    };

    res.status(200).json({
      success: true,
      data: {
        total: opportunities.length,
        statuses,
        categories,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
