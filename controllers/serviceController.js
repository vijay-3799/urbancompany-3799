import Service from '../models/serviceModel.js';

// @desc    Create a new service (Admin only)
export const createService = async (req, res) => {
  try {
    const { name, category, price, description } = req.body;

    if (!name || !category || !price || !description) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const newService = new Service({
      name,
      category,
      price,
      description,
      createdBy: req.user.id,
    });

    const savedService = await newService.save();
    res.status(201).json(savedService);
  } catch (error) {
    res.status(500).json({ message: 'Failed to create service', error: error.message });
  }
};

// @desc    Get all services (Public)
export const getAllServices = async (req, res) => {
  try {
    const category = req.query.category;
    let services;

    if (category) {
      services = await Service.find({ category });
    } else {
      services = await Service.find();
    }

    res.status(200).json(services);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch services', error: error.message });
  }
};

// @desc    Get a single service by ID
export const getServiceById = async (req, res) => {
  try {
    const service = await Service.findById(req.params.id);
    if (!service) {
      return res.status(404).json({ message: 'Service not found' });
    }
    res.status(200).json(service);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch service', error: error.message });
  }
};

// @desc    Update a service (Admin only)
export const updateService = async (req, res) => {
  try {
    const { name, category, price, description } = req.body;

    const updatedService = await Service.findByIdAndUpdate(
      req.params.id,
      { name, category, price, description },
      { new: true }
    );

    if (!updatedService) {
      return res.status(404).json({ message: 'Service not found' });
    }

    res.status(200).json(updatedService);
  } catch (error) {
    res.status(500).json({ message: 'Failed to update service', error: error.message });
  }
};

// @desc    Delete a service (Admin only)
export const deleteService = async (req, res) => {
  try {
    const deleted = await Service.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: 'Service not found' });
    }
    res.status(200).json({ message: 'Service deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete service', error: error.message });
  }
};