import { Avatar, AvatarImage, AvatarFallback } from "@/registry/ui/avatar";

export default function AvatarDemo() {
  return (
    <Avatar>
      <AvatarImage
        src="https://pbs.twimg.com/profile_images/1940685845033295872/2Wo-jYaN_400x400.jpg"
        alt="@prototyper"
      />
      <AvatarFallback>CN</AvatarFallback>
    </Avatar>
  );
}
