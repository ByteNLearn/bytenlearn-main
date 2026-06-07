import nodemailer from "nodemailer";

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, message: 'Method Not Allowed' });
  }

  const { formType, ...data } = req.body;
  const smtpEmail = process.env.SMTP_EMAIL;
  const smtpPassword = process.env.SMTP_PASSWORD;

  if (!smtpEmail || !smtpPassword) {
    console.warn(`\n[WARNING] SMTP_EMAIL or SMTP_PASSWORD is not defined in environment variables.`);
    return res.status(500).json({ 
      success: false, 
      message: 'SMTP credentials not configured on server.' 
    });
  }

  try {
    const emailSubject = `ByteNLearn - New ${formType || 'Form'} Submission`;
    let emailBody = `New submission from ByteNLearn website:\n\n`;
    
    if (formType === 'Internship') {
      emailBody += `Candidate Name: ${data.name || ''}\n`;
      emailBody += `Email Address: ${data.email || ''}\n`;
      emailBody += `College/University: ${data.college || ''}\n`;
      emailBody += `GitHub Profile: ${data.github || ''}\n`;
      emailBody += `GDrive Resume Link: ${data.resume || ''}\n`;
      emailBody += `Selected Domain: ${data.service || ''}\n`;
      emailBody += `Candidate Background:\n${data.background || ''}\n`;
    } else {
      emailBody += `Contact Name: ${data.name || ''}\n`;
      emailBody += `Email Address: ${data.email || ''}\n`;
      emailBody += `Service Requested: ${data.service || ''}\n`;
      emailBody += `Estimated Budget: ${data.budget || ''}\n`;
      emailBody += `Project Details:\n${data.message || ''}\n`;
    }

    // Configure transporter
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: smtpEmail,
        pass: smtpPassword
      }
    });

    // Send mail
    const info = await transporter.sendMail({
      from: `"ByteNLearn Web System" <${smtpEmail}>`,
      to: 'bytenlearn@gmail.com', // recipient
      subject: emailSubject,
      text: emailBody,
      replyTo: data.email || undefined
    });

    console.log('Email sent successfully:', info.messageId);

    return res.status(200).json({ success: true, message: 'Email sent successfully!' });
  } catch (error) {
    console.error('SMTP Form submission backend error:', error);
    return res.status(500).json({ success: false, message: error.message || 'Internal Server Error' });
  }
}
