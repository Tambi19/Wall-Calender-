export default function Hero({ month, currentMonth, image }) {
  const monthlyQuotes = [
    `"Arise, awake, and stop not till the goal is reached." ~ Swami Vivekananda`,
    `"Dream, dream, dream. Dreams transform into thoughts and thoughts result in action." ~ APJ Abdul Kalam`,
    `"Fill the brain with high thoughts, highest ideals, place them day and night before you, and out of that will come great work." ~ Swami Vivekananda`,
    `"The future depends on what you do today." ~ Mahatma Gandhi`,
    `"Faith is the bird that feels the light when the dawn is still dark." ~ Rabindranath Tagore`,
    `"Excellence is a continuous process and not an accident." ~ APJ Abdul Kalam`,
    `"Take risks in your life. If you win, you can lead; if you lose, you can guide." ~ Swami Vivekananda`,
    `"You must be the change you wish to see in the world." ~ Mahatma Gandhi`,
    `"Let your life lightly dance on the edges of Time like dew on the tip of a leaf." ~ Rabindranath Tagore`,
    `"All power is within you; you can do anything and everything." ~ Swami Vivekananda`,
    `"If you want to shine like a sun, first burn like a sun." ~ APJ Abdul Kalam`,
    `"Where the mind is without fear and the head is held high." ~ Rabindranath Tagore`,
  ];

  return (
    <div className="relative h-full min-h-[500px] md:min-h-full overflow-hidden flex">
      {/* Background Image */}
      <img
        src={image}
        alt={month}
        className="w-full h-full object-cover"
      />

      {/* Dark Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

      {/* Bottom Text Overlay */}
      <div className="absolute bottom-4 left-4 right-4 md:bottom-6 md:left-6 md:right-6 text-white">
        <h2 className="text-3xl md:text-5xl font-bold drop-shadow-lg">
          {month}
        </h2>

        <p className="mt-3 text-xs md:text-sm lg:text-base max-w-xl leading-relaxed opacity-95 drop-shadow-md line-clamp-4">
          {monthlyQuotes[currentMonth.getMonth()]}
        </p>
      </div>
    </div>
  );
}