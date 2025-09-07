import Image from "next/image";
import Link from "next/link";

type Props = {
  image: string;
  title: string;
  date: string;
  theme: "light" | "dark";
  flexReverse: boolean;
};

const SecondaryPostPard = ({
  image,
  title,
  date,
  theme,
  flexReverse,
}: Props) => {
  return (
    <div
      className={`flex items-center ${
        flexReverse ? "flex-row-reverse justify-end" : "justify-between"
      }  gap-4`}
    >
      <div className={` ${theme === "dark" ? "text-white" : "text-black"}`}>
        <Link href="#" className="text-wrap font-semibold underlineHover">
          {title}
        </Link>

        <span className="block mt-1 text-sm">{date}</span>
      </div>

      <Link href="#" className="flex-shrink-0 w-[120px] sm:w-[140px]">
        <Image
          src={image}
          width={200}
          height={80}
          alt="post image"
          className="object-cover w-full"
        />
      </Link>
    </div>
  );
};

export default SecondaryPostPard;
