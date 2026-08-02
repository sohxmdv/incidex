const mongoose = require("mongoose");
const Incident = require("../models/Incident");
const User = require("../models/User");
const Team = require("../models/Team");

/**
 * Helper to validate MongoDB ObjectId format before querying.
 * Prevents CastError -> unhandled 500s on malformed IDs.
 */
const isValidObjectId = (id) => mongoose.Types.ObjectId.isValid(id);

/**
 * @route   POST /api/incidents
 * @desc    Create a new incident
 * @access  Private (any authenticated user - per RBAC, all roles can create)
 */
const createIncident = async (req, res) => {
    try {
        const { title, description, priority, category, team, assignee, tags } = req.body;

        if (!title || !description) {
            return res.status(400).json({
                success: false,
                message: "Title and description are required",
            });
        }

        const incident = await Incident.create({
            title,
            description,
            priority,
            category,
            team,
            assignee,
            tags,
            reporter: req.user._id, // always the logged-in user, never trust client input here
        });

        res.status(201).json({
            success: true,
            message: "Incident created successfully",
            incident,
        });
    } catch (error) {
        console.error("createIncident error:", error);
        res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
};

/**
 * @route   GET /api/incidents
 * @desc    Get all incidents (supports filters + pagination)
 * @access  Private
 */
const getIncidents = async (req, res) => {
    try {
        const { status, priority, assignee, page = 1, limit = 10 } = req.query;

        const filter = {};
        if (status) filter.status = status;
        if (priority) filter.priority = priority;
        if (assignee) filter.assignee = assignee;

        const pageNum = Math.max(parseInt(page, 10) || 1, 1);
        const limitNum = Math.max(parseInt(limit, 10) || 10, 1);
        const skip = (pageNum - 1) * limitNum;

        const [incidents, total] = await Promise.all([
            Incident.find(filter)
                .populate("reporter", "firstName lastName email")
                .populate("assignee", "firstName lastName email")
                .populate("team", "name")
                .sort({ createdAt: -1 })
                .skip(skip)
                .limit(limitNum),
            Incident.countDocuments(filter),
        ]);

        res.status(200).json({
            success: true,
            count: incidents.length,
            total,
            page: pageNum,
            totalPages: Math.ceil(total / limitNum),
            incidents,
        });
    } catch (error) {
        console.error("getIncidents error:", error);
        res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
};

/**
 * @route   GET /api/incidents/:id
 * @desc    Get a single incident by ID
 * @access  Private
 */
const getIncidentById = async (req, res) => {
    try {
        if (!isValidObjectId(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid incident ID",
            });
        }

        const incident = await Incident.findById(req.params.id)
            .populate("reporter", "firstName lastName email")
            .populate("assignee", "firstName lastName email")
            .populate("team", "name");

        if (!incident) {
            return res.status(404).json({
                success: false,
                message: "Incident not found",
            });
        }

        res.status(200).json({
            success: true,
            incident,
        });
    } catch (error) {
        console.error("getIncidentById error:", error);
        res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
};

/**
 * @route   PATCH /api/incidents/:id
 * @desc    Update general incident fields (title, description, category, tags)
 * @access  Private
 */
const updateIncident = async (req, res) => {
    try {
        if (!isValidObjectId(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid incident ID",
            });
        }

        const { title, description, category, tags } = req.body;

        const incident = await Incident.findById(req.params.id);

        if (!incident) {
            return res.status(404).json({
                success: false,
                message: "Incident not found",
            });
        }

        // Use !== undefined so falsy-but-valid values (e.g. empty array, empty string)
        // are still applied instead of being silently ignored
        if (title !== undefined) incident.title = title;
        if (description !== undefined) incident.description = description;
        if (category !== undefined) incident.category = category;
        if (tags !== undefined) incident.tags = tags;

        await incident.save();

        res.status(200).json({
            success: true,
            message: "Incident updated successfully",
            incident,
        });
    } catch (error) {
        console.error("updateIncident error:", error);
        res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
};

/**
 * @route   PATCH /api/incidents/:id/status
 * @desc    Update incident status (with resolvedAt/closedAt tracking)
 * @access  Private (manager, admin, engineer - not viewer)
 */
const updateIncidentStatus = async (req, res) => {
    try {
        if (!isValidObjectId(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid incident ID",
            });
        }

        const { status } = req.body;

        const validStatuses = ["open", "in_progress", "on_hold", "resolved", "closed"];
        if (!status || !validStatuses.includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Please provide a valid status",
            });
        }

        const incident = await Incident.findById(req.params.id);

        if (!incident) {
            return res.status(404).json({
                success: false,
                message: "Incident not found",
            });
        }

        incident.status = status;

        // Set timestamps on entering resolved/closed, and clear them if the
        // incident moves back out of that state (e.g. reopened) so the
        // timestamps always reflect the CURRENT lifecycle state, not history
        incident.resolvedAt = status === "resolved" ? new Date() : null;
        incident.closedAt = status === "closed" ? new Date() : null;

        await incident.save();

        res.status(200).json({
            success: true,
            message: "Incident status updated successfully",
            incident,
        });
    } catch (error) {
        console.error("updateIncidentStatus error:", error);
        res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
};

/**
 * @route   PATCH /api/incidents/:id/assign
 * @desc    Assign or reassign an incident to a user
 * @access  Private (manager, admin only - per RBAC)
 */
const assignIncident = async (req, res) => {
    try {
        if (!isValidObjectId(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid incident ID",
            });
        }

        const { assigneeId } = req.body;

        if (!assigneeId || !isValidObjectId(assigneeId)) {
            return res.status(400).json({
                success: false,
                message: "A valid assigneeId is required",
            });
        }

        const user = await User.findById(assigneeId);
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "Assignee not found",
            });
        }

        const incident = await Incident.findById(req.params.id);
        if (!incident) {
            return res.status(404).json({
                success: false,
                message: "Incident not found",
            });
        }

        incident.assignee = assigneeId;
        await incident.save();

        res.status(200).json({
            success: true,
            message: "Incident assigned successfully",
            incident,
        });
    } catch (error) {
        console.error("assignIncident error:", error);
        res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
};

/**
 * @route   DELETE /api/incidents/:id
 * @desc    Delete an incident
 * @access  Private (manager, admin only - per RBAC)
 */
const deleteIncident = async (req, res) => {
    try {
        if (!isValidObjectId(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid incident ID",
            });
        }

        const incident = await Incident.findById(req.params.id);

        if (!incident) {
            return res.status(404).json({
                success: false,
                message: "Incident not found",
            });
        }

        await incident.deleteOne();

        res.status(200).json({
            success: true,
            message: "Incident deleted successfully",
        });
    } catch (error) {
        console.error("deleteIncident error:", error);
        res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
};

module.exports = {
    createIncident,
    getIncidents,
    getIncidentById,
    updateIncident,
    updateIncidentStatus,
    assignIncident,
    deleteIncident,
};