# EmailJS Setup Guide for Contact Form

## Step 1: Create EmailJS Account
1. Go to [https://www.emailjs.com/](https://www.emailjs.com/)
2. Sign up for a free account
3. Verify your email

## Step 2: Set Up Email Service
1. Go to **Email Services** in your dashboard
2. Click **Add New Service**
3. Choose your email provider (Gmail, Outlook, Yahoo, etc.)
4. Connect your email account and give it a name
5. Copy the **Service ID** - you'll need this later

## Step 3: Create Email Template
1. Go to **Email Templates** in your dashboard
2. Click **Create New Template**
3. Set up your template with these variables:
   - **To Email**: `uabhinav450@gmail.com` (your email)
   - **From Name**: `{{from_name}}`
   - **From Email**: `{{from_email}}`
   - **Subject**: `New Contact Form Message from {{from_name}}`
   - **Message/Body**:
     ```
     You have received a new message from your portfolio contact form:

     Name: {{from_name}}
     Email: {{from_email}}

     Message:
     {{message}}

     ---
     This message was sent from your portfolio website.
     ```
4. Save the template and copy the **Template ID**

## Step 4: Get Your Public Key
1. Go to **Account** > **General** in your dashboard
2. Copy your **Public Key**

## Step 5: Update ContactForm.tsx
1. Open `src/components/ContactForm.tsx`
2. Replace the placeholder values:
   ```typescript
   emailjs.init('YOUR_PUBLIC_KEY_HERE')

   // In the onSubmit function:
   const serviceId = 'YOUR_SERVICE_ID_HERE'
   const templateId = 'YOUR_TEMPLATE_ID_HERE'
   ```

## Step 6: Test the Form
1. Run your development server: `npm run dev`
2. Fill out and submit the contact form
3. Check your email for the test message

## Troubleshooting
- **Emails not sending**: Check your EmailJS dashboard for error logs
- **Service quota exceeded**: Free plan allows 200 emails/month
- **Template variables not working**: Make sure variable names match exactly (case-sensitive)

## Security Note
Your public key is safe to use in client-side code. EmailJS handles the sensitive parts server-side.