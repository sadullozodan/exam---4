import React from 'react';
import rt from "../../../../../assets/Image/Rectangle 92 (4).png"
import { useTranslation } from '../../../../../../node_modules/react-i18next';

const CurrentOffers = () => {
  const { t } = useTranslation();
  const offers = [
    {
      title: "PRIVATE HOUSE ON A PLOT",
      price: "15,500,000 ₽",
      image: rt,
      status: "sold_out",
      buttonText: "Sales closed"
    },
    {
      title: "SECOND PHASE TOWNHOUSE",
      price: "12,500,000 ₽",
      image: rt,
      status: "available",
      buttonText: "Learn more"
    }
  ];

  return (
    <section className="py-16 px-6  max-w-7xl mx-auto font-sans">

      <h2 className="text-3xl font-bold uppercase tracking-tight mb-12 text-gray-900">
        CURRENTLY <span className="text-orange-400 font-light italic">AVAILABLE FOR PURCHASE:</span>
      </h2>
      <div className="grid md:grid-cols-2 gap-8">
        {offers.map((offer, index) => (
          <div key={index} className="flex flex-col">
           
            <div className="mb-6 overflow-hidden rounded-sm">
              <img 
                src={offer.image} 
                alt={offer.title} 
                className="w-full h-[350px] object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div className="space-y-1">
                <h3 className="font-bold text-gray-900 text-lg uppercase tracking-tight">
                  {offer.title}
                </h3>
                <p className="text-gray-700 text-lg">
                  Price from <span className="font-bold">{offer.price}</span>
                </p>
              </div>

              <button 
                disabled={offer.status === 'sold_out'}
                className={`px-8 py-3 rounded-sm font-medium transition-all w-full sm:w-auto text-center ${
                  offer.status === 'sold_out' 
                    ? 'bg-stone-600 text-white cursor-not-allowed opacity-90' 
                    : 'bg-orange-400 text-white hover:bg-orange-500 shadow-md'
                }`}
              >
                {offer.buttonText}
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CurrentOffers;