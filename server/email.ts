import { MailService } from '@sendgrid/mail';

if (!process.env.SENDGRID_API_KEY) {
  throw new Error("SENDGRID_API_KEY environment variable must be set");
}

const mailService = new MailService();
mailService.setApiKey(process.env.SENDGRID_API_KEY);

interface ContactFormData {
  firstName: string;
  lastName: string;
  email: string;
  note: string;
}

export async function sendContactEmail(formData: ContactFormData): Promise<boolean> {
  try {
    await mailService.send({
      to: 'sfoux@cobblefox.co.uk',
      from: 'noreply@cobblefox.co.uk', // This should be a verified sender in SendGrid
      subject: `New Contact Form Submission from ${formData.firstName} ${formData.lastName}`,
      html: `
        <h2>New Contact Form Submission</h2>
        <p><strong>Name:</strong> ${formData.firstName} ${formData.lastName}</p>
        <p><strong>Email:</strong> ${formData.email}</p>
        <p><strong>Note:</strong></p>
        <p>${formData.note}</p>
        <hr>
        <p><small>This email was sent from the Cobblefox website contact form.</small></p>
      `,
      text: `
        New Contact Form Submission
        
        Name: ${formData.firstName} ${formData.lastName}
        Email: ${formData.email}
        Note: ${formData.note}
        
        This email was sent from the Cobblefox website contact form.
      `
    });
    return true;
  } catch (error) {
    console.error('SendGrid email error:', error);
    return false;
  }
}