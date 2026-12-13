import { NotFound as PageNotFound } from "@/components/not-found";
import { USER } from "@/features/portfolio/data/user";

export const metadata = {
  title: `Page Not Found - ${USER.displayName}`,
};

export default function NotFound() {
  return <PageNotFound />;
}
