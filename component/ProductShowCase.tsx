import { ArrowRight } from "lucide-react";

const ProductCard = ({
  title = "Scooter Cover",
  price = "799",
  currency = "/-",
  imageUrl = "/your-image.png", // Use your image path here
}) => {
  return (
    <div className="relative w-72 h-80">
      {/* Black CTA behind the card */}
      <div className="absolute bottom-0 right-0 w-20 h-20 bg-black rounded-tl-full z-0 flex items-center justify-center">
        <ArrowRight className="w-5 h-5 text-white" />
      </div>

      {/* White Card */}
      <div className="relative bg-white w-full h-full rounded-[24px] overflow-hidden shadow-md z-10">
        {/* Cut-out circle using a white circle to simulate masking */}
        <div className="absolute bottom-0 right-0 w-20 h-20 bg-white z-20" />

        {/* Image Section */}
        <div className="h-[60%] flex justify-center items-center bg-white p-4">
          <img
            src={imageUrl}
            alt={title}
            className="object-contain max-h-full"
          />
        </div>

        {/* Text Section */}
        <div className="px-4 pt-2 pb-6">
          <h3 className="text-sm text-black font-medium">{title}</h3>
          <p className="text-xl font-bold text-black">
            {price} <span className="text-sm">{currency}</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
