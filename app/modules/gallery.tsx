import MainPostCard from "@/components/shared/mainPostCard";
import SecondaryPostPard from "@/components/shared/secondaryPostCard";
import { galleryItems } from "@/constants/temp";

const Gallery = () => {
  return (
    <section className="my-8 bg-[#03071E] text-white">
      <div className="relative grid grid-cols-1 lg:grid-cols-3 gap-4 max-w-[1280px] px-6 pt-20 pb-8 mx-auto">
        <div className="absolute left-6 top-8 flex items-end">
          <h3 className="text-xl font-semibold">Gallery</h3>
          <div className="ml-2 mb-1 h-[3px] w-4 -skew-x-[45deg] bg-[#6D62FF]" />
        </div>

        <div className="lg:col-span-2">
          <MainPostCard {...galleryItems[0]} />
        </div>

        <div className="rounded-sm borderGradient p-1">
          <div className="flex flex-col gap-4 rounded-sm bg-black px-6 py-4">
            {galleryItems.slice(1).map((item) => (
              <SecondaryPostPard
                key={item.id}
                {...item}
                theme="dark"
                flexReverse={false}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Gallery;
