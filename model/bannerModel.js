const mongoose = require('mongoose');

const bannerSchema = new mongoose.Schema({
    name: String,
    titleEnglish: String,
    titleArabic: String,
    descriptionEnglish: String,
    descriptionArabic: String,
    imageUrlEnglish: String,
    imageMobileUrlEnglish: String,
    publicIdEnglish: String,
    publicIdMobileEnglish: String,
    imageUrlArabic: String,
    imageMobileUrlArabic: String,
    publicIdArabic: String,
    publicIdMobileArabic: String,
    // Where a click on the banner goes. Internal paths only ("/brands?brand=…"):
    // "//host" and "/\host" are rejected because browsers treat them as other sites.
    linkUrl: {
      type: String,
      trim: true,
      validate: {
        validator: (v) => !v || /^\/(?![/\\])[^\s\\]*$/.test(v),
        message: 'Link must be an internal path starting with "/", e.g. /brands?brand=123',
      },
    },
    sortOrder: Number,
    status: {
      type: String,
      enum: ['active', 'inactive'],
      default: 'active',
    },
},
{
    timestamps: true, 
});

bannerSchema.index({ status: 1, sortOrder: 1 });

const Banner = mongoose.model('Banner', bannerSchema);

module.exports = Banner;