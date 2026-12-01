import "./globals.css";
import site from "@/data/site.json";

export const metadata = {
  title: site.meta.title,
  description: site.meta.description,
  keywords: "Shrabantika Dhole, Billing Executive Kolkata, hospital billing, Mediclaim, Swasthya Sathi, graphic designer Kolkata, web designer, The Mayfair Hospital",
  authors: [{ name: "Shrabantika Dhole" }],
  robots: "index, follow",
  openGraph: {
    type: "website",
    title: site.meta.title,
    description: site.meta.description,
    url: site.meta.url,
    images: ["/images/profile.jpg"],
  },
  twitter: { card: "summary_large_image", title: site.meta.title, description: site.meta.description },
};

export const viewport = { themeColor: "#fbf6f0" };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link href="https://fonts.googleapis.com/icon?family=Material+Icons+Round" rel="stylesheet" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Shrabantika Dhole",
              jobTitle: "Billing Executive",
              worksFor: { "@type": "Organization", name: "The Mayfair Hospital — Tirupati Balaji Health Care Group" },
              email: site.contact.email,
              address: { "@type": "PostalAddress", addressLocality: "Kolkata", postalCode: "700076", addressCountry: "IN" },
              url: site.meta.url,
            }),
          }}
        />
      </head>
      <body className="grain">{children}</body>
    </html>
  );
}
