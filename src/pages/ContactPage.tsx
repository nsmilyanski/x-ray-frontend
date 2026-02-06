import React, { useState } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  TextField,
  Button,
  Alert,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Divider,
  Paper,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from '@mui/material';
import {
  Email,
  Phone,
  LocationOn,
  AccessTime,
  Send,
  Support,
  Business,
  Security,
  BugReport,
  ExpandMore,
  ContactSupport,
  HeadsetMic,
} from '@mui/icons-material';

interface ContactForm {
  name: string;
  email: string;
  organization: string;
  subject: string;
  category: string;
  message: string;
}

const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState<ContactForm>({
    name: '',
    email: '',
    organization: '',
    subject: '',
    category: 'general',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [errors, setErrors] = useState<Partial<ContactForm>>({});

  const contactInfo = [
    {
      icon: Email,
      label: 'Email',
      value: 'support@medimage-ai.com',
      description: 'General inquiries and support',
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '+1 (555) 123-4567',
      description: 'Business hours: Mon-Fri 9AM-6PM EST',
    },
    {
      icon: LocationOn,
      label: 'Headquarters',
      value: 'San Francisco, CA',
      description: '123 Medical AI Drive, Suite 400',
    },
    {
      icon: AccessTime,
      label: 'Support Hours',
      value: '24/7 Technical Support',
      description: 'Emergency support available',
    },
  ];

  const departmentContacts = [
    {
      department: 'Technical Support',
      email: 'tech-support@medimage-ai.com',
      phone: '+1 (555) 123-4567',
      description: 'API issues, integration help, platform problems',
      icon: Support,
    },
    {
      department: 'Sales & Partnerships',
      email: 'sales@medimage-ai.com',
      phone: '+1 (555) 123-4568',
      description: 'Licensing, enterprise solutions, partnerships',
      icon: Business,
    },
    {
      department: 'Security & Compliance',
      email: 'security@medimage-ai.com',
      phone: '+1 (555) 123-4569',
      description: 'HIPAA compliance, security audits, data privacy',
      icon: Security,
    },
    {
      department: 'Clinical Affairs',
      email: 'clinical@medimage-ai.com',
      phone: '+1 (555) 123-4570',
      description: 'Clinical validation, medical questions, research',
      icon: HeadsetMic,
    },
  ];

  const faqs = [
    {
      question: 'How accurate are your AI models?',
      answer: 'Our models achieve over 90% accuracy across all analysis types. Chest X-ray analysis: 92.5%, Brain scan analysis: 89.3%, and Dental X-ray analysis: 94.1%. All models are continuously validated against clinical standards.',
    },
    {
      question: 'Is the platform HIPAA compliant?',
      answer: 'Yes, MedImage AI is fully HIPAA compliant. We implement enterprise-grade security measures including end-to-end encryption, secure data transmission, audit logging, and strict access controls to protect patient data.',
    },
    {
      question: 'What image formats do you support?',
      answer: 'We support PNG, JPEG/JPG, and DICOM formats. Maximum file size is 50MB per image. Our platform automatically handles image preprocessing and normalization for optimal analysis results.',
    },
    {
      question: 'How long does analysis take?',
      answer: 'Most analyses complete within 2-5 seconds. Processing time depends on image size and complexity, but our optimized inference pipeline ensures rapid results for clinical decision-making.',
    },
    {
      question: 'Can I integrate with my existing PACS system?',
      answer: 'Yes, our RESTful API is designed for seamless integration with existing PACS systems, EMRs, and healthcare workflows. We provide comprehensive documentation and support for implementation.',
    },
    {
      question: 'What training is required for staff?',
      answer: 'Minimal training is required. Our intuitive interface is designed for healthcare professionals. We provide onboarding sessions, documentation, and ongoing support to ensure smooth adoption.',
    },
  ];

  const handleInputChange = (field: keyof ContactForm) => (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData(prev => ({
      ...prev,
      [field]: event.target.value,
    }));
    
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: undefined,
      }));
    }
  };

  const handleSelectChange = (event: any) => {
    setFormData(prev => ({
      ...prev,
      category: event.target.value,
    }));
  };

  const validateForm = (): boolean => {
    const newErrors: Partial<ContactForm> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.subject.trim()) {
      newErrors.subject = 'Subject is required';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    
    try {
      // Simulate form submission
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      setSubmitSuccess(true);
      setFormData({
        name: '',
        email: '',
        organization: '',
        subject: '',
        category: 'general',
        message: '',
      });
    } catch (error) {
      console.error('Form submission error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const categoryOptions = [
    { value: 'general', label: 'General Inquiry' },
    { value: 'technical', label: 'Technical Support' },
    { value: 'sales', label: 'Sales & Partnerships' },
    { value: 'clinical', label: 'Clinical Questions' },
    { value: 'security', label: 'Security & Compliance' },
    { value: 'billing', label: 'Billing & Licensing' },
    { value: 'bug', label: 'Bug Report' },
    { value: 'feature', label: 'Feature Request' },
  ];

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Contact Us
      </Typography>
      <Typography variant="body1" color="text.secondary" paragraph>
        Get in touch with our team of experts. We're here to help with technical support, 
        clinical questions, and business inquiries.
      </Typography>

      <Grid container spacing={3}>
        {/* Contact Information */}
        <Grid item xs={12} lg={4}>
          <Card sx={{ mb: 3 }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Contact Information
              </Typography>
              
              {contactInfo.map((info, index) => {
                const Icon = info.icon;
                return (
                  <Box key={index} sx={{ mb: 3 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                      <Icon color="primary" sx={{ mr: 2 }} />
                      <Typography variant="subtitle1" fontWeight="medium">
                        {info.label}
                      </Typography>
                    </Box>
                    <Typography variant="body1" gutterBottom>
                      {info.value}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {info.description}
                    </Typography>
                    {index < contactInfo.length - 1 && <Divider sx={{ mt: 2 }} />}
                  </Box>
                );
              })}
            </CardContent>
          </Card>

          {/* Department Contacts */}
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Department Contacts
              </Typography>
              
              {departmentContacts.map((dept, index) => {
                const Icon = dept.icon;
                return (
                  <Box key={index} sx={{ mb: 3 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                      <Icon color="primary" sx={{ mr: 2 }} />
                      <Typography variant="subtitle1" fontWeight="medium">
                        {dept.department}
                      </Typography>
                    </Box>
                    <Typography variant="body2" color="text.secondary" paragraph>
                      {dept.description}
                    </Typography>
                    <Typography variant="body2">
                      📧 {dept.email}
                    </Typography>
                    <Typography variant="body2">
                      📞 {dept.phone}
                    </Typography>
                    {index < departmentContacts.length - 1 && <Divider sx={{ mt: 2 }} />}
                  </Box>
                );
              })}
            </CardContent>
          </Card>
        </Grid>

        {/* Contact Form */}
        <Grid item xs={12} lg={8}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Send us a Message
              </Typography>

              {submitSuccess && (
                <Alert severity="success" sx={{ mb: 3 }}>
                  Thank you for your message! We'll get back to you within 24 hours.
                </Alert>
              )}

              <Box component="form" onSubmit={handleSubmit}>
                <Grid container spacing={2}>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Full Name"
                      value={formData.name}
                      onChange={handleInputChange('name')}
                      error={!!errors.name}
                      helperText={errors.name}
                      required
                    />
                  </Grid>
                  
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Email Address"
                      type="email"
                      value={formData.email}
                      onChange={handleInputChange('email')}
                      error={!!errors.email}
                      helperText={errors.email}
                      required
                    />
                  </Grid>
                  
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Organization"
                      value={formData.organization}
                      onChange={handleInputChange('organization')}
                    />
                  </Grid>
                  
                  <Grid item xs={12} sm={6}>
                    <FormControl fullWidth>
                      <InputLabel>Category</InputLabel>
                      <Select
                        value={formData.category}
                        label="Category"
                        onChange={handleSelectChange}
                      >
                        {categoryOptions.map((option) => (
                          <MenuItem key={option.value} value={option.value}>
                            {option.label}
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  </Grid>
                  
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="Subject"
                      value={formData.subject}
                      onChange={handleInputChange('subject')}
                      error={!!errors.subject}
                      helperText={errors.subject}
                      required
                    />
                  </Grid>
                  
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="Message"
                      multiline
                      rows={6}
                      value={formData.message}
                      onChange={handleInputChange('message')}
                      error={!!errors.message}
                      helperText={errors.message}
                      required
                    />
                  </Grid>
                  
                  <Grid item xs={12}>
                    <Button
                      type="submit"
                      variant="contained"
                      size="large"
                      disabled={isSubmitting}
                      startIcon={<Send />}
                    >
                      {isSubmitting ? 'Sending...' : 'Send Message'}
                    </Button>
                  </Grid>
                </Grid>
              </Box>
            </CardContent>
          </Card>

          {/* FAQ Section */}
          <Card sx={{ mt: 3 }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                <ContactSupport sx={{ mr: 1, verticalAlign: 'middle' }} />
                Frequently Asked Questions
              </Typography>
              
              {faqs.map((faq, index) => (
                <Accordion key={index}>
                  <AccordionSummary expandIcon={<ExpandMore />}>
                    <Typography variant="subtitle1">
                      {faq.question}
                    </Typography>
                  </AccordionSummary>
                  <AccordionDetails>
                    <Typography variant="body2" color="text.secondary">
                      {faq.answer}
                    </Typography>
                  </AccordionDetails>
                </Accordion>
              ))}
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Emergency Support */}
      <Paper sx={{ p: 3, mt: 4, bgcolor: 'error.light', color: 'error.contrastText' }}>
        <Typography variant="h6" gutterBottom>
          🚨 Emergency Technical Support
        </Typography>
        <Typography variant="body1">
          For critical system issues affecting patient care, contact our emergency support line: 
          <strong> +1 (555) 911-HELP</strong>
        </Typography>
        <Typography variant="body2" sx={{ mt: 1, opacity: 0.9 }}>
          Available 24/7 for enterprise customers with active support agreements.
        </Typography>
      </Paper>
    </Box>
  );
};

export default ContactPage;