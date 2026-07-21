import { LuQuote as Quote } from "react-icons/lu";

const items = [
  {
    name: "Michale",
    text: "Osed quia consequuntur magni dolores eos qui rat ione voluptatem sequi nesciunt. Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur adipisci sed quia non numqua.",
  },
  {
    name: "Michale",
    text: "Osed quia consequuntur magni dolores eos qui rat ione voluptatem sequi nesciunt. Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur adipisci sed quia non numqua.",
  },
];

export function Testimonials() {
  return (
    <section className="bg-secondary/60 py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold">What our customers says</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Thousands of people get benefit
            <span className="mx-auto mt-2 block h-0.5 w-10 bg-brand-red" />
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          {items.map((t, i) => (
            <div
              key={i}
              className="bg-white rounded-md p-8 shadow-sm border border-border/60 flex gap-5"
            >
              <div className="h-14 w-14 shrink-0 rounded-full bg-gradient-to-br from-brand-blue to-navy grid place-items-center text-white font-bold">
                {t.name.charAt(0)}
              </div>
              <div className="min-w-0">
                <h4 className="font-semibold text-foreground">{t.name}</h4>
                <div className="my-1 text-brand-blue">
                  <Quote className="h-4 w-4" />
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">{t.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
