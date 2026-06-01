const SibApiV3Sdk = require('@sendinblue/client');

const client = new SibApiV3Sdk.TransactionalEmailsApi();
client.setApiKey(
  SibApiV3Sdk.TransactionalEmailsApiApiKeys.apiKey,
  process.env.BREVO_API_KEY
);
async function mailSender(to, subject, htmlContent) {
  try {
    await client.sendTransacEmail({
      sender: { email: process.env.EMAIL_USER },
      to: [{ email: to }],
      subject,
      htmlContent,
    });
    console.log("Email sent to:", to);
  } catch (err) {
    console.error("Email error:", err.message);
  }
}

module.exports = mailSender;