import { MailerService } from "@nestjs-modules/mailer";
import { Injectable } from "@nestjs/common";

@Injectable()
export class EmailService {
	constructor(private readonly mailerService: MailerService) {}

	sendEmail(email: string, code: number) {
		return this.mailerService.sendMail({
			to: email,
			subject: "Tasdiqlash kodi:",
			text: `Tasdiqlash kodi: ${code}`,
            template:"index",
            context:{
                code
            }
		});
	}
} 