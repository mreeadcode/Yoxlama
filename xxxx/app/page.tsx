import { redirect } from "next/navigation"

// Saf HTML/CSS faylları public/ qovluğundadır.
// Root səhifə birbaşa index.html-ə yönləndirir.
export default function Page() {
  redirect("/index.html")
}
