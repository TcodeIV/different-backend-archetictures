const nodemailer = require("nodemailer");
const IEmailService = require("../../domain/services/IEmailService");

class EmailService extends IEmailService {
  constructor() {
    super();
    this.transporter = nodemailer.createTransporter({
      service: "gmail",
      auth: {
        user: "your-email@gmail.com",
        pass: "your-app-password",
      },
    });
  }

  async sendWelcomeEmail(user) {
    const emailContent = `
            Welcome to our platform!
            
            Thank you for registering with us.
            
            Account Details:
            Email: ${user.email}
            Registration Date: ${user.createdAt.toISOString()}
            Account Status: ${user.status}
            
            You can now log in to your account and start using our services.
            
            Best regards,
            The Team
        `;

    const mailOptions = {
      from: "your-email@gmail.com",
      to: user.email,
      subject: "Welcome to Our Platform!",
      text: emailContent,
    };

    return await this.transporter.sendMail(mailOptions);
  }
}

module.exports = EmailService;
