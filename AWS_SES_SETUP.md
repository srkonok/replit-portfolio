# AWS SES Email Setup Instructions

## Current Status
The contact form is set up and working, but currently logs messages to the console instead of sending emails because valid AWS SES credentials are not configured.

## To Enable Email Sending

### 1. Set up AWS SES
1. Go to AWS Console → Simple Email Service (SES)
2. Verify your email address (srkonok20@gmail.com)
3. Request production access if needed
4. Go to SMTP Settings and create SMTP credentials

### 2. Update Environment Variables
Replace the current placeholder values in `.env` with your actual AWS SES SMTP credentials:

```env
AWS_SMTP_USERNAME=your_actual_smtp_username_here
AWS_SMTP_PASSWORD=your_actual_smtp_password_here
FROM_EMAIL=srkonok20@gmail.com
TO_EMAIL=srkonok20@gmail.com
```

### 3. Current Behavior
- Contact form accepts submissions
- Validates all fields and email format
- Logs messages to server console for development
- Returns success response to user
- When valid credentials are added, emails will be sent automatically

### 4. Testing
You can test the contact form by:
1. Filling out the form on the website
2. Checking the server logs for the message content
3. Once AWS credentials are configured, emails will be sent to srkonok20@gmail.com