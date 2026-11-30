import { redirect } from "next/navigation";

// Services live in the header dropdown and on individual pages;
// there is no combined overview page.
export default function ServicesIndexPage() {
  redirect("/#services");
}
