const Banner = require('../../model/bannerModel');

// The only fields a client may set; anything else in the body (_id, timestamps…) is dropped.
const FIELDS = [
  'name', 'titleEnglish', 'titleArabic', 'descriptionEnglish', 'descriptionArabic',
  'imageUrlEnglish', 'imageMobileUrlEnglish', 'imageUrlArabic', 'imageMobileUrlArabic',
  'publicIdEnglish', 'publicIdMobileEnglish', 'publicIdArabic', 'publicIdMobileArabic',
  'linkUrl', 'sortOrder', 'status',
];
const pick = (body) => Object.fromEntries(FIELDS.filter((k) => body[k] !== undefined).map((k) => [k, body[k]]));

// Bad input (an external link, an unknown status…) is the client's error, not a 500.
const sendError = (res, error, label) => {
  if (error.name === 'ValidationError' || error.name === 'CastError') {
    return res.status(400).json({ message: Object.values(error.errors || {})[0]?.message || error.message });
  }
  console.error(label, error);
  res.status(500).json({ message: 'Internal server error' });
};

// Get all banners
const getAllBanners = async (req, res) => {
  try {
    const banners = await Banner.find().sort({ sortOrder: 1 });
    res.json(banners);
  } catch (error) {
    console.error('Get banners error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// Get banner by ID
const getBannerById = async (req, res) => {
  try {
    const { id } = req.params;
    const banner = await Banner.findById(id);
    if (!banner) {
      return res.status(404).json({ message: 'Banner not found' });
    }
    res.json(banner);
  } catch (error) {
    console.error('Get banner error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// Create new banner
const createBanner = async (req, res) => {
  try {
    const fields = pick(req.body);
    const newBanner = new Banner({ ...fields, status: fields.status || 'active' });

    const savedBanner = await newBanner.save();
    res.status(201).json(savedBanner);
  } catch (error) {
    sendError(res, error, 'Create banner error:');
  }
};

// Update banner
const updateBanner = async (req, res) => {
  try {
    const { id } = req.params;
    const updatedBanner = await Banner.findByIdAndUpdate(id, pick(req.body), { new: true, runValidators: true });
    if (!updatedBanner) {
      return res.status(404).json({ message: 'Banner not found' });
    }
    res.json(updatedBanner);
  } catch (error) {
    sendError(res, error, 'Update banner error:');
  }
};

// Delete banner (soft delete by setting status to inactive)
const deleteBanner = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedBanner = await Banner.findByIdAndUpdate(id, { status: 'inactive' }, { new: true });
    if (!deletedBanner) {
      return res.status(404).json({ message: 'Banner not found' });
    }
    res.json({ message: 'Banner deleted successfully' });
  } catch (error) {
    console.error('Delete banner error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

module.exports = {
  getAllBanners,
  getBannerById,
  createBanner,
  updateBanner,
  deleteBanner
};