const nodemailer = require("nodemailer");
const IEmailService = require("../interfaces/IEmailService");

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

  async sendWelcomeEmail(email, registrationDate) {
    const emailContent = `
            Welcome to our platform!
            
            Thank you for registering with us.
            
            Account Details:
            Email: ${email}
            Registration Date: ${registrationDate}
            Account Status: Active
            
            You can now log in to your account and start using our services.
            
            Best regards,
            The Team
        `;

    const mailOptions = {
      from: "your-email@gmail.com",
      to: email,
      subject: "Welcome to Our Platform!",
      text: emailContent,
    };

    return await this.transporter.sendMail(mailOptions);
  }
}

module.exports = EmailService;
