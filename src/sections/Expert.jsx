import Container from "../components/common/Container";
import Section from "../components/common/Section";
import { expertData } from "../data/staticData";

const Expert = () => {
	return (
		<Section>
			<Container>
				<div className="max-w-135 grid grid-cols-2 gap-5">
					{expertData?.map((item, index) => {
						return (
							<ExpertCard key={item.id} image={item.image} number={index} />
						);
					})}
				</div>
			</Container>
		</Section>
	);
};

const ExpertCard = ({ image, number }) => {
	const cardStyle = () => {
		if (number == 0) {
			return "bg-blue-500";
		}
		if (number == 1) {
			return "bg-green-500 mt-4";
		}
		if (number == 2) {
			return "bg-red-500 mt-6";
		}
		if (number == 3) {
			return "bg-purple-500";
		}

		return "";
	};
	return (
		<div className={`p-3  ${cardStyle()}`}>
			<img className="size-50" src={image} alt="image" />
		</div>
	);
};

export default Expert;
