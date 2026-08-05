export const BookMetaPanel = () => {
  return (
    <div className="p-[16px] flex flex-col gap-[10px]  rounded-3xl bg-mist-400/9 w-[460px] backdrop-blur-md pointer-events-auto">
      <div className="font-heading text-2xl text-mist-300 white font-light">
        Чайка по имени Джонатан Ливингстон
      </div>
      <div className="font-heading text-lg text-mist-400">Ричард Бах</div>
      <div className="flex flex-row gap-[6px]">
        <div className="py-[4px] px-[8px] text-center font-sans text-sm text-mist-500 bg-mist-700 rounded-xl">
          Философская притча
        </div>
        <div className="py-[4px] px-[8px] text-center font-sans text-sm text-mist-500 bg-mist-700 rounded-xl">
          Художественная литература
        </div>
      </div>
    </div>
  );
};
