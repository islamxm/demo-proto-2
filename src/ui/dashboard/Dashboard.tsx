import { BookCard } from "../bookCard/bookCard";

const books = [
  {
    id: "jonathan_livingston_seagull",
    title: "Чайка по имени Джонатан Ливингстон",
    authors: ["Ричард Бах"],
  },
];

export const Dashboard = () => {
  return (
    <div className="absolute inset-0 flex justify-center items-center">
      <div className="rounded-2xl bg-mist-400/9 p-[16px] max-w-[760px] w-[100%] flex flex-col gap-[20px]">
        <h3 className="font-heading text-2xl text-mist-300 white font-light">
          Выбери книгу
        </h3>
        <div className="grid grid-cols-4 auto-rows-auto gap-[12px]">
          {books.map((book) => (
            <BookCard {...book} key={book.id} />
          ))}
        </div>
      </div>
    </div>
  );
};
