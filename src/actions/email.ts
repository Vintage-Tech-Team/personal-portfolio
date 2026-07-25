"use server";

import Mailjet from "node-mailjet";

const { MAIL_JET_API_KEY, MAIL_JET_SECRET_KEY } = process.env;
const mailjet = Mailjet.apiConnect(
  MAIL_JET_API_KEY || "",
  MAIL_JET_SECRET_KEY || ""
);

export async function sendEmail(data: {
  name: string;
  email: string;
  phoneNumber: string;
  subject: string;
  message: string;
}) {
  const { name, email, phoneNumber, subject, message } = data;

  try {
    const firstResponse = await mailjet
      .post("send", { version: "v3.1" })
      .request({
        Messages: [
          {
            From: {
              Email: "hammad391200@gmail.com",
              Name: "Hammad ul Hasan",
            },
            To: [
              {
                Email: email,
                Name: name,
              },
            ],
            TemplateID: 6110051,
            TemplateLanguage: true,
            Subject: subject,
            Variables: {
              fullName: name,
              subject: subject,
              message: message,
            },
          },
        ],
      });

    const secondResponse = await mailjet
      .post("send", { version: "v3.1" })
      .request({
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
              fullName: name,
              subject: subject,
              message: message,
              email,
              phoneNumber,
            },
          },
        ],
      });

    return { firstResponse, secondResponse };
  } catch (error: any) {
    console.log("🚀 ~ error:", error);
    throw new Error(
      `Status Code: "${error.statusCode || 500}" Message: "${error.message}"`
    );
  }
}
