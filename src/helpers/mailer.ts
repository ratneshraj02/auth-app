import nodemailer from 'nodemailer';
import bcrypt from 'bcryptjs';
import User from '@/models/user.model';

type SendMailArgs = {
	email: string;
	emailType: 'VERIFY' | 'RESET';
	userId: string;
};

export const sendMail = async ({ email, emailType, userId }: SendMailArgs) => {
	const hashedToken = await bcrypt.hash(userId.toString(), 10);
	const expiry = new Date(Date.now() + 60 * 60 * 1000); // 1 hour

	if (emailType === 'VERIFY') {
		await User.findByIdAndUpdate(userId, {
			verifyToken: hashedToken,
			verifyTokenExpiry: expiry,
		});
	} else {
		await User.findByIdAndUpdate(userId, {
			forgotPasswordToken: hashedToken,
			forgotPasswordTokenExpiry: expiry,
		});
	}

	const transport = nodemailer.createTransport({
		host: process.env.MAIL_HOST,
		port: Number(process.env.MAIL_PORT) || 587,
		auth: {
			user: process.env.MAIL_AUTH_USER,
			pass: process.env.MAIL_AUTH_PASS,
		},
	});

	const action = emailType === 'VERIFY' ? 'verify your email' : 'reset your password';
	const path = emailType === 'VERIFY' ? 'verifyemail' : 'resetpassword';
	const link = `${process.env.DOMAIN}/${path}?token=${encodeURIComponent(hashedToken)}`;

	const mailOptions = {
		from: process.env.USER_EMAIL,
		to: email,
		subject: emailType === 'VERIFY' ? 'Verify your email' : 'Reset your password',
		html: `
      <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #1f2937;">
        <h2 style="margin-bottom: 8px;">${emailType === 'VERIFY' ? 'Confirm your email' : 'Reset your password'}</h2>
        <p>Click the button below to ${action}. This link expires in 1 hour.</p>
        <p style="margin: 24px 0;">
          <a href="${link}" style="background:#c96a2b;color:#ffffff;padding:12px 20px;border-radius:8px;text-decoration:none;display:inline-block;">
            ${emailType === 'VERIFY' ? 'Verify email' : 'Reset password'}
          </a>
        </p>
        <p>If the button doesn't work, copy and paste this link into your browser:</p>
        <p><a href="${link}">${link}</a></p>
      </div>
    `,
	};

	return transport.sendMail(mailOptions);
};
