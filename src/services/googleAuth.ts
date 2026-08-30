import { google } from "googleapis";

const SCOPES = [
  "https://www.googleapis.com/auth/calendar",
];

export async function googleAuth() {

  const auth = new google.auth.OAuth2(
    process.env.GOOGLE_CLIENT_ID,
    process.env.GOOGLE_CLIENT_SECRET
  );

  auth.setCredentials({
    refresh_token: process.env.GOOGLE_REFRESH_TOKEN,
  });

  return auth;
}

