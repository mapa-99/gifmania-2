
interface Props {
  title: string;
  description?: string;
}

const MyHeader = ({ title, description }: Props) => {
  return (
    <div className="content-center">
      <h1>{title}</h1>
      {description && <p>{description}</p>}
    </div>
  );
};

export default MyHeader;
