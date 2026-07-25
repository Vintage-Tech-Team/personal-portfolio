import { NextRequest, NextResponse } from "next/server";

import Mailjet from "node-mailjet";
import {
  contactFormSchema,
  validateContactForm,
} from "@/lib/spam-detection";

export async function POST(request: NextRequest) {
  const body = await request.json();

  // Validate input schema
  const parseResult = contactFormSchema.safeParse(body);
  if (!parseResult.success) {
    return NextResponse.json(
      { error: "Invalid form data" },
      { status: 400 }
    );
  }

  const { fullName, email, phone, subject, message, honeypot } = parseResult.data;

  // Check for spam
  const spamCheck = validateContactForm({
    fullName,
    email,
    phone,
    subject,
    message,
    honeypot,
  });

  if (spamCheck.isSpam) {
    // Return success to not reveal spam detection to bots
    // but don't actually send the email
    return NextResponse.json(
      { message: "Email sent Successfully" },
      { status: 200 }
    );
  }

  const { MAIL_JET_API_KEY, MAIL_JET_SECRET_KEY } = process.env;
  const mailjet = Mailjet.apiConnect(
    MAIL_JET_API_KEY || "",
    MAIL_JET_SECRET_KEY || ""
  );

  try {
    await mailjet.post("send", { version: "v3.1" }).request({
      Messages: [
        {
          From: {
            Email: "hammad391200@gmail.com",
            Name: "Hammad ul Hasan",
          },
          To: [
            {
              Email: email,
              Name: fullName,
            },
          ],
          TemplateID: 6110051,
          TemplateLanguage: true,
          Subject: subject,
          Variables: {
            fullName,
            subject: subject,
            message: message,
            email,
            phoneNumber: phone,
          },
        },
      ],
    });

    await mailjet.post("send", { version: "v3.1" }).request({
      Messages: [
        {
          From: {
            Email: "hammad391200@gmail.com",
            Name: "Portfolio",
          },
          To: [
            {
              Email: "hammad391200@gmail.com",
              Name: "Hammad ul Hasan",
            },
          ],
          TemplateID: 6114611,
          TemplateLanguage: true,
          Subject: subject,
          Variables: {
            fullName,
            subject: subject,
            message: message,
            email,
            phoneNumber: phone,
          },
        },
      ],
    });

    return new NextResponse(
      JSON.stringify({ message: "Email sent Successfully" }),
      {
        status: 200,
        statusText: "OK",
      }
    );
  } catch (error: any) {
    return new NextResponse(
      JSON.stringify({
        error: `Status Code: "${error.statusCode || 500}" Message: "${
          error.message
        }"`,
      }),
      {
        status: 500,
        statusText: "Error",
      }
    );
  }
}
