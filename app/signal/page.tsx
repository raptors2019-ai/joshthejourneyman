import Portfolio from "@/components/concepts/Portfolio";
export const metadata = { robots: { index: false } };
export const revalidate = 300;
export default function Page() {
  return <Portfolio theme="signal" />;
}
