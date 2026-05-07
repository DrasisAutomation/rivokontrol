const express = require('express');
const nodemailer = require('nodemailer');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, '..'))); // Serve static files (HTML, CSS, JS) from parent directory

// Hardcoded Credentials as requested
const EMAIL_USER = 'drasisautomationsales@gmail.com';
const EMAIL_PASS = 'tywr ptpb yjqf qckc';

// Create Nodemailer Transporter
const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: EMAIL_USER,
        pass: EMAIL_PASS
    }
});

// API Endpoint to handle contact form submission
app.post('/api/contact', async (req, res) => {
    try {
        const { name, company, email, phone, product, message } = req.body;

        if (!name || !email || !message) {
            return res.status(400).json({ success: false, error: 'Name, email, and message are required fields.' });
        }

        const mailOptions = {
            from: `"${name}" <${EMAIL_USER}>`, // Send via authenticated email to avoid spam blocks
            replyTo: email,
            to: EMAIL_USER, // Send to the same email
            subject: `New Inquiry from ${name} - Rivokontrol Website`,
            html: `
                <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #eaeaea; border-top: 4px solid #e60000;">
                    <h2>New Website Inquiry</h2>
                    <table style="width: 100%; margin-bottom: 20px; border-collapse: collapse;">
                        <tr><td style="padding: 8px 0; border-bottom: 1px solid #eaeaea;"><strong>Name:</strong></td><td style="padding: 8px 0; border-bottom: 1px solid #eaeaea;">${name}</td></tr>
                        <tr><td style="padding: 8px 0; border-bottom: 1px solid #eaeaea;"><strong>Company:</strong></td><td style="padding: 8px 0; border-bottom: 1px solid #eaeaea;">${company || 'N/A'}</td></tr>
                        <tr><td style="padding: 8px 0; border-bottom: 1px solid #eaeaea;"><strong>Email:</strong></td><td style="padding: 8px 0; border-bottom: 1px solid #eaeaea;">${email}</td></tr>
                        <tr><td style="padding: 8px 0; border-bottom: 1px solid #eaeaea;"><strong>Phone:</strong></td><td style="padding: 8px 0; border-bottom: 1px solid #eaeaea;">${phone || 'N/A'}</td></tr>
                        <tr><td style="padding: 8px 0; border-bottom: 1px solid #eaeaea;"><strong>Interest:</strong></td><td style="padding: 8px 0; border-bottom: 1px solid #eaeaea;">${product}</td></tr>
                    </table>
                    <h3>Message:</h3>
                    <p style="background-color: #f8f8f8; padding: 15px; border-left: 3px solid #e60000; white-space: pre-wrap;">${message}</p>
                </div>
            `
        };

        // Send email
        await transporter.sendMail(mailOptions);
        
        res.status(200).json({ success: true, message: 'Message sent successfully.' });
    } catch (error) {
        console.error('Error sending email:', error);
        res.status(500).json({ success: false, error: 'Failed to send message.' });
    }
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
