
interface FeatureCardProps {
  title: string;
  text: string;
}
const FeatureCard: React.FC<FeatureCardProps> = ({ title, text }) =>{
  return (
    <div className="bg-secondary p-7 rounded-2xl hover:-translate-y-1 transition">
      <h3 className="text-lg font-semibold mb-2">{title}</h3>
      <p className="opacity-90">{text}</p>
    </div>
  );
}
export default FeatureCard;
