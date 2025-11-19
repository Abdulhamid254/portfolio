import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sanity Studio",
  description: "Manage your Sanity content",
};

function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

export default Layout;
