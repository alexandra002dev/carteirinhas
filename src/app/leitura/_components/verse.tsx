type Verse = {
  verse: number;
  text: string;
};

type InsightData = {
  introduction: string;
  per_verse: Record<
    string,
    {
      insight?: string;
      application?: string;
      reflection?: string;
    }
  >;
};

type Props = {
  verses: number;
  text: string;
};
export const Verses = ({ verses, text }: Props) => {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">{verses}</h1>
      <p>{text}</p>
    </div>
  );
};
