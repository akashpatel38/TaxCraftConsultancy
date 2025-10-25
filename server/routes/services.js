const express = require('express');
const router = express.Router();

// Services data
const servicesData = {
  gst: {
    id: 'gst',
    title: 'GST Filing Services',
    description: 'Comprehensive GST filing and compliance services for businesses of all sizes.',
    features: [
      'Monthly GST Return Filing (GSTR-1, GSTR-3B)',
      'Annual GST Return Filing (GSTR-9)',
      'GST Registration and Cancellation',
      'Input Tax Credit Reconciliation',
      'GST Audit and Compliance',
      'E-way Bill Generation',
      'GST Refund Processing'
    ],
    pricing: {
      basic: { price: 2999, period: 'monthly', features: ['GSTR-1', 'GSTR-3B'] },
      standard: { price: 4999, period: 'monthly', features: ['All Basic', 'ITC Reconciliation', 'Support'] },
      premium: { price: 7999, period: 'monthly', features: ['All Standard', 'GST Audit', 'Priority Support'] }
    },
    icon: '📊'
  },
  itr: {
    id: 'itr',
    title: 'Income Tax Return',
    description: 'Professional income tax return filing services for individuals and businesses.',
    features: [
      'ITR-1 to ITR-7 Filing',
      'Tax Planning and Consultation',
      'TDS Return Filing',
      'Tax Refund Processing',
      'Notice Handling',
      'Capital Gains Calculation',
      'Investment Advisory'
    ],
    pricing: {
      individual: { price: 1499, period: 'yearly', features: ['ITR Filing', 'Basic Support'] },
      business: { price: 3999, period: 'yearly', features: ['All Individual', 'Tax Planning', 'Notice Support'] },
      corporate: { price: 9999, period: 'yearly', features: ['All Business', 'Audit Support', 'Dedicated Manager'] }
    },
    icon: '💰'
  },
  business: {
    id: 'business',
    title: 'Business Solutions',
    description: 'Complete business setup and compliance solutions for startups and enterprises.',
    features: [
      'Company Registration',
      'Partnership Firm Registration',
      'LLP Registration',
      'Trademark Registration',
      'FSSAI License',
      'Import Export Code (IEC)',
      'Digital Signature Certificate',
      'Annual Compliance'
    ],
    pricing: {
      startup: { price: 5999, period: 'one-time', features: ['Company Registration', 'Basic Compliance'] },
      growth: { price: 12999, period: 'one-time', features: ['All Startup', 'Trademark', 'FSSAI'] },
      enterprise: { price: 24999, period: 'one-time', features: ['All Growth', 'IEC', 'Annual Support'] }
    },
    icon: '🏢'
  }
};

// @route   GET /api/services
// @desc    Get all services
// @access  Public
router.get('/', (req, res) => {
  try {
    const services = Object.values(servicesData).map(service => ({
      id: service.id,
      title: service.title,
      description: service.description,
      icon: service.icon,
      featuresCount: service.features.length
    }));

    res.json({
      message: 'Services retrieved successfully',
      services
    });
  } catch (error) {
    console.error('Get services error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/services/:serviceId
// @desc    Get single service details
// @access  Public
router.get('/:serviceId', (req, res) => {
  try {
    const { serviceId } = req.params;
    const service = servicesData[serviceId];

    if (!service) {
      return res.status(404).json({ message: 'Service not found' });
    }

    res.json({
      message: 'Service details retrieved successfully',
      service
    });
  } catch (error) {
    console.error('Get service error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/services/:serviceId/pricing
// @desc    Get service pricing
// @access  Public
router.get('/:serviceId/pricing', (req, res) => {
  try {
    const { serviceId } = req.params;
    const service = servicesData[serviceId];

    if (!service) {
      return res.status(404).json({ message: 'Service not found' });
    }

    res.json({
      message: 'Pricing retrieved successfully',
      serviceId,
      title: service.title,
      pricing: service.pricing
    });
  } catch (error) {
    console.error('Get pricing error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   POST /api/services/quote
// @desc    Request service quote
// @access  Public
router.post('/quote', async (req, res) => {
  try {
    const { serviceId, plan, contactInfo } = req.body;

    if (!serviceId || !plan || !contactInfo) {
      return res.status(400).json({ 
        message: 'Service ID, plan, and contact information are required' 
      });
    }

    const service = servicesData[serviceId];
    if (!service) {
      return res.status(404).json({ message: 'Service not found' });
    }

    if (!service.pricing[plan]) {
      return res.status(400).json({ message: 'Invalid plan selected' });
    }

    // In a real application, you would save this to database
    // and possibly send email notifications
    
    res.json({
      message: 'Quote request submitted successfully. We will contact you soon!',
      quoteId: `QUOTE-${Date.now()}`,
      service: service.title,
      plan: plan,
      pricing: service.pricing[plan]
    });
  } catch (error) {
    console.error('Quote request error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;