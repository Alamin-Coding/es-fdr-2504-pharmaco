import { partners } from "../data/staticData";

const Partners = () => {
	return (
		<div className="grid grid-cols-[auto_1fr] gap-3 items-center">
			<div>
				<h3 className="text-black">Our Partners</h3>
			</div>
			<div className="grid grid-cols-4 gap-5">
				{partners.map((item) => {
                    const { id,image }  = item
                    return <PartnerCard key={id} image={image} />
                })}
			</div>
		</div>
	);
};

const PartnerCard = ({ image }) => {
	return (
		<div className="p-5">
			<img src={image} alt="partner image" />
		</div>
	);
};

export default Partners;
