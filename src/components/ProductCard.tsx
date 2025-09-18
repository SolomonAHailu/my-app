import Image from "next/image";

interface ProductCardProps {
  title: string;
  location: string;
  price: string;
  image: string;
  category: string;
  categoryColor?: string;
}

export default function ProductCard({
  title,
  location,
  price,
  image,
  category,
  categoryColor = "#1A5DC9", // fallback color
}: ProductCardProps) {
  return (
    // <div className="w-60 rounded-xl shadow-xs border border-[#D9D9D9] overflow-hidden relative">
    <div className="text-sm w-60 rounded-xl shadow-[0_10px_30px_rgba(0,0,0,0.06)] border border-[#D9D9D9] overflow-hidden relative">
      {/* Category Flag */}
      <span
        className="absolute top-3 left-3 text-white text-xs font-semibold px-3 py-1 rounded-md shadow"
        style={{ backgroundColor: categoryColor }}
      >
        {category}
      </span>

      <Image
        src={image}
        alt={title}
        width={300}
        height={200}
        className="w-full h-48 object-cover rounded-t-xl"
      />

      <div className="p-4">
        <h3 className="font-semibold text-sm text-[#1E1E1E]">{title}</h3>
        <p className="text-[#777777] text-xs">{location}</p>
        <div className="flex justify-between items-center mt-3">
          <p className="font-semibold text-[#1A5DC9]">{price}</p>
          <button className="px-2 py-1 border border-[#1A5DC9] text-[#1A5DC9] text-xs rounded-lg transition">
            View Details
          </button>
        </div>
      </div>
    </div>
  );
}
