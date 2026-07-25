// Internal testing page — keep out of search indexes.
export const metadata = {
  robots: { index: false, follow: false },
};

export default function TestingRouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
