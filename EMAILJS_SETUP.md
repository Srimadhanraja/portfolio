# EmailJS Setup Guide

To enable direct email sending from your contact form, follow these steps:

## 1. Create an EmailJS Account

1. Go to [https://www.emailjs.com/](https://www.emailjs.com/)
2. Sign up for a free account (allows 200 emails/month)

## 2. Set Up Email Service

1. After logging in, go to **Email Services**
2. Click **Add New Service**
3. Choose **Gmail** (or your preferred email provider)
4. Connect your Gmail account (srimadhanraja2208@gmail.com)
5. Copy the **Service ID** (e.g., `service_abc1234`)

## 3. Create Email Template

1. Go to **Email Templates**
2. Click **Create New Template**
3. Set up your template with these variables:
   ```
   Subject: New Contact from {{from_name}}
   
   From: {{from_name}}
   Email: {{from_email}}
   
   Message:
   {{message}}
   ```
4. Copy the **Template ID** (e.g., `template_xyz5678`)

## 4. Get Your Public Key

1. Go to **Account** → **General**
2. Find your **Public Key** (e.g., `AbCdEfGhIjKlMnOp`)

## 5. Update the Contact.tsx File

Open `src/pages/Contact.tsx` and replace these values (around line 20-22):

```typescript
const serviceId = 'service_your_id'; // Replace with your Service ID
const templateId = 'template_your_id'; // Replace with your Template ID
const publicKey = 'your_public_key'; // Replace with your Public Key
```

With your actual values:

```typescript
const serviceId = 'service_abc1234'; // Your actual Service ID
const templateId = 'template_xyz5678'; // Your actual Template ID
const publicKey = 'AbCdEfGhIjKlMnOp'; // Your actual Public Key
```

## 6. Test Your Contact Form

1. Run your development server: `npm run dev`
2. Navigate to the Contact page
3. Fill out the form and send a test message
4. Check your email (srimadhanraja2208@gmail.com) for the message

## Important Notes

- The free plan allows 200 emails per month
- Emails are sent instantly without page reload
- The form shows loading state while sending
- Error messages display if sending fails
- All form validation is handled automatically

## Troubleshooting

If emails aren't sending:
1. Double-check all IDs match exactly (no extra spaces)
2. Verify your Gmail account is properly connected in EmailJS
3. Check browser console for error messages
4. Ensure you're not over the monthly limit

## Alternative Solution

If you prefer not to use EmailJS, you can revert to the mailto link approach or set up a backend server with Nodemailer.
