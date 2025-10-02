using System.Net;
using System.Net.Mail;

namespace Backend.Mail
{
    public interface IEmailSender
    {
        Task SendEmailAsync(string toEmail, string subject, string body);
        Task SendVerificationEmailAsync(string toEmail, string verificationLink); // Add this method
    }

    public class EmailSender : IEmailSender
    {
        private readonly string _smtpHost;
        private readonly int _smtpPort;
        private readonly string _smtpUsername;
        private readonly string _smtpPassword;
        private readonly string _fromEmail;
        private readonly string _emailTemplatePath;

        public EmailSender(IConfiguration configuration)
        {
            // Retrieve configuration values from appsettings.json
            _smtpHost = configuration["EmailSettings:SmtpHost"] ?? throw new ArgumentNullException("SmtpHost is missing in configuration");
            _smtpPort = int.TryParse(configuration["EmailSettings:SmtpPort"], out int port) ? port : throw new ArgumentException("SmtpPort is invalid or missing");
            _smtpUsername = configuration["EmailSettings:SmtpUsername"] ?? throw new ArgumentNullException("SmtpUsername is missing in configuration");
            _smtpPassword = configuration["EmailSettings:SmtpPassword"] ?? throw new ArgumentNullException("SmtpPassword is missing in configuration");
            _fromEmail = configuration["EmailSettings:FromEmail"] ?? throw new ArgumentNullException("FromEmail is missing in configuration");

            // Set the path to the HTML email template
            _emailTemplatePath = Path.Combine(Directory.GetCurrentDirectory(), "Mail", "VerificationEmailTemplate.html");
        }

        public async Task SendVerificationEmailAsync(string toEmail, string verificationLink)
        {
            string subject = "Please Verify Your Email Address";
            string body = await GetEmailBodyAsync(verificationLink);

            await SendEmailAsync(toEmail, subject, body);
        }

        public async Task SendEmailAsync(string toEmail, string subject, string body)
        {
            try
            {
                using (var mail = new MailMessage())
                {
                    mail.From = new MailAddress(_fromEmail);
                    mail.To.Add(toEmail);
                    mail.Subject = subject;
                    mail.Body = body;
                    mail.IsBodyHtml = true;

                    using (var smtpClient = new SmtpClient(_smtpHost, _smtpPort))
                    {
                        smtpClient.Credentials = new NetworkCredential(_smtpUsername, _smtpPassword);
                        smtpClient.EnableSsl = true;
                        await smtpClient.SendMailAsync(mail);
                    }
                }
            }
            catch (Exception ex)
            {
                // Handle exceptions as needed
                throw new InvalidOperationException("Error sending email.", ex);
            }
        }

        private async Task<string> GetEmailBodyAsync(string verificationLink)
        {
            // Read the HTML template from the file
            string bodyTemplate = await File.ReadAllTextAsync(_emailTemplatePath);

            // Replace placeholders in the template with actual values
            bodyTemplate = bodyTemplate.Replace("{{verificationLink}}", verificationLink);
            bodyTemplate = bodyTemplate.Replace("{{currentYear}}", DateTime.Now.Year.ToString());

            return bodyTemplate;
        }
    }
}
