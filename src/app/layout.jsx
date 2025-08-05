import "./globals.css";
import localFont from "next/font/local";

export const metadata = {
  title: "Tasktrox",
  description: "Tasktrox | Your Daily Tasks Organized Effortlessly",
};

const haffer = localFont({
  src: [
    {
      path: "../assets/fonts/Haffer-TRIAL-Light.woff",
      weight: "300",
      style: "normal",
    },
    {
      path: "../assets/fonts/Haffer-TRIAL-Regular.woff",
      weight: "400",
      style: "normal",
    },
    {
      path: "../assets/fonts/Haffer-TRIAL-Medium.woff",
      weight: "500",
      style: "normal",
    },
    {
      path: "../assets/fonts/Haffer-TRIAL-SemiBold.woff",
      weight: "600",
      style: "normal",
    },
    {
      path: "../assets/fonts/Haffer-TRIAL-Bold.woff",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-haffer",
});

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${haffer.variable} antialiased`}>{children}</body>
    </html>
  );
}
