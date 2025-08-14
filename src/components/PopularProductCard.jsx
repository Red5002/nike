import { star } from "../assets/icons";
const PopularProductCard = ({ imgURL, name, price, rating }) => {
  const Rating = () => {
    return (
      <>
        {[...Array(Math.floor(rating))].map((_, i) => (
          <img key={i} src={star} alt="rating" width={24} height={24} />
        ))}
      </>
    );
  };

  return (
    <div className="flex flex-1 flex-col items-center w-full max-sm:w-full mb-4 gap-2">
      <img src={imgURL} alt={name} className="w-[280px] h-[280px]" />
      <div className="flex w-full justify-between max-sm:w-[280px]">
        <div className="flex">
          <Rating />
        </div>
        <div>
          <p className="font-montserrat leading-normal text-slate-gray">
            ({rating})
          </p>
        </div>
      </div>
      <div className="flex flex-col w-full max-sm:w-[280px] items-start">
        <h3 className="mt-2 text-2xl leading-normal font-semibold font-palanquin">
          {name}
        </h3>
        <p className="mt-2 font-semibold font-montserrat text-coral-red text-2xl leading-normal">
          {price}
        </p>
      </div>
    </div>
  );
};

export default PopularProductCard;
