import React, { useState } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  TextField,
  Button,
  Avatar,
  Tabs,
  Tab,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Switch,
  FormControlLabel,
  Divider,
  Alert,
  Paper,
  Chip,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from '@mui/material';
import {
  Person,
  Settings,
  Security,
  Notifications,
  History,
  Save,
  Edit,
  Visibility,
  VisibilityOff,
  Badge,
} from '@mui/icons-material';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function TabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`profile-tabpanel-${index}`}
      aria-labelledby={`profile-tab-${index}`}
      {...other}
    >
      {value === index && <Box>{children}</Box>}
    </div>
  );
}

const ProfilePage: React.FC = () => {
  const { user } = useAuth();
  const { mode, toggleMode } = useTheme();
  const [activeTab, setActiveTab] = useState(0);
  const [isEditing, setIsEditing] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const [profileData, setProfileData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    role: user?.role || 'doctor',
    phone: '+1 (555) 123-4567',
    organization: 'General Hospital',
    department: 'Radiology',
    licenseNumber: 'MD123456',
    specialization: 'Diagnostic Radiology',
  });

  const [notifications, setNotifications] = useState({
    emailNotifications: true,
    smsNotifications: false,
    analysisComplete: true,
    systemUpdates: true,
    securityAlerts: true,
    weeklyReports: false,
  });

  const [securitySettings, setSecuritySettings] = useState({
    twoFactorAuth: false,
    sessionTimeout: '30',
    autoLogout: true,
    loginAlerts: true,
  });

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setActiveTab(newValue);
  };

  const handleProfileChange = (field: string) => (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setProfileData(prev => ({
      ...prev,
      [field]: event.target.value,
    }));
  };

  const handleNotificationChange = (setting: string) => (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setNotifications(prev => ({
      ...prev,
      [setting]: event.target.checked,
    }));
  };

  const handleSecurityChange = (setting: string) => (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setSecuritySettings(prev => ({
      ...prev,
      [setting]: event.target.checked,
    }));
  };

  const handleSave = async () => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      setSaveSuccess(true);
      setIsEditing(false);
      setTimeout(() => setSaveSuccess(false), 3000);
    } catch (error) {
      console.error('Save error:', error);
    }
  };

  const recentActivity = [
    {
      date: '2024-01-15',
      action: 'Analyzed chest X-ray',
      details: 'patient_001_chest.png - Normal (89% confidence)',
    },
    {
      date: '2024-01-15',
      action: 'Updated profile settings',
      details: 'Modified notification preferences',
    },
    {
      date: '2024-01-14',
      action: 'Analyzed brain MRI',
      details: 'patient_002_brain.png - Tumor detected (78% confidence)',
    },
    {
      date: '2024-01-14',
      action: 'Downloaded analysis report',
      details: 'Report_20240114_batch.pdf',
    },
    {
      date: '2024-01-13',
      action: 'Login from new device',
      details: 'Chrome on Windows 11',
    },
  ];

  const roleLabels = {
    doctor: 'Doctor',
    radiologist: 'Radiologist',
    technician: 'Technician',
    admin: 'Administrator',
  };

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Profile & Settings
      </Typography>

      {saveSuccess && (
        <Alert severity="success" sx={{ mb: 3 }}>
          Settings saved successfully!
        </Alert>
      )}

      <Grid container spacing={3}>
        {/* Profile Summary */}
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent sx={{ textAlign: 'center' }}>
              <Avatar
                sx={{
                  width: 100,
                  height: 100,
                  mx: 'auto',
                  mb: 2,
                  fontSize: '2.5rem',
                  bgcolor: 'primary.main',
                }}
              >
                {user?.name?.charAt(0)?.toUpperCase()}
              </Avatar>
              
              <Typography variant="h5" gutterBottom>
                {user?.name}
              </Typography>
              
              <Chip 
                label={roleLabels[user?.role as keyof typeof roleLabels] || user?.role}
                color="primary"
                variant="outlined"
                sx={{ mb: 2 }}
              />
              
              <Typography variant="body2" color="text.secondary" paragraph>
                {profileData.organization} - {profileData.department}
              </Typography>
              
              <Typography variant="body2" color="text.secondary">
                Member since {new Date(user?.createdAt || '').toLocaleDateString()}
              </Typography>

              <Button
                variant="outlined"
                startIcon={<Edit />}
                onClick={() => setIsEditing(!isEditing)}
                sx={{ mt: 2 }}
                fullWidth
              >
                {isEditing ? 'Cancel Edit' : 'Edit Profile'}
              </Button>
            </CardContent>
          </Card>

          {/* Quick Stats */}
          <Card sx={{ mt: 3 }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Usage Statistics
              </Typography>
              
              <Grid container spacing={2}>
                <Grid item xs={6}>
                  <Paper sx={{ p: 2, textAlign: 'center' }}>
                    <Typography variant="h4" color="primary">47</Typography>
                    <Typography variant="caption">Analyses</Typography>
                  </Paper>
                </Grid>
                <Grid item xs={6}>
                  <Paper sx={{ p: 2, textAlign: 'center' }}>
                    <Typography variant="h4" color="success.main">92%</Typography>
                    <Typography variant="caption">Accuracy</Typography>
                  </Paper>
                </Grid>
                <Grid item xs={6}>
                  <Paper sx={{ p: 2, textAlign: 'center' }}>
                    <Typography variant="h4" color="info.main">15</Typography>
                    <Typography variant="caption">This Week</Typography>
                  </Paper>
                </Grid>
                <Grid item xs={6}>
                  <Paper sx={{ p: 2, textAlign: 'center' }}>
                    <Typography variant="h4" color="secondary.main">2.3s</Typography>
                    <Typography variant="caption">Avg Time</Typography>
                  </Paper>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>

        {/* Settings Tabs */}
        <Grid item xs={12} md={8}>
          <Card>
            <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
              <Tabs value={activeTab} onChange={handleTabChange} variant="scrollable">
                <Tab icon={<Person />} label="Profile" />
                <Tab icon={<Settings />} label="Preferences" />
                <Tab icon={<Notifications />} label="Notifications" />
                <Tab icon={<Security />} label="Security" />
                <Tab icon={<History />} label="Activity" />
              </Tabs>
            </Box>

            {/* Profile Tab */}
            <TabPanel value={activeTab} index={0}>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Profile Information
                </Typography>
                
                <Grid container spacing={2}>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Full Name"
                      value={profileData.name}
                      onChange={handleProfileChange('name')}
                      disabled={!isEditing}
                    />
                  </Grid>
                  
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Email"
                      value={profileData.email}
                      onChange={handleProfileChange('email')}
                      disabled={!isEditing}
                    />
                  </Grid>
                  
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Phone"
                      value={profileData.phone}
                      onChange={handleProfileChange('phone')}
                      disabled={!isEditing}
                    />
                  </Grid>
                  
                  <Grid item xs={12} sm={6}>
                    <FormControl fullWidth disabled={!isEditing}>
                      <InputLabel>Role</InputLabel>
                      <Select
                        value={profileData.role}
                        label="Role"
                        onChange={(e) => setProfileData(prev => ({ ...prev, role: e.target.value as 'doctor' | 'radiologist' | 'technician' | 'admin' }))}
                      >
                        <MenuItem value="doctor">Doctor</MenuItem>
                        <MenuItem value="radiologist">Radiologist</MenuItem>
                        <MenuItem value="technician">Technician</MenuItem>
                        <MenuItem value="admin">Administrator</MenuItem>
                      </Select>
                    </FormControl>
                  </Grid>
                  
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Organization"
                      value={profileData.organization}
                      onChange={handleProfileChange('organization')}
                      disabled={!isEditing}
                    />
                  </Grid>
                  
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Department"
                      value={profileData.department}
                      onChange={handleProfileChange('department')}
                      disabled={!isEditing}
                    />
                  </Grid>
                  
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="License Number"
                      value={profileData.licenseNumber}
                      onChange={handleProfileChange('licenseNumber')}
                      disabled={!isEditing}
                    />
                  </Grid>
                  
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Specialization"
                      value={profileData.specialization}
                      onChange={handleProfileChange('specialization')}
                      disabled={!isEditing}
                    />
                  </Grid>
                </Grid>

                {isEditing && (
                  <Button
                    variant="contained"
                    startIcon={<Save />}
                    onClick={handleSave}
                    sx={{ mt: 3 }}
                  >
                    Save Changes
                  </Button>
                )}
              </CardContent>
            </TabPanel>

            {/* Preferences Tab */}
            <TabPanel value={activeTab} index={1}>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Application Preferences
                </Typography>
                
                <List>
                  <ListItem>
                    <ListItemIcon>
                      {mode === 'dark' ? <Visibility /> : <VisibilityOff />}
                    </ListItemIcon>
                    <ListItemText
                      primary="Dark Mode"
                      secondary="Use dark theme for better visibility in low light"
                    />
                    <Switch
                      checked={mode === 'dark'}
                      onChange={toggleMode}
                    />
                  </ListItem>
                  
                  <Divider />
                  
                  <ListItem>
                    <ListItemText
                      primary="Default Analysis View"
                      secondary="Choose how analysis results are displayed"
                    />
                    <FormControl size="small" sx={{ minWidth: 120 }}>
                      <Select value="grid" defaultValue="grid">
                        <MenuItem value="grid">Grid View</MenuItem>
                        <MenuItem value="list">List View</MenuItem>
                      </Select>
                    </FormControl>
                  </ListItem>
                  
                  <Divider />
                  
                  <ListItem>
                    <ListItemText
                      primary="Language"
                      secondary="Interface language"
                    />
                    <FormControl size="small" sx={{ minWidth: 120 }}>
                      <Select value="en" defaultValue="en">
                        <MenuItem value="en">English</MenuItem>
                        <MenuItem value="es">Spanish</MenuItem>
                        <MenuItem value="fr">French</MenuItem>
                      </Select>
                    </FormControl>
                  </ListItem>
                  
                  <Divider />
                  
                  <ListItem>
                    <ListItemText
                      primary="Timezone"
                      secondary="Display times in your local timezone"
                    />
                    <FormControl size="small" sx={{ minWidth: 160 }}>
                      <Select value="EST" defaultValue="EST">
                        <MenuItem value="EST">Eastern (EST)</MenuItem>
                        <MenuItem value="PST">Pacific (PST)</MenuItem>
                        <MenuItem value="UTC">UTC</MenuItem>
                      </Select>
                    </FormControl>
                  </ListItem>
                </List>
              </CardContent>
            </TabPanel>

            {/* Notifications Tab */}
            <TabPanel value={activeTab} index={2}>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Notification Settings
                </Typography>
                
                <List>
                  <ListItem>
                    <ListItemText
                      primary="Email Notifications"
                      secondary="Receive notifications via email"
                    />
                    <Switch
                      checked={notifications.emailNotifications}
                      onChange={handleNotificationChange('emailNotifications')}
                    />
                  </ListItem>
                  
                  <ListItem>
                    <ListItemText
                      primary="SMS Notifications"
                      secondary="Receive critical alerts via SMS"
                    />
                    <Switch
                      checked={notifications.smsNotifications}
                      onChange={handleNotificationChange('smsNotifications')}
                    />
                  </ListItem>
                  
                  <Divider />
                  
                  <ListItem>
                    <ListItemText
                      primary="Analysis Complete"
                      secondary="Notify when image analysis is finished"
                    />
                    <Switch
                      checked={notifications.analysisComplete}
                      onChange={handleNotificationChange('analysisComplete')}
                    />
                  </ListItem>
                  
                  <ListItem>
                    <ListItemText
                      primary="System Updates"
                      secondary="Information about platform updates and maintenance"
                    />
                    <Switch
                      checked={notifications.systemUpdates}
                      onChange={handleNotificationChange('systemUpdates')}
                    />
                  </ListItem>
                  
                  <ListItem>
                    <ListItemText
                      primary="Security Alerts"
                      secondary="Important security and login notifications"
                    />
                    <Switch
                      checked={notifications.securityAlerts}
                      onChange={handleNotificationChange('securityAlerts')}
                    />
                  </ListItem>
                  
                  <ListItem>
                    <ListItemText
                      primary="Weekly Reports"
                      secondary="Weekly summary of your analysis activity"
                    />
                    <Switch
                      checked={notifications.weeklyReports}
                      onChange={handleNotificationChange('weeklyReports')}
                    />
                  </ListItem>
                </List>
              </CardContent>
            </TabPanel>

            {/* Security Tab */}
            <TabPanel value={activeTab} index={3}>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Security Settings
                </Typography>
                
                <List>
                  <ListItem>
                    <ListItemText
                      primary="Two-Factor Authentication"
                      secondary="Add an extra layer of security to your account"
                    />
                    <Switch
                      checked={securitySettings.twoFactorAuth}
                      onChange={handleSecurityChange('twoFactorAuth')}
                    />
                  </ListItem>
                  
                  <ListItem>
                    <ListItemText
                      primary="Auto Logout"
                      secondary="Automatically log out after period of inactivity"
                    />
                    <Switch
                      checked={securitySettings.autoLogout}
                      onChange={handleSecurityChange('autoLogout')}
                    />
                  </ListItem>
                  
                  <ListItem>
                    <ListItemText
                      primary="Login Alerts"
                      secondary="Get notified of new device logins"
                    />
                    <Switch
                      checked={securitySettings.loginAlerts}
                      onChange={handleSecurityChange('loginAlerts')}
                    />
                  </ListItem>
                  
                  <Divider />
                  
                  <ListItem>
                    <ListItemText
                      primary="Session Timeout"
                      secondary="Time before automatic logout (minutes)"
                    />
                    <FormControl size="small" sx={{ minWidth: 100 }}>
                      <Select
                        value={securitySettings.sessionTimeout}
                        onChange={(e) => setSecuritySettings(prev => ({ ...prev, sessionTimeout: e.target.value }))}
                      >
                        <MenuItem value="15">15 min</MenuItem>
                        <MenuItem value="30">30 min</MenuItem>
                        <MenuItem value="60">1 hour</MenuItem>
                        <MenuItem value="120">2 hours</MenuItem>
                      </Select>
                    </FormControl>
                  </ListItem>
                </List>

                <Divider sx={{ my: 2 }} />

                <Typography variant="subtitle1" gutterBottom>
                  Password Security
                </Typography>
                <Button variant="outlined" sx={{ mb: 2 }}>
                  Change Password
                </Button>
                
                <Typography variant="subtitle1" gutterBottom>
                  Active Sessions
                </Typography>
                <Paper sx={{ p: 2 }}>
                  <Typography variant="body2" gutterBottom>
                    Current session - Chrome on Windows 11
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    IP: 192.168.1.100 - Last active: 2 minutes ago
                  </Typography>
                </Paper>
              </CardContent>
            </TabPanel>

            {/* Activity Tab */}
            <TabPanel value={activeTab} index={4}>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Recent Activity
                </Typography>
                
                <List>
                  {recentActivity.map((activity, index) => (
                    <React.Fragment key={index}>
                      <ListItem alignItems="flex-start">
                        <ListItemIcon>
                          <Badge color="primary" />
                        </ListItemIcon>
                        <ListItemText
                          primary={activity.action}
                          secondary={
                            <Box>
                              <Typography variant="body2" color="text.secondary">
                                {activity.details}
                              </Typography>
                              <Typography variant="caption" color="text.secondary">
                                {new Date(activity.date).toLocaleDateString()}
                              </Typography>
                            </Box>
                          }
                        />
                      </ListItem>
                      {index < recentActivity.length - 1 && <Divider />}
                    </React.Fragment>
                  ))}
                </List>
                
                <Button variant="outlined" fullWidth sx={{ mt: 2 }}>
                  View Full Activity Log
                </Button>
              </CardContent>
            </TabPanel>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default ProfilePage;