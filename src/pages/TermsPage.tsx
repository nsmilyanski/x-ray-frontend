import React from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Divider,
} from '@mui/material';

const TermsPage: React.FC = () => {
  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Terms of Service
      </Typography>

      <Card>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            1. Acceptance of Terms
          </Typography>
          <Typography variant="body1" paragraph>
            By accessing and using the MedImage AI platform, you accept and agree to be bound by the terms 
            and provision of this agreement. These terms constitute a legal agreement between you and 
            MedImage AI Inc.
          </Typography>

          <Divider sx={{ my: 3 }} />

          <Typography variant="h6" gutterBottom>
            2. Medical Disclaimer
          </Typography>
          <Typography variant="body1" paragraph>
            The MedImage AI platform is intended to assist healthcare professionals in medical image 
            analysis. This service is not intended to replace professional medical judgment, diagnosis, 
            or treatment. All AI-generated results must be reviewed and validated by qualified medical 
            personnel before being used for patient care decisions.
          </Typography>

          <Divider sx={{ my: 3 }} />

          <Typography variant="h6" gutterBottom>
            3. HIPAA Compliance
          </Typography>
          <Typography variant="body1" paragraph>
            We are committed to maintaining the privacy and security of protected health information (PHI) 
            in accordance with HIPAA regulations. All data transmission and storage employ industry-standard 
            encryption and security measures.
          </Typography>

          <Divider sx={{ my: 3 }} />

          <Typography variant="h6" gutterBottom>
            4. Data Usage and Privacy
          </Typography>
          <Typography variant="body1" paragraph>
            Medical images and associated data uploaded to our platform are used solely for the purpose 
            of AI analysis and are not shared with third parties without explicit consent. De-identified 
            data may be used to improve our AI models with appropriate institutional agreements.
          </Typography>

          <Divider sx={{ my: 3 }} />

          <Typography variant="h6" gutterBottom>
            5. Limitation of Liability
          </Typography>
          <Typography variant="body1" paragraph>
            MedImage AI Inc. shall not be liable for any direct, indirect, incidental, special, or 
            consequential damages resulting from the use or inability to use the service, even if 
            we have been advised of the possibility of such damages.
          </Typography>
        </CardContent>
      </Card>
    </Box>
  );
};

export default TermsPage;