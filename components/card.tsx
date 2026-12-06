import { Cards } from "nextra/components";

type CardProps = {
  image?: boolean;
  arrow?: boolean;
  title: string;
  children: React.ReactNode;
  icon: React.ReactNode;
  href: string;
};
export const Card: React.FC<CardProps> = ({
  image = true,
  arrow = true,
  ...props
}) => {
  return <Cards.Card image={image} arrow={arrow} {...props} />;
};

function clampCardBounds(val, min = 0, max = 100) {
  const num = Number(val);
  if (Number.isNaN(num)) return min;
  return Math.min(max, Math.max(min, num));
}
