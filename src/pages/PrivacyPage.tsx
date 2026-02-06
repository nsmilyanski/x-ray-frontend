import React from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Divider,
} from '@mui/material';

const PrivacyPage: React.FC = () => {
  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Privacy Policy
      </Typography>

      <Card>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            1. Information We Collect
          </Typography>
          <Typography variant="body1" paragraph>
            We collect medical images, associated metadata, user account information, and usage analytics 
            necessary to provide our AI-powered medical imaging analysis services. All data collection 
            is strictly limited to what is necessary for service provision.
          </Typography>

          <Divider sx={{ my: 3 }} />

          <Typography variant="h6" gutterBottom>
            2. How We Use Your Information
          </Typography>
          <Typography variant="body1" paragraph>
            Your medical images are processed by our AI models to provide diagnostic assistance. 
            Account information is used for authentication and service management. Usage data helps 
            us improve our platform and ensure optimal performance.
          </Typography>

          <Divider sx={{ my: 3 }} />

          <Typography variant="h6" gutterBottom>
            3. Data Security
          </Typography>
          <Typography variant="body1" paragraph>
            We implement industry-leading security measures including end-to-end encryption, secure 
            data transmission protocols, access controls, audit logging, and regular security assessments 
            to protect your sensitive medical data.
          </Typography>

          <Divider sx={{ my: 3 }} />

          <Typography variant="h6" gutterBottom>
            4. Data Retention
          </Typography>
          <Typography variant="body1" paragraph>
            Medical images and analysis results are retained for the period specified in your service 
            agreement, typically 7 years to comply with medical record retention requirements. 
            Data can be deleted upon request where legally permissible.
          </Typography>

          <Divider sx={{ my: 3 }} />

          <Typography variant="h6" gutterBottom>
            5. Third-Party Sharing
          </Typography>
          <Typography variant="body1" paragraph>
            We do not share, sell, or rent your medical data to third parties. Data may only be shared 
            with your explicit consent or as required by law. Our cloud infrastructure providers are 
            HIPAA-compliant and bound by strict data protection agreements.
          </Typography>
        </CardContent>
      </Card>
    </Box>
  );
};

export default PrivacyPage;