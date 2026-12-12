import { buttonVariants } from "@/registry/ui/button";

export default function ButtonLink() {
  return <a className={buttonVariants({ variant: "link" })}>Link</a>;
}
